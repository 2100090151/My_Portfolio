import { useEffect, useMemo, useRef, useState } from "react";
import { links, skills } from "./content.js";
import { flipTheme } from "./theme.js";

const open = (url) => window.open(url, "_blank", "noopener");

// One place to jump anywhere: Ctrl K on a keyboard, the Menu button on a phone.
export default function Finder({ sections }) {
  const box = useRef(), list = useRef(), button = useRef();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const [note, setNote] = useState("");

  const all = useMemo(() => [
    ...sections.map(([id, name]) => [name, "Go To", () => { document.getElementById(id).scrollIntoView(); }]),
    ["Contact Me", "Go To", () => document.getElementById("contact").scrollIntoView()],
    ["View Resume", "Open", () => open(links.resume)],
    ["LinkedIn", "Open", () => open(links.linkedin)],
    ["GitHub", "Open", () => open(links.github)],
    ["Instagram", "Open", () => open(links.instagram)],
    ["Copy Email Address", "Do", async () => {
      try { await navigator.clipboard.writeText(links.email); setNote("Email address copied"); } catch { setNote(links.email); }
      return true; // stay open to show the note
    }],
    ["Switch Light or Dark Mode", "Do", () => flipTheme(button.current)],
    ...skills.flatMap(([area, names]) => names.map((s) => [s, `${area} Skill`, () => {
      window.dispatchEvent(new CustomEvent("show-skill", { detail: { area, skill: s } }));
      document.getElementById("skills").scrollIntoView();
    }])),
  ], [sections]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length
    ? all.filter(([n, kind]) => words.every((w) => `${n} ${kind}`.toLowerCase().includes(w)))
    : all.filter(([, kind]) => !kind.endsWith("Skill"));

  const show = () => { setQ(""); setAt(0); setNote(""); box.current.showModal(); if (matchMedia("(pointer: coarse)").matches) box.current.focus(); }; // no pop-up keyboard on phones
  const run = async (item) => {
    if (!item) return;
    const stay = item[1] === "Do" && item[0].startsWith("Copy");
    if (!stay) box.current.close();
    await item[2]();
  };

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        box.current.open ? box.current.close() : show();
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: "nearest" }); }, [at]);

  const onKey = (e) => {
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (move && found.length) { e.preventDefault(); setAt((at + move + found.length) % found.length); }
    if (e.key === "Enter") { e.preventDefault(); run(found[at]); }
  };

  return (
    <>
      <button type="button" ref={button} className="find" onClick={show} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <g className="glass"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></g>
          <path className="lines" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className="find-menu">Menu</span><span className="find-key">Ctrl K</span><span className="sr">Find Anything on This Site</span>
      </button>
      <dialog ref={box} tabIndex={-1} className="finder" aria-label="Find Anything" onClick={(e) => e.target === box.current && box.current.close()}>
        <div className="finder-in">
          <div className="finder-top">
            <input value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={onKey} placeholder="Find a section, link or skill" aria-label="Find a section, link or skill"
              role="combobox" aria-expanded="true" aria-controls="finder-list" aria-activedescendant={found[at] ? `f-${at}` : undefined} />
            <button type="button" className="link" onClick={() => box.current.close()}>Close</button>
          </div>
          <ul id="finder-list" role="listbox" ref={list}>
            {found.map((item, i) => (
              <li key={item[0] + item[1]} id={`f-${i}`} role="option" aria-selected={i === at} onPointerMove={() => i !== at && setAt(i)} onClick={() => run(item)}>
                <strong>{item[0]}</strong><span>{item[1]}</span>
              </li>
            ))}
          </ul>
          <p role="status">{note || (found.length ? "" : `Nothing matches “${q}”. Try Java, MCP or resume.`)}</p>
        </div>
      </dialog>
    </>
  );
}
