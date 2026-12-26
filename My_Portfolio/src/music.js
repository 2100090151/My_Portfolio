import { useSyncExternalStore } from "react";

// One shared player: the header button and the Beyond the Code button control the same sound.
let playing = false, ctx, gain, ready;
const listeners = new Set();
const set = (v) => { playing = v; listeners.forEach((l) => l()); };

async function load() {
  const res = await fetch("/calm-loop.mp3");
  if (!res.ok) throw new Error(`Music file: ${res.status}`);
  const source = ctx.createBufferSource();
  source.buffer = await ctx.decodeAudioData(await res.arrayBuffer());
  source.loop = true;
  source.loopStart = 0.3; // the file repeats after exactly 48 seconds, so this window has no seam
  source.loopEnd = 48.3;
  source.connect(gain);
  source.start();
}

async function toggle() {
  if (playing) {
    set(false);
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    setTimeout(() => { if (!playing) ctx.suspend(); }, 700);
    return;
  }
  set(true);
  try {
    if (!ctx) {
      ctx = new AudioContext();
      gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(ctx.destination);
    }
    const awake = ctx.resume();
    ready ??= load();
    await Promise.all([awake, ready]);
    if (playing) gain.gain.setTargetAtTime(0.45, ctx.currentTime, 0.5);
  } catch (e) {
    console.warn("Music could not start:", e.message);
    ready = undefined;
    set(false);
  }
}

export const useMusic = () => [useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => playing), toggle];
