import { job, education, certifications, more } from "./content.js";
import Icon from "./Icon.jsx";

const ROUND = 2 * Math.PI * 84;

export default function Experience() {
  const [degree, where, note] = education[0];
  return (
    <section className="pad band" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <ol className="path-line">
          <li className="stop now">
            <div className="stop-head">
              <div><h3>{job.title}</h3><p>{job.company}, {job.dates}</p></div>
              <span className="rise">{job.note}</span>
            </div>
            <dl className="built">
              {job.built.map(([n, t]) => <div key={n}><Icon name={n} /><dt>{n}</dt><dd>{t}</dd></div>)}
            </dl>
          </li>
          <li className="stop">
            <div className="stop-head">
              <div><h3>{job.earlier.title}</h3><p>Oracle India, {job.earlier.dates}</p></div>
            </div>
            <dl className="wins">{job.earlier.points.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <p>{job.earlier.text}</p>
          </li>
        </ol>

        <div className="learn">
          <div>
            <h3>Education</h3>
            <div className="degree">
              <svg viewBox="0 0 200 200" fill="none" strokeWidth="13" role="img" aria-label="CGPA 9.48 out of 10">
                <circle className="track" cx="100" cy="100" r="84" />
                <circle className="fill" cx="100" cy="100" r="84" transform="rotate(-90 100 100)" strokeDasharray={`${ROUND * 0.948} ${ROUND}`} />
                <text x="100" y="108" stroke="none">9.48</text>
                <text className="of" x="100" y="134" stroke="none">CGPA / 10</text>
              </svg>
              <div><h4>{degree}</h4><p>{where}<br />{note.split(". ").slice(1).join(". ")}</p></div>
            </div>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul className="badges">
              {certifications.map(([code, name, by]) => (
                <li key={code}><span className="badge">{code}</span><span><strong>{name}</strong><br />{by}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lead-roles">
          <h3>Leadership and Activities</h3>
          <dl>{more.map(([role, at]) => <div key={role}><dt>{role}</dt><dd>{at}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
