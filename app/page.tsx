import Image from "next/image";
import Intro from "@/components/intro";
import Contact from "@/components/contact";
import { experiencesData, projectsData, skillsData } from "@/lib/data";

export default function Home() {
  return (
    <main id="home">
      <Intro />
      <section className="chapter archive">
        <h2 className="kicker">More projects</h2>
        {projectsData
          .filter((p) => !("category" in p))
          .map((p) => (
            <details key={p.title}>
              <summary>{p.title.split(" - ")[0]}</summary>
              <div className="split">
                <Image
                  src={p.imageUrl}
                  alt={p.title}
                  sizes="(max-width:700px) 90vw,40vw"
                />
                <div>
                  <p>{p.description}</p>
                  <p className="tech">{p.tags.join(" · ")}</p>
                  {p.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
      </section>
      <section id="about" className="chapter">
        <div className="split">
          <div>
            <div className="kicker">About me</div>
            <h2>Hi, I’m Seif.</h2>
          </div>
          <div>
            <p>
              At Develop Network in Cairo, I take apps from the first API design
              through release on Google Play and the App Store. I also maintain
              them after launch.
            </p>
            <p>
              For Ridey, I used Google Maps to help renters find nearby cars and
              Firebase Cloud Messaging to keep them updated on bookings and
              trips.
            </p>
            <p>
              I also build custom web apps and CRM systems for freelance clients
              in Arabic and English.
            </p>
            <a href="/CV.pdf" download>
              Download CV ↓
            </a>
          </div>
        </div>
        <details>
          <summary>Skills &amp; tools</summary>
          <ul>
            {skillsData.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </details>
      </section>
      <section id="experience" className="chapter">
        <h2 className="kicker">Experience &amp; education</h2>
        {experiencesData.map((job, i) => (
          <details key={job.title} open={i === 0}>
            <summary>
              <span>
                <strong>{job.title.toLowerCase()}</strong>
                <small>{job.location}</small>
              </span>
              <time>{job.date}</time>
            </summary>
            <p>{job.description}</p>
          </details>
        ))}
      </section>
      <Contact />
      <footer className="bottom">
        <span>© {new Date().getFullYear()} Seif Hisham</span>
        <a href="https://github.com/seifhisham">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/seif-hisham-178792216/">
          LinkedIn ↗
        </a>
        <a href="#home">Back to start ↑</a>
      </footer>
    </main>
  );
}
