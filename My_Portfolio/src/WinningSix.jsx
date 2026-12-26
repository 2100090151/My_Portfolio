import { useEffect, useRef, useState } from "react";

const PATH = "M322 356C410 130 610 18 770 58 868 84 930 140 956 204";
const crowd = Array.from({ length: 220 }, (_, i) => {
  const row = i % 4, seat = Math.floor(i / 4);
  return [10 + seat * 20 + (row % 2) * 10, 200 + row * 19, (seat * 7 + row * 3 + ((seat * seat) % 11)) % 5];
});

// An original scene of the last ball of the 2011 final: the ball flies from the pitch into the stand.
export default function WinningSix() {
  const [run, setRun] = useState(0);
  const box = useRef();
  useEffect(() => { // first flight starts when the scene is on screen
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun((r) => r + 1); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="six">
      <svg ref={box} viewBox="0 0 1100 430" role="img" aria-label="A cricket ball flying from the pitch high into the crowd of a floodlit stadium">
        <rect width="1100" height="430" fill="#071a1e" />
        {[90, 1010].map((x) => (
          <g key={x}>
            <path d={`M${x} 60 ${x < 500 ? 700 : 400} 430 ${x < 500 ? -60 : 1160} 430z`} fill="#f2d150" opacity="0.09" />
            <path d={`M${x} 280V64`} stroke="#9fc5c1" strokeWidth="6" />
            <rect x={x - 40} y="26" width="80" height="48" rx="4" fill="#f2d150" />
            <path d={`M${x - 13} 26v48M${x + 13} 26v48M${x - 40} 50h80`} stroke="#071a1e" strokeWidth="4" />
          </g>
        ))}
        <path d="M0 290V206q550-60 1100 0v84z" fill="#17626a" />
        {crowd.map(([x, y, c], i) => <circle key={i} cx={x} cy={y - 26 * Math.sin((x / 1100) * Math.PI)} r="5" fill={["#ff9a6b", "#fff", "#9fc5c1", "#5ff3e6", "#f2d150"][c]} opacity="0.85" />)}
        <path d="M0 284q550-34 1100 0v146H0z" fill="#1d4d45" />
        <path d="M0 284q550-34 1100 0" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M120 430 214 330h150l40 100z" fill="#e9c88f" />
        <path d="M236 384v-58M250 384v-58M264 384v-58" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <g key={run}>
          <path className="flight" d={PATH} pathLength="100" fill="none" stroke="#ff9a6b" strokeWidth="6" strokeLinecap="round" />
          <circle className="ball" r="13" fill="#fff" stroke="#ff9a6b" strokeWidth="5" style={{ offsetPath: `path("${PATH}")` }} />
          <text className="big6" x="560" y="252" textAnchor="middle">6</text>
        </g>
      </svg>
      <div className="six-text">
        <div>
          <h4>The Six That Won the World Cup</h4>
          <p>2 April 2011, Wankhede Stadium, Mumbai. India needed 275 against Sri Lanka. Dhoni finished it with a six, 91 not out from 79 balls.</p>
        </div>
        <div className="row">
          <button type="button" className="btn hot" onClick={() => setRun(run + 1)}>Replay the Six</button>
          <a className="btn" href="https://www.youtube.com/watch?v=R0alThHNb0Y" target="_blank" rel="noreferrer">Watch the Real One by ICC</a>
        </div>
      </div>
    </div>
  );
}
