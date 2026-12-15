// Tiny WebAudio synth: chimes for finds, a soft thud for mistakes, a
// three-note flourish for a cleared scene. No audio files.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function sfxFound(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
}

export function sfxMiss() {
  tone(150, 0, 0.22, 'triangle', 0.16);
  tone(112, 0.05, 0.26, 'triangle', 0.12);
}

export function sfxHint() {
  tone(1180, 0, 0.18, 'sine', 0.1);
  tone(1560, 0.1, 0.24, 'sine', 0.09);
}

export function sfxClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.42, 'sine', 0.16));
}

export function sfxClick() { tone(440, 0, 0.08, 'sine', 0.07); }
