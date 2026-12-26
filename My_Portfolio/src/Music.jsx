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

export default function Music() {
  const [now, setNow] = useState(null);
  const [text, setText] = useState("");
  const [note, setNote] = useState("");

  function submit(e) {
    e.preventDefault();
    const found = player(text.trim());
    if (found) { setNow(found); setNote("Playing your song here."); return; }
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(text.trim())}`, "_blank", "noopener");
    setNote("Search opened in a new tab. Paste a link here to play it on this page.");
  }

  return (
    <div className="music">
      <div>
        <h3>Pick a Song While You Browse</h3>
        <p>My favourite is the soundtrack of M.S. Dhoni: The Untold Story.</p>
        <div className="tabs" role="group" aria-label="Songs">
          {songs.map(([name, id]) => (
            <button type="button" key={id} aria-pressed={now?.title === name}
              onClick={() => { setNow({ title: name, src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` }); setNote(""); }}>{name}</button>
          ))}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="song">Play Your Own Song</label>
          <div className="pick">
            <input id="song" required maxLength="300" placeholder="Song name, or a YouTube or Spotify link" value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn">Play</button>
          </div>
        </form>
        <p className="fine" role="status">{note || "Songs play through YouTube or Spotify."}</p>
      </div>
      {now
        ? <iframe key={now.src} className={"player" + (now.short ? " short" : "")} src={now.src} title={`Music player: ${now.title}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <div className="player"><p>Nothing is playing yet.</p><button type="button" className="btn hot" onClick={() => setNow({ title: songs[0][0], src: `https://www.youtube-nocookie.com/embed/${songs[0][1]}?autoplay=1` })}>Play My Favourite</button></div>}
    </div>
  );
}
