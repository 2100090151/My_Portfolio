import { useEffect, useRef } from "react";

// The night sky from the first version of this site. Still when motion is reduced.
export default function Sky() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [], w, h, frame, last = 0, shot = null, next = 3500;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * d; c.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      stars = Array.from({ length: Math.min(190, Math.round((w * h) / 6500)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.4 + Math.random() ** 3 * 1.7, p: Math.random() * 6.3, v: 1.5 + Math.random() * 4,
      }));
      draw(0, 0);
    };
    const draw = (t, dt) => {
      x.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.x = (s.x + s.v * dt) % w;
        x.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t / 2600 + s.p));
        x.fillStyle = s.r > 1.5 ? "#5ff3e6" : "#fff";
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
      }
      if (!still && t > next) { shot = { x: w * (0.1 + Math.random() * 0.5), y: h * Math.random() * 0.3, a: 1 }; next = t + 9000; }
      if (shot) {
        x.globalAlpha = Math.max(shot.a, 0); x.strokeStyle = "#fff"; x.lineWidth = 1.6;
        x.beginPath(); x.moveTo(shot.x, shot.y); x.lineTo(shot.x - 90, shot.y - 38); x.stroke();
        shot.x += 720 * dt; shot.y += 304 * dt; shot.a -= 1.3 * dt;
        if (shot.a <= 0) shot = null;
      }
      x.globalAlpha = 1;
    };
    const loop = (t) => {
      if (t - last > 30) { draw(t, Math.min((t - last) / 1000, 0.1)); last = t; }
      frame = requestAnimationFrame(loop);
    };
    size();
    addEventListener("resize", size);
    if (!still) frame = requestAnimationFrame(loop);
    return () => { removeEventListener("resize", size); cancelAnimationFrame(frame); };
  }, []);
  return <canvas className="sky" ref={ref} aria-hidden="true" />;
}
