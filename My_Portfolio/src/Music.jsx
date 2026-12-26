import { useState } from "react";
import { songs } from "./content.js";

// Turns a YouTube or Spotify link into that service's own player address.
function player(text) {
  let u;
  try { u = new URL(text); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  let id = null;
  if (host === "youtu.be") id = u.pathname.slice(1);
  if (host === "youtube.com") id = u.searchParams.get("v") ?? u.pathname.match(/^\/shorts\/([\w-]+)/)?.[1];
  if (id && /^[\w-]{11}$/.test(id)) return { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, title: "Your Song" };
  const sp = host === "open.spotify.com" && u.pathname.match(/\/(track|album|playlist)\/([A-Za-z0-9]{22})/);
  return sp ? { src: `https://open.spotify.com/embed/${sp[1]}/${sp[2]}`, title: "Your Song", short: true } : null;
}

const youtube = (id, title) => ({ title, id, src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` });

export default function Music() {
  const [now, setNow] = useState(null);
  const [text, setText] = useState("");
  const [find, setFind] = useState({ kind: "idle" });

  async function submit(e) {
    e.preventDefault();
    const q = text.trim();
    const link = player(q);
    if (link) { setNow(link); setFind({ kind: "idle" }); return; }
    setFind({ kind: "busy" });
    try {
      const res = await fetch(`/api/songs?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error();
      const { songs: found } = await res.json();
      setFind(found.length ? { kind: "ok", q, found } : { kind: "none", q });
    } catch {
      setFind({ kind: "off", q });
    }
  }

  const more = find.q && <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(find.q)}`} target="_blank" rel="noreferrer">See “{find.q}” on YouTube</a>;
  return (
    <div className="music">
      <div>
        <h3>Pick a Song While You Browse</h3>
        <form onSubmit={submit}>
          <label htmlFor="song">Which Song Do You Want?</label>
          <div className="pick">
            <input id="song" required maxLength="300" placeholder="Song name or link" value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn hot" disabled={find.kind === "busy"}>{find.kind === "busy" ? "Finding" : "Find"}</button>
          </div>
        </form>
        <div className="found" aria-live="polite">
          {find.kind === "ok" && (
            <ul>{find.found.map((s) => (
              <li key={s.id}><button type="button" aria-pressed={now?.id === s.id} onClick={() => setNow(youtube(s.id, s.title))}><strong>{s.title}</strong><span>{s.channel}</span></button></li>
            ))}</ul>
          )}
          {find.kind === "none" && <p>No songs found. {more}</p>}
          {find.kind === "off" && <p>{more}, copy the link, then paste it above to play it here.</p>}
        </div>
        <p className="quick">Quick Picks From M.S. Dhoni: The Untold Story</p>
        <div className="tabs" role="group" aria-label="Quick Picks">
          {songs.map(([name, id]) => (
            <button type="button" key={id} aria-pressed={now?.id === id} onClick={() => setNow(youtube(id, name))}>{name}</button>
          ))}
        </div>
        <p className="fine">Songs play through YouTube or Spotify.</p>
      </div>
      {now
        ? <iframe key={now.src} className={"player" + (now.short ? " short" : "")} src={now.src} title={`Music player: ${now.title}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <div className="player"><p>Your song plays here.</p></div>}
    </div>
  );
}
