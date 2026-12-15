// audio.js — procedural WebAudio sounds: find chime, wrong thud, hint shimmer,
// level fanfare. No audio files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(streak = 0) {
  const lift = Math.min(streak, 8) * 40;
  tone(660 + lift, 0, 0.18, 'sine', 0.18);
  tone(990 + lift, 0.07, 0.26, 'sine', 0.16);
  tone(1320 + lift, 0.14, 0.3, 'triangle', 0.1);
}

export function playWrong() {
  tone(150, 0, 0.22, 'square', 0.07);
  tone(110, 0.05, 0.26, 'square', 0.06);
}

export function playHint() {
  tone(1560, 0, 0.2, 'sine', 0.08);
  tone(2090, 0.09, 0.28, 'sine', 0.07);
}

export function playClick() { tone(520, 0, 0.08, 'triangle', 0.08); }

export function playFanfare() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.15));
  tone(1318, 0.82, 0.6, 'sine', 0.14);
}

export function playTick() { tone(880, 0, 0.06, 'sine', 0.05); }
