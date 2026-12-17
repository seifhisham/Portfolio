import Image from "next/image";
import Intro from "@/components/intro";
import Contact from "@/components/contact";
import { experiencesData, projectsData, skillsData } from "@/lib/data";

export default function Home() {
  return (
    <main id="home">
      <Intro />
      <section className="chapter archive">
        <h2 className="label">More projects</h2>
        {projectsData
          .filter((p) => !("scene" in p))
          .map((p) => (
            <details key={p.title}>
              <summary>{p.title.split(" - ")[0]}</summary>
              <div className="split">
                <Image
                  src={p.imageUrl}
                  alt={p.title}
                  sizes="(max-width: 700px) 90vw, 40vw"
                />
                <div>
                  <p>{p.description}</p>
                  <p className="tools">{p.tags.join(" · ")}</p>
                  {p.links.map((link) => (
                    <a key={link.label} className="gold" href={link.href}>
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
      </section>
      <section className="chapter" id="about">
        <div className="split">
          <div>
            <p className="label">02 / About</p>
            <h2>
              Behind
              <br />
              the build<span>.</span>
            </h2>
          </div>
          <div className="bio">
            <p>
              I’m Seif, a software developer based in Cairo. At Develop Network,
              I take Flutter apps from API design through release on Google Play
              and the App Store.
            </p>
            <p>
              I also build websites and CRM systems for freelance clients,
              working across the interface, backend and deployment. Many of my
              apps support both Arabic and English.
            </p>
            <a className="gold" href="/CV.pdf" download>
              Download CV ↓
            </a>
          </div>
        </div>
        <h3 id="skills" className="label">
          Skills &amp; tools
        </h3>
        <p className="tools">{skillsData.join("  /  ")}</p>
      </section>
      <section className="chapter" id="experience">
        <h2 className="label">03 / Experience &amp; education</h2>
        {experiencesData.map((job) => (
          <details key={job.title} open={job === experiencesData[0]}>
            <summary>
              <small>{job.date}</small>
              <strong>
                {job.title.toLowerCase()}
                <em>{job.location}</em>
              </strong>
            </summary>
            <p>{job.description}</p>
          </details>
        ))}
      </section>
      <Contact />
      <footer>
        <span>© {new Date().getFullYear()} Seif Hisham</span>
        <a href="https://github.com/seifhisham">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/seif-hisham-178792216/">
          LinkedIn ↗
        </a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
