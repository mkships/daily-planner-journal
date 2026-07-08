// All sounds are synthesized with the Web Audio API — no audio files,
// keeping the app fully self-contained and offline-friendly.

let enabled = true;
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

export function setSoundEnabled(v: boolean): void {
  enabled = v;
}

function ac(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function noiseBuffer(c: AudioContext): AudioBuffer {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noise;
}

/** Paper swoosh for the page turn: a band-passed noise sweep. */
export function playFlip(): void {
  if (!enabled) return;
  const c = ac();
  const t = c.currentTime;

  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);

  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(600, t);
  bp.frequency.exponentialRampToValueAtTime(2800, t + 0.16);
  bp.frequency.exponentialRampToValueAtTime(800, t + 0.34);

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.14, t + 0.09);
  g.gain.setValueAtTime(0.14, t + 0.16);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);

  src.connect(bp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + 0.4);
}

/** Soft pencil tick for checkboxes, chips, pickers. */
export function playTick(): void {
  if (!enabled) return;
  const c = ac();
  const t = c.currentTime;

  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  src.playbackRate.value = 1.6;

  const hp = c.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 2400;

  const g = c.createGain();
  g.gain.setValueAtTime(0.09, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

  src.connect(hp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + 0.05);
}

/** Water-glass blip; pitch rises with how full the tracker is (level 0–8). */
export function playDrop(level: number): void {
  if (!enabled) return;
  const c = ac();
  const t = c.currentTime;

  const osc = c.createOscillator();
  osc.type = 'sine';
  const f = 280 + level * 42;
  osc.frequency.setValueAtTime(f, t);
  osc.frequency.exponentialRampToValueAtTime(f * 1.45, t + 0.07);

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.11, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.16);
}
