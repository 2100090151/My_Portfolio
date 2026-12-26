import { useEffect, useRef, useState } from "react";
import { agentic } from "./content.js";

const DRAFT = "Hi Meera,\n\nYes, the demo can move to Thursday at 4 pm. The agenda is attached.\n\nRegards,\nDeepak";
const FINISH = [
  [3, "Wrote a reply from the two passages that passed."],
  [4, "Every fact in the draft matches its source."],
  [5, "Paused. The draft is waiting for you."],
];
// Each step is [index in agentic.workflow, what happened]. Sample data only.
const RUNS = [
  {
    name: "Clear Question",
    mail: "Can we move Wednesday's demo to Thursday? Please share the agenda too.",
    steps: [[0, "This is a question, so it needs a reply."], [1, "Found passages in Demo Schedule and Agenda."], [2, "Both passages answer the question."], ...FINISH],
  },
  {
    name: "Weak First Search",
    mail: "Is the later slot we talked about still free?",
    steps: [[0, "This is a question, so it needs a reply."], [1, "Found one passage, about office hours."], [2, "That doesn't answer it. Searching again."], [1, "Second search found Demo Schedule and Agenda."], [2, "Both passages answer the question."], ...FINISH],
  },
  {
    name: "Newsletter",
    mail: "This week's top 10 productivity tips.",
    steps: [[0, "This is a newsletter, so the agent leaves it alone."]],
  },
];

export default function AgentRun() {
  const [pick, setPick] = useState(0);
  const [at, setAt] = useState(-1); // -1 means not started
  const [draft, setDraft] = useState(DRAFT);
  const [sent, setSent] = useState(false);
  const timer = useRef();
  const run = RUNS[pick];
  const started = at >= 0;
  const done = at === run.steps.length - 1;
  const waiting = done && run.steps[at][0] === 5;

  useEffect(() => {
    if (started && !done) timer.current = setTimeout(() => setAt(at + 1), 1100);
    return () => clearTimeout(timer.current);
  }, [at, started, done]);

  const reset = (i) => { setPick(i); setAt(-1); setSent(false); setDraft(DRAFT); };
  const seen = new Set(run.steps.slice(0, at + 1).map(([n]) => n));
  const current = started ? run.steps[at][0] : -1;
  const retrying = started && at > 0 && run.steps[at][0] === 1 && run.steps[at - 1][0] === 2;

  return (
    <div className="run">
      <div className="run-top">
        <div className="tabs" role="group" aria-label="Sample Email">
          {RUNS.map((r, i) => (
            <button type="button" key={r.name} aria-pressed={pick === i} onClick={() => reset(i)}>{r.name}</button>
          ))}
        </div>
        <button type="button" className="btn hot" onClick={() => { reset(pick); setAt(0); }} disabled={started && !done}>
          {!started ? "Run the Agent" : done ? "Run Again" : "Running"}
        </button>
      </div>

      <div className="graph-box">
        <div className={"retry" + (retrying ? " on" : "")} aria-hidden="true"><span>Up to 3 Retries</span></div>
        <ol className="graph">
          {agentic.workflow.map(([name, does], i) => (
            <li key={name} className={(i === current ? "now" : seen.has(i) ? "seen" : "") + (seen.has(i + 1) ? " passed" : "")}>
              <span className="dot" aria-hidden="true" />
              <strong>{name}</strong>
              <span className="does">{does}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="run-bottom">
        <div>
          <h4>Sample Email</h4>
          <p className="mail-in">{run.mail}</p>
          <h4>Agent Log</h4>
          <ol className="log" aria-live="polite">
            {started
              ? run.steps.slice(0, at + 1).map(([n, text], i) => <li key={i}><strong>{agentic.workflow[n][0]}</strong><span>{text}</span></li>)
              : <li>Press Run the Agent to follow this email through the graph.</li>}
          </ol>
        </div>
        <div>
          <h4><label htmlFor="draft">{sent ? "Approved Reply" : "Draft Reply"}</label></h4>
          <textarea id="draft" rows="8" readOnly={!waiting || sent} value={waiting ? draft : ""} onChange={(e) => setDraft(e.target.value)}
            placeholder={started && done && !waiting ? "No reply needed." : "The draft appears here once it passes the fact-check."} />
          <div className="row">
            <button type="button" className="btn" disabled={!waiting || sent || !draft.trim()} onClick={() => setSent(true)}>{sent ? "Approved" : "Approve and Send"}</button>
            <span role="status">{sent ? "In the real app, the reply goes out now." : waiting ? "Your turn. Edit it or approve it." : ""}</span>
          </div>
        </div>
      </div>
      <p className="fine">This is a simulation of ReplyDesk's workflow with made-up emails. Nothing is sent.</p>
    </div>
  );
}
