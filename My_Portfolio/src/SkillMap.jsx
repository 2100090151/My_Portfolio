import { useState } from "react";
import { skills, evidence } from "./content.js";

// Star positions on a 1200 x 620 sky, listed in the same order as the skills.
const PLACE = {
  Languages: [[80, 100], [195, 50], [300, 120], [215, 185], [95, 215]],
  "Agentic AI": [[430, 70], [545, 35], [660, 80], [560, 135], [680, 190], [560, 235], [440, 180], [415, 275]],
  Backend: [[810, 60], [930, 30], [1050, 70], [1115, 160], [955, 145], [830, 195]],
  Databases: [[85, 345], [225, 305], [330, 370], [90, 440], [215, 425], [320, 500], [130, 550]],
  "Distributed Systems": [[480, 380], [610, 330], [740, 380], [490, 470], [610, 435], [725, 495], [560, 560]],
  Tools: [[850, 305], [975, 265], [1110, 305], [895, 395], [1020, 380], [1125, 440], [945, 480]],
  Frontend: [[1045, 560], [860, 575]],
};

export default function SkillMap() {
  const [group, setGroup] = useState("Agentic AI");
  const [skill, setSkill] = useState("LangGraph");
  const proof = evidence[skill];
  const pickGroup = (g, list) => { setGroup(g); setSkill(list[0]); };

  return (
    <div>
      <div className="tabs" role="group" aria-label="Skill Areas">
        {skills.map(([g, list]) => (
          <button type="button" key={g} aria-pressed={group === g} onClick={() => pickGroup(g, list)}>{g}</button>
        ))}
      </div>
      <div className="map">
        <svg viewBox="0 0 1200 620" preserveAspectRatio="none" aria-hidden="true">
          {skills.map(([g]) => (
            <polyline key={g + (g === group)} className={g === group ? "on" : ""} points={PLACE[g].map((p) => p.join()).join(" ")} />
          ))}
        </svg>
        {skills.map(([g, list]) => (
          <div key={g} className={"cluster" + (g === group ? " on" : "")}>
            {list.map((s, i) => (
              <button type="button" key={s} className="star" aria-pressed={skill === s}
                style={{ left: `${PLACE[g][i][0] / 12}%`, top: `${PLACE[g][i][1] / 6.2}%` }}
                onClick={() => { setGroup(g); setSkill(s); }}>
                <span className="glow" aria-hidden="true" />{s}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="proof" aria-live="polite">
        <h3>{skill}</h3>
        {proof ? <ul>{proof.map((p) => <li key={p}>{p}</li>)}</ul> : <p>On my resume. Ask me for an example.</p>}
      </div>
    </div>
  );
}
