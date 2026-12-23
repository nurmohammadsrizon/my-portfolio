// Sound effects are synthesised with the Web Audio API, so there are no audio files to download.
let ctx: AudioContext | null = null;
let muted = false;

export const isMuted = () => muted;
export function setMuted(value: boolean) {
  muted = value;
  try { localStorage.setItem("muted", value ? "1" : "0"); } catch {}
}
export function loadMuted() {
  try { muted = localStorage.getItem("muted") === "1"; } catch {}
  return muted;
}

function tone(type: OscillatorType, from: number, to: number, at: number, length: number, volume: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

export function play(kind: "click" | "nav") {
  if (muted) return;
  // Created on the first click: browsers only allow audio after the visitor interacts.
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  if (kind === "click") {
    tone("square", 1400, 220, 0, 0.07, 0.05);
  } else {
    tone("sawtooth", 220, 880, 0, 0.14, 0.05);
    tone("sine", 990, 1480, 0.07, 0.16, 0.08);
  }
}
