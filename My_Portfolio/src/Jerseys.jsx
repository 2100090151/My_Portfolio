// Two plain fan jerseys of our own design: no crests, sponsors or official patterns.
const KITS = [
  { team: "Chennai Super Kings", role: "My IPL Team", body: "#f8cd2e", trim: "#1f3f8f", mark: "#1f3f8f", side: "#f29a2e" },
  { team: "India", role: "My Country", body: "#2f86dd", trim: "#0f2f63", mark: "#fff", side: "#ff9a4a" },
];
const BODY = "M72 22 38 38 8 88l32 22 14-20v126q46 12 92 0V90l14 20 32-22-30-50-34-16q-28 22-56 0z";

export default function Jerseys() {
  return (
    <ul className="jerseys">
      {KITS.map((k) => (
        <li key={k.team}>
          <svg viewBox="0 0 200 232" aria-hidden="true">
            <defs><clipPath id={`kit-${k.body.slice(1)}`}><path d={BODY} /></clipPath></defs>
            <path d="M100 4v12M72 24l28-12 28 12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <g clipPath={`url(#kit-${k.body.slice(1)})`}>
              <path d={BODY} fill={k.body} />
              <path d="M54 80l14 150H40zM146 80l-14 150h28z" fill={k.side} />
              <path d="M2 80l44 32M198 80l-44 32" stroke={k.trim} strokeWidth="9" />
              <path d="M50 206q50 14 100 0" stroke={k.trim} strokeWidth="7" fill="none" />
            </g>
            <path d="M72 22q28 22 56 0" fill="none" stroke={k.trim} strokeWidth="8" strokeLinecap="round" />
            <path d={BODY} fill="none" stroke="#21111a" strokeWidth="4" strokeLinejoin="round" />
            <text x="100" y="164" textAnchor="middle" fill={k.mark}>7</text>
          </svg>
          <strong>{k.team}</strong><span>{k.role}</span>
        </li>
      ))}
    </ul>
  );
}
