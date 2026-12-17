"use client";

import { useRef, useState } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import Image from "next/image";
import { projectsData } from "@/lib/data";

const work = projectsData.filter((p) => "scene" in p);
type Props = { progress: MotionValue<number>; tilt: MotionValue<number> };

export default function Projects({ progress, tilt }: Props) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef([0, 0]);
  const project = work[index];
  const name = project.title.split(" - ")[0];
  const y = useTransform(progress, [0, 1], ["-100%", "0%"]);
  const x = useTransform(progress, [0, 1], ["-20%", "0%"]);
  const scale = useTransform(progress, [0, 0.85], [0.75, 1]);
  const pitch = useTransform(progress, [0, 1], [64, -9]);
  const roll = useTransform(progress, [0, 1], [-54, 11]);
  const top = useTransform(progress, [0, 0.88], [128, 0]);
  const bottom = useTransform(top, (v) => -v);
  const lines = useTransform(
    progress,
    [0, 0.2, 0.78, 0.95],
    [0.58, 0.95, 1, 0],
  );
  const opacity = useTransform(progress, [0.68, 0.95], [0, 1]);
  const change = (step: number) =>
    setIndex((i) => (i + step + work.length) % work.length);

  return (
    <section
      id="projects"
      className="showcase"
      aria-label="Selected work"
      onTouchStart={(e) => {
        touch.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        if (
          Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5) &&
          !dialog.current?.open
        )
          change(dx < 0 ? 1 : -1);
      }}
    >
      <div key={project.scene} className={"environment " + project.scene} />
      <div className="controls">
        <h2 className="label">01　/　Selected work</h2>
        <span>
          0{index + 1} — 0{work.length}
        </span>
        <button aria-label="Previous project" onClick={() => change(-1)}>
          <FiArrowLeft />
        </button>
        <button aria-label="Next project" onClick={() => change(1)}>
          <FiArrowRight />
        </button>
      </div>
      <div aria-live="polite" className="copy">
        <div key={name}>
          <p className="label">Mobile　/　iOS + Android</p>
          <h3>{name}</h3>
          <p className="synopsis">{project.summary}</p>
        </div>
        <button className="gold" onClick={() => dialog.current?.showModal()}>
          View project <FiArrowUpRight />
        </button>
      </div>
      <motion.div aria-hidden="true" className="flight" style={{ y, x }}>
        <div className="mount">
          <motion.div
            className="device"
            style={{
              scale,
              transformPerspective: 1200,
              rotateX: pitch,
              rotateZ: roll,
              rotateY: tilt,
            }}
          >
            {[1, 0, -1].map((level) => (
              <motion.div
                className="layer"
                key={level}
                style={{
                  opacity: lines,
                  z: level === 1 ? top : level === -1 ? bottom : 0,
                }}
              >
                <Circuit level={level} />
              </motion.div>
            ))}
            <motion.div className="assembled" style={{ opacity: opacity }}>
              <div className="phone" key={name}>
                <div className={"screen " + project.scene}>
                  {project.scene === "kanteen" ? (
                    <Image alt="" src={project.imageUrl} width={360} />
                  ) : (
                    <Image
                      alt=""
                      src={"/screens/" + project.scene + ".webp"}
                      width={600}
                      height={1250}
                      unoptimized
                      loading="eager"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      <dialog ref={dialog} aria-label={name}>
        <button
          aria-label="Close project"
          onClick={() => dialog.current?.close()}
        >
          <FiX />
        </button>
        <Image src={project.imageUrl} alt="" width={64} height={64} />
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="tools">{project.tags.join(" · ")}</p>
        {project.links.map((link) => (
          <a key={link.label} className="gold" href={link.href}>
            {link.label} ↗
          </a>
        ))}
      </dialog>
    </section>
  );
}

function Circuit({ level }: { level: number }) {
  return (
    <svg
      viewBox="0 0 200 410"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
    >
      <rect x="2" y="2" width="196" height="406" rx="32" />
      <rect x="6" y="7" width="188" height="396" rx="28" />
      <rect x="74" y="12" width="52" height="6" rx="3" />
      {level === 0 && (
        <>
          <path d="M19 35H181V95L147 129V311L174 338V379H26V340H120V118H19Z" />
          <rect x="22" y="135" width="90" height="184" rx="7" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i}>
              <rect
                x={26 + (i % 4) * 37}
                y={40 + Math.floor(i / 4) * 36}
                width="29"
                height="28"
                rx="2"
              />
              <path d={`M${124 + i * 2} 139v164l${28 + i} 28v28`} />
              <circle cx={33 + i * 17} cy="368" r="4" />
            </g>
          ))}
        </>
      )}
      {level === -1 && (
        <>
          <circle cx="100" cy="210" r="70" />
          <circle cx="100" cy="210" r="61" />
          <circle cx="44" cy="50" r="20" />
          <circle cx="44" cy="96" r="20" />
          <circle cx="90" cy="73" r="20" />
        </>
      )}
    </svg>
  );
}
