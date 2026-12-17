"use client";

import { useRef } from "react";
import Image from "next/image";
import { projectsData } from "@/lib/data";

const apps = projectsData.filter((p) => "category" in p);

export default function Projects() {
  const dialogs = useRef<(HTMLDialogElement | null)[]>([]);
  return (
    <>
      <section id="work">
        <div className="kicker">
          Selected work　/　{String(apps.length).padStart(2, "0")} apps
        </div>
        <h2>My projects.</h2>
        <div id="grid">
          {apps.map((project, i) => (
            <button
              className="card"
              key={project.title}
              aria-haspopup="dialog"
              onClick={() => dialogs.current[i]?.showModal()}
            >
              <strong>{project.title.split(" - ")[0]}</strong>
              <small>{project.category}</small>
            </button>
          ))}
        </div>
      </section>
      {apps.map((project, i) => (
        <dialog
          key={project.title}
          ref={(el) => {
            dialogs.current[i] = el;
          }}
          aria-label={project.title}
        >
          <button
            aria-label="Close"
            onClick={() => dialogs.current[i]?.close()}
          >
            ×
          </button>
          <Image src={project.imageUrl} alt="" width={58} height={58} />
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p className="tech">{project.tags.join(" · ")}</p>
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} ↗
            </a>
          ))}
        </dialog>
      ))}
    </>
  );
}
