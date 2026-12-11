"use client";
// Efectos de sonido sintetizados (sin archivos) + vibración.
let ctx: AudioContext | null = null;
let enabled = true;

export function setSfxEnabled(v: boolean) {
  enabled = v;
}

/** Llamar desde un gesto del usuario para desbloquear audio en móviles. */
export function unlockAudio() {
  if (typeof window === "undefined") return;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") ctx.resume();
}

function tone(freq: number, dur: number, type: OscillatorType = "triangle", delay = 0, gain = 0.12) {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function vibrate(p: number | number[]) {
  if (enabled && typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(p);
}

export const sfx = {
  card() {
    tone(784, 0.12);
    tone(1175, 0.22, "triangle", 0.09);
  },
  mark() {
    tone(180, 0.09, "square", 0, 0.06);
    tone(90, 0.12, "sine", 0.02, 0.12);
    vibrate(18);
  },
  error() {
    tone(160, 0.12, "sawtooth", 0, 0.05);
    tone(120, 0.18, "sawtooth", 0.1, 0.05);
    vibrate([30, 40, 30]);
  },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.28, "triangle", i * 0.13, 0.14));
    vibrate([90, 60, 90, 60, 250]);
  },
};
