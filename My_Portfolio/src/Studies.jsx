import { studies } from "./content.js";

const ICON = {
  ecg: <path d="M52 102h22l9-22 15 48 14-62 12 46 7-10h17" />,
  lungs: <path d="M100 56v38M100 82c-6 8-12 10-14 4-3-12-13-14-20 2-7 15-11 36-9 45 2 8 10 7 20 3 12-5 16-9 16-20V88M100 82c6 8 12 10 14 4 3-12 13-14 20 2 7 15 11 36 9 45-2 8-10 7-20 3-12-5-16-9-16-20V88" />,
  leaf: <path d="M62 142c4-58 28-82 82-84 2 54-22 78-68 72M62 142c12-30 30-46 54-58M88 110v-20M104 94h22" />,
};
const LENGTH = 2 * Math.PI * 84;

export default function Studies() {
  const main = studies.filter((s) => s.accuracy);
  return (
    <section className="pad band" id="studies">
      <div className="wrap">
        <h2>Machine Learning Studies</h2>
        <p className="lead">
          At university I trained models to answer questions like these, often leading a team of four. They are
          study models, not clinical tools.
        </p>
        <div className="lab">
          {main.map((s) => (
            <article className="study" key={s.name}>
              <svg className="gauge" viewBox="0 0 200 200" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle className="track" cx="100" cy="100" r="84" strokeWidth="12" />
                <circle className="fill" cx="100" cy="100" r="84" strokeWidth="12" transform="rotate(-90 100 100)" strokeDasharray={`${(LENGTH * s.accuracy) / 100} ${LENGTH}`} />
                <g className="icon">{ICON[s.art]}</g>
              </svg>
              <h3>{s.question}</h3>
              <p className="score">{s.accuracy}% Accuracy</p>
              <p>{s.text}</p>
              <dl><dt>Method</dt><dd>{s.method}</dd><dt>Data</dt><dd>{s.data}</dd></dl>
              {s.credit && <p className="fine">{s.credit}</p>}
              <p><a href={s.url} target="_blank" rel="noreferrer">Open the Notebook<span className="sr"> for {s.name}</span></a></p>
            </article>
          ))}
        </div>
        <ul className="rest">
          {studies.filter((s) => !s.accuracy).map((s) => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a><br />{s.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
