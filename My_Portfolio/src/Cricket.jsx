import { useEffect, useRef, useState } from "react";

// One over of cricket. Hit the ball when it reaches the glowing ring: better timing, more runs.
const BAT = 212, STUMPS = 118, GROUND = 290, H = 350;
const HIT_Y = 218;
// Phones get a shorter pitch, so everything is drawn larger.
const field = (narrow) => (narrow ? { W: 520, START: 440, BOUNCE: 320 } : { W: 900, START: 790, BOUNCE: 430 });
const pathY = (x, { START, BOUNCE }) => (x > BOUNCE
  ? 110 + (GROUND - 10 - 110) * ((START - x) / (START - BOUNCE)) ** 1.6
  : GROUND - 10 - (GROUND - 10 - HIT_Y) * Math.sin(Math.min(1, (BOUNCE - x) / (BOUNCE - BAT)) * (Math.PI / 2)));
// Milliseconds away from perfect timing.
const judge = (ms) => (ms <= 130 ? 6 : ms <= 220 ? 4 : ms <= 320 ? 2 : ms <= 420 ? 1 : 0);
const SAY = { 6: "Six! Into the Stands", 4: "Four! To the Boundary", 2: "Two Runs", 1: "Quick Single", 0: "Missed It. Bowled!" };
const readBest = () => { try { return Number(localStorage.getItem("best-over")) || 0; } catch { return 0; } };

export default function Cricket() {
  const canvas = useRef(), g = useRef({ mode: "idle" }), swing = useRef(() => {});
  const [ui, setUi] = useState({ runs: 0, wickets: 0, ball: 0, say: "Tap anywhere on the field when the ball enters the glowing ring.", mode: "idle" });
  const [best, setBest] = useState(readBest);

  useEffect(() => {
    const c = canvas.current, x = c.getContext("2d");
    const d = Math.min(devicePixelRatio || 1, 2);
    let frame, last = 0, col = {};
    const s = g.current;
    let f, W;
    const fit = () => {
      if (s.mode !== "idle") return;
      f = field(c.clientWidth < 560); W = f.W;
      c.width = W * d; c.height = H * d;
      c.style.aspectRatio = `${W} / ${H}`;
      if (col.aqua) draw();
    };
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
      for (let i = 0; i * 19.3 < W; i++) dot(20 + i * 19.3, 62 + (i % 3) * 13, 6, col.line);
      line([[0, 106], [W, 106]], col.line, 5);
      line([[0, GROUND + 4], [W, GROUND + 4]], col.mist, 4);
      const down = s.mode === "result" && s.runs === 0;
      [0, 11, 22].forEach((o, i) => line(down ? [[STUMPS + o, GROUND], [STUMPS + o - 26 + i * 6, GROUND - 56 + i * 9]] : [[STUMPS + o, GROUND], [STUMPS + o, GROUND - 66]], col.text, 5));
      // Hitting ring: fills in as the ball arrives
      if (s.mode !== "result") {
        const near = s.mode === "ball" ? Math.abs(s.x - BAT) / s.v * 1000 : 9999;
        const hot = near <= 130;
        x.globalAlpha = hot ? 0.45 : 0.16; dot(BAT, HIT_Y, 40, col.orange); x.globalAlpha = 1;
        x.strokeStyle = col.orange; x.lineWidth = hot ? 8 : 4; x.beginPath(); x.arc(BAT, HIT_Y, 40, 0, 7); x.stroke();
        if (hot) { x.fillStyle = col.text; x.font = '700 44px "Familjen Grotesk Variable", sans-serif'; x.textAlign = "left"; x.fillText("Hit!", BAT + 54, HIT_Y - 34); }
      }
      // Batter
      dot(160, 148, 17, col.text);
      line([[160, 167], [156, 225], [140, GROUND]], col.text, 9);
      line([[156, 225], [178, GROUND]], col.text, 9);
      const a = -2.2 + 2.75 * (s.swing || 0), hx = 182, hy = 200, cos = Math.cos(a + 1.15), sin = Math.sin(a + 1.15);
      line([[160, 180], [hx, hy]], col.text, 8);
      line([[hx, hy], [hx + 24 * cos, hy + 24 * sin]], col.text, 6);
      line([[hx + 28 * cos, hy + 28 * sin], [hx + 84 * cos, hy + 84 * sin]], col.orange, 16);
      // Bowler
      const bx = f.START + 42;
      dot(bx, 148, 16, col.aqua);
      line([[bx, 166], [bx + 4, 225], [bx - 14, GROUND]], col.aqua, 8);
      line([[bx + 4, 225], [bx + 24, GROUND]], col.aqua, 8);
      line([[bx, 178], [bx - 30, s.mode === "ball" ? 170 : 120]], col.aqua, 7);
      if (s.mode === "ball" || s.mode === "result") dot(s.x, s.y, 13, col.text);
      if (s.mode === "result" && s.runs > 0) { x.fillStyle = col.aqua; x.font = '700 84px "Familjen Grotesk Variable", sans-serif'; x.textAlign = "center"; x.fillText(s.runs, W / 2 + 40, 225); }
    }
    const bowl = () => Object.assign(s, { mode: "ball", x: f.START, y: 110, v: (f.START - BAT) / (1.7 + Math.random() * 0.5), swing: 0, swung: false, wait: 0 });
    const settle = (runs) => {
      Object.assign(s, { mode: "result", runs, wait: 0, total: s.total + runs, out: s.out + (runs ? 0 : 1), ball: s.ball + 1 });
      setUi({ runs: s.total, wickets: s.out, ball: s.ball, say: SAY[runs], mode: "play" });
    };
    function step(t) {
      const dt = Math.min((t - last) / 1000, 0.04); last = t;
      if (s.swung) s.swing = Math.min(1, s.swing + dt * 9);
      s.rest = Math.max(0, (s.rest ?? 0) - dt);
      if (s.mode === "ball" && s.swung && !s.rest) Object.assign(s, { swung: false, swing: 0 }); // swung early: have another go
      if (s.mode === "ball") {
        s.x -= s.v * dt; s.y = pathY(s.x, f);
        if (s.x <= STUMPS + 22) settle(0);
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
      c.dataset.ms = s.mode === "ball" ? Math.round(((s.x - BAT) / s.v) * 1000) : "";
      draw();
      if (s.mode !== "idle") frame = requestAnimationFrame(step);
    }
    s.start = () => {
      fit();
      Object.assign(s, { total: 0, out: 0, ball: 0 });
      setUi({ runs: 0, wickets: 0, ball: 0, say: "Here Comes the First Ball", mode: "play" });
      bowl(); last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(step);
    };
    swing.current = () => {
      if (s.mode === "idle") return s.start();
      if (s.mode !== "ball" || s.swung) return;
      s.swung = true;
      s.rest = 0.35;
      const runs = judge((Math.abs(s.x - BAT) / s.v) * 1000);
      if (runs) settle(runs);
    };
    fit();
    paint();
    addEventListener("resize", fit);
    document.fonts?.ready.then(draw);
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); removeEventListener("resize", fit); s.mode = "idle"; };
  }, []);

  const playing = ui.mode === "play";
  return (
    <div className="game">
      <h3>Can You Hit Six Sixes?</h3>
      <p>Six balls. Tap when the ball enters the ring. If you tap early, just tap again.</p>
      <canvas ref={canvas} role="img" aria-label="Cricket field with a batter and a bowler" onPointerDown={() => swing.current()} />
      <div className="row">
        <button type="button" className="btn hot swing" onPointerDown={(e) => { e.preventDefault(); swing.current(); }}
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
