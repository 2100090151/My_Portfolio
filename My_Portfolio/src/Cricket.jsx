import { useEffect, useRef, useState } from "react";

// One over of cricket. Swing when the ball reaches the bat: better timing, more runs.
const W = 900, H = 330, BAT = 205, STUMPS = 118, START = 800, BOUNCE = 400, GROUND = 270;
const pathY = (x) => (x > BOUNCE ? 95 + (GROUND - 8 - 95) * ((START - x) / (START - BOUNCE)) ** 1.6 : GROUND - 8 - 62 * Math.sin(((BOUNCE - x) / (BOUNCE - 40)) * Math.PI * 0.62));
const judge = (gap) => (gap <= 22 ? 6 : gap <= 42 ? 4 : gap <= 62 ? 2 : gap <= 85 ? 1 : 0);
const SAY = { 6: "Six! Into the Stands", 4: "Four! To the Boundary", 2: "Two Runs", 1: "Quick Single", 0: "Out! Bowled" };
const readBest = () => { try { return Number(localStorage.getItem("best-over")) || 0; } catch { return 0; } };

export default function Cricket() {
  const canvas = useRef(), g = useRef({ mode: "idle" }), swing = useRef(() => {});
  const [ui, setUi] = useState({ runs: 0, wickets: 0, ball: 0, say: "Tap the field or the Swing button when the ball reaches the bat.", mode: "idle" });
  const [best, setBest] = useState(readBest);

  useEffect(() => {
    const c = canvas.current, x = c.getContext("2d");
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = W * d; c.height = H * d;
    let frame, last = 0, col = {};
    const s = g.current;
    const paint = () => {
      const css = getComputedStyle(document.documentElement);
      for (const k of ["aqua", "orange", "line", "text", "mist", "card"]) col[k] = css.getPropertyValue(`--${k}`);
      draw();
    };
    const line = (pts, color, w) => { x.strokeStyle = color; x.lineWidth = w; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
    const dot = (a, b, r, color) => { x.fillStyle = color; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
    function draw() {
      x.setTransform(d, 0, 0, d, 0, 0);
      x.clearRect(0, 0, W, H);
      x.lineCap = x.lineJoin = "round";
      for (let i = 0; i < 46; i++) dot(20 + i * 19.3, 62 + (i % 3) * 13, 6, col.line);
      line([[0, 108], [W, 108]], col.line, 5);
      line([[0, GROUND + 4], [W, GROUND + 4]], col.mist, 4);
      const down = s.mode === "result" && s.runs === 0;
      [0, 11, 22].forEach((o, i) => line(down ? [[STUMPS + o, GROUND], [STUMPS + o - 26 + i * 6, GROUND - 56 + i * 9]] : [[STUMPS + o, GROUND], [STUMPS + o, GROUND - 66]], col.text, 5));
      // Batter
      dot(172, 128, 17, col.text);
      line([[172, 147], [168, 205], [150, GROUND]], col.text, 9);
      line([[168, 205], [190, GROUND]], col.text, 9);
      const a = -2.2 + 2.75 * (s.swing || 0), hx = 196, hy = 180;
      line([[172, 160], [hx, hy]], col.text, 8);
      line([[hx, hy], [hx + 26 * Math.cos(a + 1.15), hy + 26 * Math.sin(a + 1.15)]], col.text, 6);
      line([[hx + 30 * Math.cos(a + 1.15), hy + 30 * Math.sin(a + 1.15)], [hx + 84 * Math.cos(a + 1.15), hy + 84 * Math.sin(a + 1.15)]], col.orange, 15);
      // Bowler
      dot(842, 128, 16, col.aqua);
      line([[842, 146], [846, 205], [828, GROUND]], col.aqua, 8);
      line([[846, 205], [866, GROUND]], col.aqua, 8);
      line([[842, 158], [812, s.mode === "ball" ? 150 : 100]], col.aqua, 7);
      if (s.mode === "ball" || s.mode === "result") dot(s.x, s.y, 9, col.orange);
      if (s.mode === "result" && s.runs > 0) { x.fillStyle = col.aqua; x.font = '700 84px "Familjen Grotesk Variable", sans-serif'; x.textAlign = "center"; x.fillText(s.runs, W / 2, 210); }
    }
    const bowl = () => Object.assign(s, { mode: "ball", x: START, y: 95, v: 430 + Math.random() * 230, swing: 0, swung: false, wait: 0 });
    const settle = (runs) => {
      Object.assign(s, { mode: "result", runs, wait: 0, total: s.total + runs, out: s.out + (runs ? 0 : 1), ball: s.ball + 1 });
      setUi({ runs: s.total, wickets: s.out, ball: s.ball, say: SAY[runs], mode: "play" });
    };
    function step(t) {
      const dt = Math.min((t - last) / 1000, 0.04); last = t;
      if (s.swung) s.swing = Math.min(1, s.swing + dt * 9);
      if (s.mode === "ball") {
        s.x -= s.v * dt; s.y = pathY(s.x);
        if (s.x <= STUMPS + 14) settle(0);
      } else if (s.mode === "result") {
        s.wait += dt;
        if (s.runs) { s.x += (260 + s.runs * 95) * dt; s.y += (s.runs === 6 ? -230 : s.runs === 4 ? -110 : -30) * dt; }
        if (s.wait > 1.1) {
          if (s.ball < 6) bowl();
          else {
            s.mode = "idle";
            const record = s.total > readBest();
            if (record) { try { localStorage.setItem("best-over", s.total); } catch { /* not kept */ } setBest(s.total); }
            setUi((u) => ({ ...u, mode: "done", say: record ? `New Best! ${s.total} Runs in the Over` : `Over Complete. You Scored ${s.total}` }));
          }
        }
      }
      c.dataset.ball = s.mode === "ball" && !s.swung ? Math.round(s.x) : "";
      draw();
      if (s.mode !== "idle") frame = requestAnimationFrame(step);
    }
    s.start = () => {
      Object.assign(s, { total: 0, out: 0, ball: 0 });
      setUi({ runs: 0, wickets: 0, ball: 0, say: "Here Comes the First Ball", mode: "play" });
      bowl(); last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(step);
    };
    swing.current = () => {
      if (s.mode === "idle") return s.start();
      if (s.mode !== "ball" || s.swung) return;
      s.swung = true;
      const runs = judge(Math.abs(s.x - BAT));
      if (runs) settle(runs); // a miss carries on to the stumps
    };
    paint();
    document.fonts?.ready.then(draw);
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); s.mode = "idle"; };
  }, []);

  const playing = ui.mode === "play";
  return (
    <div className="game">
      <h3>Can You Hit Six Sixes?</h3>
      <p>Six balls. Time your swing well and clear the boundary.</p>
      <canvas ref={canvas} role="img" aria-label="Cricket field with a batter and a bowler" onPointerDown={() => swing.current()} />
      <div className="row">
        <button type="button" className="btn hot" onPointerDown={(e) => { e.preventDefault(); swing.current(); }}
          onKeyDown={(e) => { if (!e.repeat && (e.key === " " || e.key === "Enter")) { e.preventDefault(); swing.current(); } }}
          onClick={(e) => { if (e.detail === 0) swing.current(); }}>
          {playing ? "Swing" : ui.mode === "done" ? "Play Again" : "Start the Over"}
        </button>
        <span className="score">{ui.runs}/{ui.wickets}</span>
        <span>Ball {ui.ball} of 6</span>
        {best > 0 && <span>Your Best: {best}</span>}
      </div>
      <p className="fine" role="status">{ui.say}</p>
    </div>
  );
}
