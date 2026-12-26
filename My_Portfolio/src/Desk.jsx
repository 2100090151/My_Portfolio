import desk from "./desk.webp";

const CODE = ["def answer(email):", "  docs = search(email)", "  if not relevant(docs):", "    docs = retry(email)", "  draft = write(docs)", "  check(draft, docs)", "  return ask_me(draft)"];

// The cartoon, with real code typing itself on the monitor.
export default function Desk() {
  return (
    <div className="desk">
      <img src={desk} width="1100" height="1106" alt="Cartoon of Deepak coding at his desk" />
      <svg viewBox="0 0 1100 1106" aria-hidden="true">
        <defs><clipPath id="glass"><path d="M91 141 404 172 428 443 121 443z" /></clipPath></defs>
        <g clipPath="url(#glass)">
          <path d="M85 135h350v315H85z" fill="#0b2226" />
          <g transform="matrix(0.984 0.098 0.103 1.013 90 140)">
            {CODE.map((line, i) => (
              <text key={line} x="18" y={48 + i * 35} style={{ "--n": i }} className={i === 0 || i === 6 ? "bright" : ""}>{line}</text>
            ))}
            <rect className="caret" x="18" y={48 + 7 * 35 - 20} width="12" height="24" />
          </g>
        </g>
      </svg>
    </div>
  );
}
