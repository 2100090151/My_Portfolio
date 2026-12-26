import { interests, cricketFan, dhoni, links } from "./content.js";
import Icon from "./Icon.jsx";
import Jerseys from "./Jerseys.jsx";
import WinningSix from "./WinningSix.jsx";
import Journey from "./Journey.jsx";
import Cricket from "./Cricket.jsx";

export default function Beyond() {
  return (
    <section className="pad" id="beyond">
      <div className="wrap">
        <h2>Beyond the Code</h2>
        <p className="lead">I'm also a vlogger, a dancer, a gamer and a big MS Dhoni and CSK fan.</p>
        <ul className="likes">{interests.map((n) => <li key={n}><Icon name={n} />{n}</li>)}</ul>
        <div className="fun">
          <div className="side-cards">
            <Cricket />
          <div className="vlog">
            <div>
              <h3>I Make Vlogs</h3>
              <p>Follow along on Instagram at @im_deepak_2003.</p>
            </div>
            <a className="btn" href={links.instagram} target="_blank" rel="noreferrer">Open Instagram</a>
          </div>
          </div>
          <div className="fan">
            <h3>My Cricket Side</h3>
            <dl>{cricketFan.slice(0, 1).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <Jerseys />
          </div>
          <div className="hero-card">
            <Journey />
            <div>
              <h3>Why MS Dhoni Inspires Me</h3>
              <ol>{dhoni.steps.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ol>
              <p className="belief">{dhoni.belief}</p>
              <p>{dhoni.mine}</p>
            </div>
            <WinningSix />
            <div className="quotes">
              {dhoni.quotes.map((q) => (
                <figure key={q.text}>
                  <blockquote>“{q.text}”</blockquote>
                  <figcaption>{q.url ? <a href={q.url} target="_blank" rel="noreferrer">{q.by}</a> : q.by}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
