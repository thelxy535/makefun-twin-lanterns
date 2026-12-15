// Tiny WebAudio sound kit: every sound is synthesised, no audio files.
// A soft music-box arpeggio loops under the game; finds chime, misses
// thud gently, hints sparkle and finishing a scene plays a little fanfare.

let ctx = null;
let master = null;
let musicTimer = null;
let muted = false;

function ensureContext() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  if (!ensureContext() || muted) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function unlockAudio() {
  if (ensureContext() && ctx.state === 'suspended') ctx.resume();
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}
export function isMuted() { return muted; }

// A rising two-note chime; pitch climbs with the combo streak.
export function playFound(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.42, 'sine', 0.16);
  tone(base * 2, 0.14, 0.5, 'triangle', 0.1);
}

export function playMiss() {
  tone(196, 0, 0.22, 'triangle', 0.14, 147);
}

export function playHint() {
  [1318, 1568, 2093].forEach((f, i) => tone(f, i * 0.09, 0.4, 'sine', 0.09));
}

export function playTick() {
  tone(1180, 0, 0.06, 'sine', 0.045);
}

export function playFanfare() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    tone(f, i * 0.13, 0.55, 'triangle', 0.16));
  tone(1319, 0.82, 0.9, 'sine', 0.14);
  tone(1568, 0.82, 0.9, 'sine', 0.08);
}

// Gentle music-box loop in C major pentatonic; starts on first input.
const MELODY = [523, 587, 659, 784, 659, 587, 523, 440, 523, 659, 880, 784, 659, 587, 523, 0];
export function startMusic() {
  if (musicTimer || !ensureContext()) return;
  let step = 0;
  const playStep = () => {
    const note = MELODY[step % MELODY.length];
    if (note) tone(note, 0, 0.85, 'sine', 0.035);
    if (step % 8 === 0) tone(262, 0, 1.8, 'triangle', 0.028);
    if (step % 8 === 4) tone(330, 0, 1.8, 'triangle', 0.024);
    step++;
  };
  playStep();
  musicTimer = setInterval(playStep, 460);
}
