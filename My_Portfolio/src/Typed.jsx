import { useEffect, useState } from "react";

export default function Typed({ lines }) {
  const [n, setN] = useState(0);
  const [len, setLen] = useState(lines[0].length);
  const [back, setBack] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = lines[n].length;
    const wait = back ? (len === full ? 2200 : 28) : 62;
    const t = setTimeout(() => {
      if (back && len === 0) { setN((n + 1) % lines.length); setBack(false); }
      else if (!back && len === full) setBack(true);
      else setLen(len + (back ? -1 : 1));
    }, wait);
    return () => clearTimeout(t);
  }, [n, len, back, lines]);
  return (
    <p className="typed">
      <span className="sr">{lines.join(", ")}</span>
      <span aria-hidden="true">{lines[n].slice(0, len)}<i /></span>
    </p>
  );
}
