import { useState } from "react";
import { siteUrl } from "./content.js";
import { tools } from "./mcp-catalog.js";

const ADDRESS = `${siteUrl}/mcp`;
const SETUP = [
  ["Claude", "Add a custom connector and paste this address.", ADDRESS],
  ["Claude Code", "Run this in your terminal.", `claude mcp add --transport http deepak ${ADDRESS}`],
  ["Cursor", "Add this to your mcp.json file.", JSON.stringify({ mcpServers: { deepak: { url: ADDRESS } } }, null, 2)],
  ["VS Code", "Add this to .vscode/mcp.json.", JSON.stringify({ servers: { deepak: { type: "http", url: ADDRESS } } }, null, 2)],
];

async function callTool(name, args) {
  const res = await fetch("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.text();
  const line = raw.split("\n").find((l) => l.startsWith("data:") && l.includes('"result"'));
  const { result } = JSON.parse(line ? line.slice(5) : raw);
  if (!result || result.isError) throw new Error("Tool failed");
  return JSON.parse(result.content[0].text);
}

const NAMES = { github: "GitHub", linkedin: "LinkedIn", leetcode: "LeetCode" };
const label = (k) => NAMES[k] ?? (/[A-Z ]/.test(k[0]) ? k : k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()));

function Value({ v }) {
  if (Array.isArray(v)) {
    return typeof v[0] === "object"
      ? <div className="stackv">{v.map((x, i) => <Value key={i} v={x} />)}</div>
      : <ul>{v.map((x) => <li key={x}>{x}</li>)}</ul>;
  }
  if (v && typeof v === "object") {
    return <dl className="kv">{Object.entries(v).filter(([, x]) => !(x && typeof x === "object" && !Object.keys(x).length)).map(([k, x]) => <div key={k}><dt>{label(k)}</dt><dd><Value v={x} /></dd></div>)}</dl>;
  }
  if (/^https:\/\//.test(v)) return <a href={v} target="_blank" rel="noreferrer">{v.replace("https://", "")}</a>;
  return String(v);
}

export default function McpExplorer() {
  const [pick, setPick] = useState(0);
  const [text, setText] = useState("");
  const [state, setState] = useState({ kind: "idle" });
  const [raw, setRaw] = useState(false);
  const [setup, setSetup] = useState(0);
  const [copied, setCopied] = useState("");
  const tool = tools[pick];
  const busy = state.kind === "busy";
  const args = tool.input && text.trim() ? { [tool.input.key]: text.trim() } : {};

  function choose(i) {
    setPick(i);
    setText(tools[i].input?.sample ?? "");
    setState({ kind: "idle" });
  }
  async function submit(e) {
    e.preventDefault();
    setState({ kind: "busy" });
    const start = performance.now();
    try {
      const data = await callTool(tool.name, args);
      setState({ kind: "ok", data, ms: Math.round(performance.now() - start) });
    } catch {
      setState({ kind: "error" });
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(SETUP[setup][2]);
      setCopied("Copied");
    } catch {
      setCopied("Select the text and copy it");
    }
  }

  return (
    <>
      <div className="explorer">
        <div className="tool-list" role="group" aria-label="MCP Tools">
          {tools.map((t, i) => (
            <button type="button" key={t.name} aria-pressed={pick === i} disabled={busy} onClick={() => choose(i)}>{t.title}</button>
          ))}
        </div>
        <div className="tool-pane">
          <form onSubmit={submit}>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
            {tool.input && (
              <>
                <label htmlFor="tool-input">{tool.input.label}</label>
                {tool.input.long
                  ? <textarea id="tool-input" rows="4" maxLength={tool.input.max} required value={text} onChange={(e) => setText(e.target.value)} />
                  : <input id="tool-input" maxLength={tool.input.max} required={!tool.input.optional} value={text} onChange={(e) => setText(e.target.value)} />}
              </>
            )}
            <div className="row">
              <button className="btn hot" disabled={busy}>{busy ? "Calling" : "Call This Tool"}</button>
              <code>{tool.name}</code>
            </div>
          </form>
          <div className="answer">
            <div className="answer-top">
              <span role="status">
                {state.kind === "ok" ? `Answered in ${state.ms} ms` : state.kind === "busy" ? "Asking the server" : state.kind === "error" ? "The server didn't answer. Try again in a moment." : "The server's real answer appears here."}
              </span>
              {state.kind === "ok" && <button type="button" className="link" aria-pressed={raw} onClick={() => setRaw(!raw)}>{raw ? "Show Readable View" : "Show Raw JSON"}</button>}
            </div>
            {state.kind === "ok" && (
              <div className="answer-body" tabIndex="0" role="region" aria-label="Server Answer">
                {raw ? <pre>{JSON.stringify(state.data, null, 2)}</pre> : <Value v={state.data} />}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mcp-more">
        <div>
          <h3>Connect Your Own Assistant</h3>
          <p>You also get ready-made prompts to screen for a role, write interview questions or sum up my work.</p>
        </div>
        <div>
          <div className="tabs" role="group" aria-label="Choose Your App">
            {SETUP.map(([n], i) => <button type="button" key={n} aria-pressed={setup === i} onClick={() => { setSetup(i); setCopied(""); }}>{n}</button>)}
          </div>
          <p>{SETUP[setup][1]}</p>
          <pre className="snippet">{SETUP[setup][2]}</pre>
          <div className="row"><button type="button" className="btn light" onClick={copy}>Copy</button><span role="status">{copied}</span></div>
        </div>
      </div>
    </>
  );
}
