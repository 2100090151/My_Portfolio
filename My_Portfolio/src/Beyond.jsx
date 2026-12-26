import { interests, cricketFan, links } from "./content.js";
import Icon from "./Icon.jsx";
import Cricket from "./Cricket.jsx";
import { useMusic } from "./music.js";

export default function Beyond() {
  const [playing, toggle] = useMusic();
  return (
    <section className="pad" id="beyond">
      <div className="wrap">
        <h2>Beyond the Code</h2>
        <p className="lead">I'm also a vlogger, a dancer, a gamer and a big MS Dhoni and CSK fan.</p>
        <ul className="likes">{interests.map((n) => <li key={n}><Icon name={n} />{n}</li>)}</ul>
        <div className="fun">
          <Cricket />
          <div className="side-cards">
          <div className="fan">
            <h3>My Cricket Side</h3>
            <dl>{cricketFan.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div className="vlog">
            <div>
              <h3>I Make Vlogs</h3>
              <p>Follow along on Instagram at @im_deepak_2003.</p>
            </div>
            <a className="btn" href={links.instagram} target="_blank" rel="noreferrer">Open Instagram</a>
          </div>
          </div>
          <div className="tune">
            <Icon name="Music" />
            <div><h3>Music While You Read</h3><p>A calm instrumental made for this site.</p></div>
            <button type="button" className="btn hot" onClick={toggle}>{playing ? "Pause Music" : "Play Music"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
