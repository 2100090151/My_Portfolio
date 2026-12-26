import { useState } from "react";

// A real consistent hashing ring, so visitors can see the idea from the repository at work.
const KEYS = 48, SPOTS = 3, SEED = 856647, NAMES = "ABCDEF";
function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
}
const keys = Array.from({ length: KEYS }, (_, i) => ({ at: hash(`order-${i}`), raw: Math.floor(hash(`order-${i}`) * 1e6) }));
const spotsOf = (servers) => servers.flatMap((s) => Array.from({ length: SPOTS }, (_, i) => ({ s, i, at: hash(`${SEED}-${s}-${i}`) }))).sort((a, b) => a.at - b.at);
const owner = (at, spots) => (spots.find((p) => p.at >= at) ?? spots[0]).s;
const owners = (servers) => { const spots = spotsOf(servers); return keys.map((k) => owner(k.at, spots)); };
const place = (at, r) => [160 + r * Math.sin(at * 2 * Math.PI), 160 - r * Math.cos(at * 2 * Math.PI)];

export default function HashRing() {
  const [servers, setServers] = useState(["A", "B", "C"]);
  const [moved, setMoved] = useState(null);
  const now = owners(servers);

  function change(next) {
    const after = owners(next);
    const plain = keys.filter((k) => servers[k.raw % servers.length] !== next[k.raw % next.length]).length;
    setMoved({ set: new Set(after.flatMap((o, i) => (o !== now[i] ? [i] : []))), plain, added: next.length > servers.length });
    setServers(next);
  }
  const spare = [...NAMES].find((n) => !servers.includes(n));

  return (
    <div className="ring">
      <svg viewBox="0 0 320 320" role="img" aria-label={`${KEYS} keys shared between ${servers.length} servers on a hash ring`}>
        <circle className="track" cx="160" cy="160" r="104" fill="none" strokeWidth="5" />
        {keys.map((k, i) => {
          const [x, y] = place(k.at, 140);
          return <circle key={i} className={`k s${now[i]}` + (moved?.set.has(i) ? " moved" : "")} cx={x} cy={y} r={moved?.set.has(i) ? 8 : 5} />;
        })}
        {spotsOf(servers).map((p) => {
          const [x, y] = place(p.at, 104);
          return <g key={p.s + p.i} className="spot"><circle className={`s${p.s}`} cx={x} cy={y} r="11" /><text x={x} y={y + 5}>{p.s}</text></g>;
        })}
        <text className="mid" x="160" y="158">{servers.length}</text><text className="mid small" x="160" y="182">Servers</text>
      </svg>
      <div className="row">
        <button type="button" className="btn hot" disabled={!spare} onClick={() => change([...servers, spare].sort())}>Add a Server</button>
        <button type="button" className="btn" disabled={servers.length < 3} onClick={() => change(servers.slice(0, -1))}>Remove One</button>
      </div>
      <p role="status">
        {moved
          ? <>Only <strong>{moved.set.size} of {KEYS}</strong> keys moved. With simple modulo hashing, <strong>{moved.plain}</strong> would have.</>
          : "Each dot is a key. Add a server and watch how few of them have to move."}
      </p>
    </div>
  );
}
