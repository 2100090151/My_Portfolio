import { useEffect, useState } from "react";
import desk from "./desk.webp";
import Sky from "./Sky.jsx";
import Typed from "./Typed.jsx";
import SkillMap from "./SkillMap.jsx";
import AgentRun from "./AgentRun.jsx";
import McpExplorer from "./McpExplorer.jsx";
import Art from "./Art.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import Recruiters from "./Recruiters.jsx";
import Studies from "./Studies.jsx";
import Contact from "./Contact.jsx";
import { links, job, featured, agentic, projects, education, certifications, more } from "./content.js";
import { tools, resources, prompts } from "./mcp-catalog.js";

const NAV = [["recruiters", "Recruiters"], ["skills", "Skills"], ["agentic-ai", "Agentic AI"], ["mcp", "MCP"], ["projects", "Projects"], ["experience", "Experience"]];
const ROLES = ["Backend Software Engineer", "Agentic AI Developer", "Java and Python Developer", "MCP Server Builder"];

const Out = ({ href, children, className }) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>
);

// Marks the section being read in the menu.
function useCurrentSection() {
  const [id, setId] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setId(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...NAV.map(([i]) => i)].forEach((i) => io.observe(document.getElementById(i)));
    return () => io.disconnect();
  }, []);
  return id;
}

export default function App() {
  const here = useCurrentSection();
  const [role, setRole] = useState(null); // job description carried from the matcher to the contact form
  return (
    <>
      <Sky />
      <a className="skip" href="#skills">Skip to Content</a>
      <header className="bar">
        <nav className="wrap" aria-label="Main">
          <a className="brand" href="#top">Deepak Yelleti</a>
          <div className="menu">
            {NAV.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined}>{name}</a>)}
          </div>
          <div className="tools">
            <ThemeToggle />
            <a className="btn hot small" href="#contact">Contact Me</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <h1><span className="hi">Hi There! <span className="wave" aria-hidden="true">👋</span></span> I'm Deepak Yelleti</h1>
              <Typed lines={ROLES} />
              <p className="lead">I build AI agents and backends that take over repetitive work. Currently at Oracle India.</p>
              <div className="row">
                <a className="btn hot" href="#contact">Contact Me</a>
                <Out className="btn" href={links.resume}>View Resume</Out>
              </div>
            </div>
            <img className="desk" src={desk} width="1100" height="1106" alt="Cartoon of Deepak coding at his desk" />
          </div>
        </section>

        <Recruiters onEmail={setRole} />

        <section className="pad" id="skills">
          <div className="wrap">
            <h2>Explore My Skills</h2>
            <p className="lead">Pick any star to see where I've used that skill.</p>
            <SkillMap />
          </div>
        </section>

        <section className="pad band" id="agentic-ai">
          <div className="wrap">
            <h2>Agentic AI You Can Watch</h2>
            <p className="lead">{featured.name} is {featured.text.replace("An AI", "my AI")} Run it and follow every step.</p>
            <AgentRun />
            <div className="row under">
              <Out className="btn" href={featured.links[0][1]}>{featured.links[0][0]}</Out>
              <span>{featured.stack.join(", ")}</span>
            </div>
            <ul className="agents">
              {agentic.agents.filter(([n]) => n !== featured.name).map(([n, where, t]) => <li key={n}><h3>{n} at {where}</h3><p>{t}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="pad" id="mcp">
          <div className="wrap">
            <h2>Let Your AI Interview My Portfolio</h2>
            <p className="lead">
              This site is a live MCP server with {tools.length} tools, {resources.length} resources and {prompts.length} prompts.
              Try a tool here, or connect Claude, Cursor or VS Code.
            </p>
            <McpExplorer />
          </div>
        </section>

        <section className="pad band" id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="projects">
              {projects.filter((p) => p.name !== "Portfolio MCP Server").map((p) => (
                <article key={p.name}>
                  <div className="art"><Art name={p.name} /></div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="stack">{p.stack.join(", ")}</p>
                  <p className="links">{p.links.map(([t, h]) => <Out key={h} href={h}>{t}</Out>)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Studies />

        <section className="pad band" id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="split role">
              <div>
                <h3>{job.title}</h3>
                <p>{job.company}<br />{job.dates}</p>
                <p className="promo">{job.note}</p>
              </div>
              <dl className="built">
                {job.built.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}
              </dl>
            </div>
            <div className="split role">
              <div>
                <h3>{job.earlier.title}</h3>
                <p>Oracle India<br />{job.earlier.dates}</p>
              </div>
              <ul>{job.earlier.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div className="three">
              <div>
                <h3>Education</h3>
                {education.map(([deg, where, note]) => <p key={deg}><strong>{deg}</strong><br />{where}<br />{note}</p>)}
              </div>
              <div><h3>Certifications</h3><ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul></div>
              <div><h3>Leadership and Activities</h3><ul>{more.map((c) => <li key={c}>{c}</li>)}</ul></div>
            </div>
          </div>
        </section>
      </main>

      <Contact role={role} />
    </>
  );
}
