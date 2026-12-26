import { useEffect, useState } from "react";
import me from "./me.webp";
import { links, linkedinCard as li, githubCard as gh } from "./content.js";

export default function Profiles() {
  // The repository count comes live from GitHub. If that fails, the line is simply left out.
  const [count, setCount] = useState(null);
  useEffect(() => {
    fetch(`https://api.github.com/users/${gh.user}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => u?.public_repos && setCount(u.public_repos))
      .catch(() => {});
  }, []);

  return (
    <div className="profiles">
      <h3>Find Me on LinkedIn and GitHub</h3>
      <div className="profile-pair">
        <article className="pcard li" aria-label="LinkedIn Profile">
          <div className="banner"><strong>{li.banner[0]}</strong><span>{li.banner[1]}</span></div>
          <div className="body">
            <img className="face" src={me} width="400" height="400" alt="Durga Sai Deepak Yelleti" />
            <h4>Durga Sai Deepak Yelleti</h4>
            <p>{li.headline}</p>
            <p className="muted">{li.place}<br />{li.network}</p>
            <p className="places">Oracle, KL University</p>
            <a className="btn hot" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
          </div>
        </article>
        <article className="pcard gh" aria-label="GitHub Profile">
          <div className="body">
            <div className="gh-top">
              <img className="face" src={me} width="400" height="400" alt="" />
              <div><h4>Durga Sai Deepak Yelleti</h4><code>{gh.user}</code></div>
            </div>
            <p>{gh.about}{count && <span className="muted"> {count} public repositories.</span>}</p>
            <ul className="repos">
              {gh.repos.map(([name, lang, text]) => (
                <li key={name}><a href={`${links.github}/${name}`} target="_blank" rel="noreferrer"><strong>{name}</strong>{text}<span className={`lang ${lang}`}>{lang}</span></a></li>
              ))}
            </ul>
            <a className="btn hot" href={links.github} target="_blank" rel="noreferrer">See My GitHub</a>
          </div>
        </article>
      </div>
    </div>
  );
}
