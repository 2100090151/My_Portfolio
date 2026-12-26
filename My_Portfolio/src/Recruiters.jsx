import { useState } from "react";
import { links, job, featured, education, snapshot } from "./content.js";
import Profiles from "./Profiles.jsx";
import { callTool } from "./mcp-client.js";

const SAMPLE = "Backend engineer with Java, Spring Boot and Python. You will build REST APIs, work with PostgreSQL and Docker, and help add AI agents with LangGraph or RAG.";

export default function Recruiters({ onEmail }) {
  const [text, setText] = useState("");
  const [state, setState] = useState({ kind: "idle" });

  async function match(description) {
    setText(description);
    setState({ kind: "busy" });
    try {
      setState({ kind: "ok", matched: (await callTool("match_job_description", { description })).matched });
    } catch {
      setState({ kind: "error" });
    }
  }

  return (
    <section className="pad band" id="recruiters">
      <div className="wrap">
        <h2>Hiring? Start Here</h2>
        <p className="lead">The short version, and a quick way to check me against your role.</p>
        <dl className="numbers">{snapshot.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
        <div className="pitch">
          <div>
            <ul className="facts">
              <li><strong>Now:</strong> {job.title} at Oracle India, promoted within nine months</li>
              <li><strong>Best at:</strong> Java and Python backends, and agentic AI</li>
              <li><strong>Live work:</strong> <a href={featured.links[0][1]} target="_blank" rel="noreferrer">{featured.name}</a>, an AI email agent I built and deployed</li>
              <li><strong>Degree:</strong> {education[0][0]}, KL University</li>
            </ul>
            <div className="row">
              <a className="btn hot" href={links.resume} target="_blank" rel="noreferrer">View Resume</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <form className="matcher" onSubmit={(e) => { e.preventDefault(); match(text.trim()); }}>
            <h3>Does Your Role Fit Me?</h3>
            <p><label htmlFor="jd">Paste a job description to see which of its skills I have.</label></p>
            <textarea id="jd" rows="5" maxLength="6000" required value={text} onChange={(e) => setText(e.target.value)} />
            <div className="row">
              <button className="btn hot" disabled={state.kind === "busy"}>{state.kind === "busy" ? "Checking" : "Check My Fit"}</button>
              <button type="button" className="link" disabled={state.kind === "busy"} onClick={() => match(SAMPLE)}>Try a Sample Role</button>
            </div>
            <div aria-live="polite">
              {state.kind === "error" && <p className="match">The check didn't work. Try again in a moment, or email me the role.</p>}
              {state.kind === "ok" && (
                <div className="match">
                  <h4>{state.matched.length ? `${state.matched.length} of My Skills Match` : "No Listed Skills Found"}</h4>
                  {state.matched.length > 0 && <ul className="chips">{state.matched.map((m) => <li key={m.skill}>{m.skill}</li>)}</ul>}
                  <p>This checks for my listed skills only. Ask me about anything else the role needs.</p>
                  <a className="btn" href="#contact" onClick={() => onEmail({ text: text.trim() })}>Email Me About This Role</a>
                </div>
              )}
            </div>
          </form>
        </div>
        <Profiles />
      </div>
    </section>
  );
}
