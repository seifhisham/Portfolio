import { useEffect, useState, type RefObject } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Icon centers around the portrait as percentages of the stage.
const desktop = [
  [57, 26],
  [53, 51],
  [58, 77],
  [85, 26],
  [89, 52],
  [84, 76],
];
const portrait = [
  [23, 44],
  [10, 59],
  [18, 78],
  [76, 46],
  [87, 63],
  [76, 79],
];

export function useStory(ref: RefObject<HTMLDivElement>) {
  const [scene, setScene] = useState(0);
  function go(target: number) {
    const root = ref.current!;
    const range =
      root.offsetHeight -
      root.querySelector<HTMLElement>(".stage")!.offsetHeight;
    window.scrollTo({
      top: root.offsetTop + target * range,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useEffect(() => {
    const root = ref.current!;
    const stage = root.querySelector<HTMLElement>(".stage")!;
    const cards = stage.querySelectorAll<HTMLElement>(".card");
    const icons = stage.querySelectorAll<HTMLElement>(".fly");
    const work = stage.querySelector<HTMLElement>("#work")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-aspect-ratio:1/1)");
    let paths: number[][] = [];
    let range = 1;
    let previous = -1;

    function render() {
      const p = clamp((window.scrollY - root.offsetTop) / range);
      if (p === previous) return;
      previous = p;
      const active = p < 0.29 ? 0 : p < 0.76 ? 1 : 2;
      setScene(active);
      const a = ease((p - 0.1) / 0.28),
        b = ease((p - 0.61) / 0.28);
      const hero = 1 - ease((p - 0.17) / 0.12);
      const skills = ease((p - 0.26) / 0.12) * (1 - ease((p - 0.59) / 0.1));
      const grid = ease((p - 0.7) / 0.14);
      work.inert = grid < 0.5;
      stage.style.setProperty("--intro", String(hero));
      stage.style.setProperty("--skills", String(skills));
      stage.style.setProperty("--work", String(grid));
      stage.style.setProperty("--zoom", String(a));
      stage.style.setProperty("--night", String(b));
      stage.style.setProperty("--progress", String(p));
      stage.classList.toggle("on-dark", b > 0.52);
      stage.classList.toggle("settled", p > 0.94);
      icons.forEach((icon, i) => {
        const [x, y, u, v, j, k] = paths[i];
        const m = reduced.matches ? 1 : ease((p - 0.575 - i * 0.014) / 0.29);
        const left = mix(mix(x, u, a), j, m);
        const top = mix(mix(y, v, a), k, m);
        const angle = (1 - a) * (i % 2 ? 10 : -11);
        icon.style.transform = `translate3d(${left}px,${top}px,0) rotate(${angle}deg) scale(${1 - 0.18 * m})`;
      });
    }

    function layout() {
      const { width: w, height: h, top, left } = stage.getBoundingClientRect();
      range = root.offsetHeight - h;
      const s = icons[0].offsetWidth;
      const mobile = narrow.matches;
      const start = mobile ? portrait : desktop;
      paths = Array.from(cards, (card, i) => {
        const box = card.getBoundingClientRect();
        const pad = parseFloat(getComputedStyle(card).paddingLeft);
        return [
          (start[i][0] * w) / 100 - s / 2,
          (start[i][1] * h) / 100 - s / 2,
          (mobile ? 0.5 + (i - 2.5) * 0.136 : 0.81 + 0.05 * Math.sin(i * 1.3)) *
            w -
            s / 2,
          (mobile ? 0.835 : 0.22 + 0.112 * i) * h - s / 2,
          box.left - left + pad,
          box.top - top + pad * 0.62,
        ];
      });
      previous = -1;
      render();
      stage.classList.add("ready");
    }
    const observer = new ResizeObserver(layout);
    observer.observe(stage);
    observer.observe(work.querySelector("h2")!);
    layout();
    window.addEventListener("scroll", render, { passive: true });
    reduced.addEventListener("change", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", render);
      reduced.removeEventListener("change", layout);
    };
  }, [ref]);
  return { scene, go };
}
