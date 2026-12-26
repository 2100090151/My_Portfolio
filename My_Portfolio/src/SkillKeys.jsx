import { useEffect, useState } from "react";
import { skills, evidence, projects, featured } from "./content.js";

const LINKS = [featured, ...projects].filter((p) => p.links.length).map((p) => [p.name, p.links[0][1]]);
const linkFor = (text) => LINKS.find(([name]) => text.includes(name))?.[1];

// A keyboard of skills: one row per area, with the area as the wide key on the left.
export default function SkillKeys() {
  const [picked, setPicked] = useState({ area: "Agentic AI", skill: "LangGraph" });
  useEffect(() => {
    const show = (e) => setPicked(e.detail);
    addEventListener("show-skill", show);
    return () => removeEventListener("show-skill", show);
  }, []);
  const { area, skill } = picked;
  const list = skills.find(([a]) => a === area)[1];
  const proof = evidence[skill];

  return (
    <div className="desk-set">
      <div className="screen" aria-live="polite">
        <p className="path">{skill ? area : "Skill Area"}</p>
        <h3 key={skill ?? area}>{skill ?? area}</h3>
        {!skill && <p>{list.join(", ")}</p>}
        {skill && (proof
          ? <ul>{proof.map((p) => {
              const url = linkFor(p);
              return <li key={p}>{url ? <a href={url} target="_blank" rel="noreferrer">{p}</a> : p}</li>;
            })}</ul>
          : <p>This one is on my resume. Ask me for an example.</p>)}
      </div>
      <div className="keys">
        {skills.map(([a, names]) => (
          <div key={a} className={"key-row" + (a === area ? " on" : "")} role="group" aria-label={a}>
            <button type="button" className="key wide" aria-pressed={!skill && a === area} onClick={() => setPicked({ area: a })}>{a}</button>
            {names.map((s) => (
              <button type="button" key={s} className="key" aria-pressed={skill === s} onClick={() => setPicked({ area: a, skill: s })}>{s}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
