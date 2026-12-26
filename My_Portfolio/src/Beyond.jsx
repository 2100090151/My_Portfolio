import { interests, links } from "./content.js";
import Icon from "./Icon.jsx";
import Cricket from "./Cricket.jsx";
import Music from "./Music.jsx";

export default function Beyond() {
  return (
    <section className="pad" id="beyond">
      <div className="wrap">
        <h2>Beyond the Code</h2>
        <p className="lead">I'm also a vlogger who loves cricket, dance, music and video games.</p>
        <ul className="likes">{interests.map((n) => <li key={n}><Icon name={n} />{n}</li>)}</ul>
        <div className="fun">
          <Cricket />
          <div className="vlog">
            <div>
              <Icon name="Vlogging" />
              <h3>I Make Vlogs</h3>
              <p>Follow along on Instagram at @im_deepak_2003.</p>
            </div>
            <a className="btn" href={links.instagram} target="_blank" rel="noreferrer">Open Instagram</a>
          </div>
          <Music />
        </div>
      </div>
    </section>
  );
}
