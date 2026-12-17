"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import Projects from "./projects";
import portrait from "@/public/portrait.webp";

export default function Intro() {
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start start", "center start"],
  });
  const x = useMotionValue(0);
  const tilt = useSpring(x, { stiffness: 100, damping: 20 });

  return (
    <div
      ref={stage}
      className="stage"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        x.set((event.clientX / window.innerWidth - 0.5) * 14);
        stage.current?.style.setProperty("--light", event.clientX + "px");
      }}
      onPointerLeave={() => x.set(0)}
    >
      <section className="hero">
        <header
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <a className="mark" href="#home" aria-label="Seif Hisham home">
            SH
          </a>
          <button
            className="menu"
            aria-label="Navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
          <nav className={open ? "visible" : ""} onClick={() => setOpen(false)}>
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
          </nav>
          <a className="gold" href="#contact" onClick={() => setOpen(false)}>
            Get in touch <FiArrowUpRight />
          </a>
        </header>
        <Image
          className="portrait"
          src={portrait}
          priority
          alt="Seif Hisham"
          sizes="(max-width: 700px) 100vw, 50vw"
        />
        <div className="headline">
          <p className="label">Software developer　/　Cairo, EG</p>
          <h1>
            <span>Seif</span>{" "}
            <span>
              Hisham<b>.</b>
            </span>
          </h1>
          <p className="tagline">From the first API to the App Store.</p>
        </div>
        <a className="scrollLink" href="#projects">
          <i>
            <FiArrowDown />
          </i>
          Selected work
        </a>
      </section>
      <Projects progress={scrollYProgress} tilt={tilt} />
    </div>
  );
}
