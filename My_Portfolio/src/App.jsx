import { useEffect, useState } from "react";
import Desk from "./Desk.jsx";
import Finder from "./Finder.jsx";
import HashRing from "./HashRing.jsx";
import Sky from "./Sky.jsx";
import Typed from "./Typed.jsx";
import SkillKeys from "./SkillKeys.jsx";
import AgentRun from "./AgentRun.jsx";
import McpExplorer from "./McpExplorer.jsx";
import Art from "./Art.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import Recruiters from "./Recruiters.jsx";
import Studies from "./Studies.jsx";
import Experience from "./Experience.jsx";
import Beyond from "./Beyond.jsx";
import Contact from "./Contact.jsx";
import { links, featured, agentic, projects } from "./content.js";
import { tools, resources, prompts } from "./mcp-catalog.js";

const NAV = [["recruiters", "Recruiters"], ["skills", "Skills"], ["experience", "Experience"], ["agentic-ai", "Agentic AI"], ["mcp", "MCP"], ["projects", "Projects"], ["beyond", "Beyond Code"]];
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
            <Finder sections={NAV} />
            <ThemeToggle />
            <Out className="btn small in-bar" href={links.linkedin}>LinkedIn</Out>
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
                <Out className="btn" href={links.linkedin}>LinkedIn</Out>
                <Out className="btn" href={links.resume}>View Resume</Out>
              </div>
            </div>
            <Desk />
          </div>
        </section>

        <Recruiters onEmail={setRole} />

        <section className="pad" id="skills">
          <div className="wrap">
            <h2>Explore My Skills</h2>
            <p className="lead">Press any key to see where I've used that skill.</p>
            <SkillKeys />
          </div>
        </section>

        <Experience />

        <section className="pad" id="agentic-ai">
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

        <section className="pad band" id="mcp">
          <div className="wrap">
            <h2>Let Your AI Interview My Portfolio</h2>
            <p className="lead">
              This site is a live MCP server with {tools.length} tools, {resources.length} resources and {prompts.length} prompts.
              Try a tool here, or connect Claude, Cursor or VS Code.
            </p>
            <McpExplorer />
          </div>
        </section>

        <section className="pad" id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <p className="lead">The first one is live. Add a server and see consistent hashing work.</p>
            <div className="projects">
              {projects.filter((p) => p.name !== "Portfolio MCP Server").map((p) => (
                <article key={p.name}>
                  {p.name.startsWith("Distributed") ? <HashRing /> : <div className="art"><Art name={p.name} /></div>}
                  <div className="about">
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="stack">{p.stack.join(", ")}</p>
                  <p className="links">{p.links.map(([t, h]) => <Out key={h} href={h}>{t}</Out>)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Studies />

        <Beyond />
      </main>

      <Contact role={role} />
    </>
  );
}
