"use client";

import Image from "next/image";
import { useRef } from "react";
import portrait from "@/public/profile.jpg";
import { projectsData } from "@/lib/data";
import Projects from "./projects";
import { useStory } from "./use-story";

const expertise = [
  [
    "Mobile apps",
    "I build Flutter apps for iOS and Android, with Arabic and English interfaces.",
  ],
  [
    "Backend systems",
    "I design REST APIs with NestJS and PostgreSQL for bookings, payments and live updates.",
  ],
  [
    "Web dashboards",
    "I use React and Next.js to help teams manage orders, properties and people.",
  ],
];

const prompts = ["Explore my work", "See projects", "Back to start"];

export default function Intro() {
  const story = useRef<HTMLDivElement>(null);
  const { scene, go } = useStory(story);
  return (
    <div ref={story} id="story">
      <span id="skills" className="anchor" />
      <span id="projects" className="anchor" />
      <div
        className="stage"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const { style } = event.currentTarget;
          style.setProperty(
            "--mx",
            (event.clientX / window.innerWidth - 0.5) * 9 + "px",
          );
          style.setProperty(
            "--my",
            (event.clientY / window.innerHeight - 0.5) * 10 + "px",
          );
        }}
      >
        <div className="night" />
        <header>
          <button className="brand" onClick={() => go(0)}>
            Seif Hisham
          </button>
          <nav>
            <button onClick={() => go(0.5)}>Expertise</button>
            <button onClick={() => go(1)}>Work</button>
            <a download href="/CV.pdf">
              Download CV ↓
            </a>
          </nav>
          <a className="cta" href="#contact">
            Get in touch ↗
          </a>
        </header>
        <div id="picture">
          <Image
            src={portrait}
            priority
            sizes="(max-aspect-ratio: 1/1) 59vw, 30vw"
            alt="Seif Hisham"
          />
        </div>
        <section id="hero">
          <div className="kicker">Software developer　 /　 Cairo, EG</div>
          <h1>
            Seif <br />
            <span>Hisham.</span>
          </h1>
          <p>
            I build mobile apps, the APIs behind them and the dashboards teams
            use every day.
          </p>
        </section>
        <section id="expertise">
          <div className="kicker">My expertise</div>
          <h2>What I build.</h2>
          {expertise.map(([title, copy]) => (
            <div className="row" key={title}>
              <strong>{title}</strong>
              <p>{copy}</p>
            </div>
          ))}
        </section>
        <Projects />
        {projectsData
          .filter((p) => "category" in p)
          .map((project, i) => (
            <div className="fly" key={project.title}>
              <Image
                src={project.imageUrl}
                alt=""
                className="icon"
                loading="eager"
                sizes="80px"
                style={{ animationDelay: -i * 1.5 + "s" }}
              />
            </div>
          ))}
        <footer>
          <button id="scroll" onClick={() => go([0.5, 1, 0][scene])}>
            <i>{scene === 2 ? "↑" : "↓"}</i>
            {prompts[scene]}
          </button>
          <div id="counter">0{scene + 1} / 03</div>
        </footer>
      </div>
    </div>
  );
}
