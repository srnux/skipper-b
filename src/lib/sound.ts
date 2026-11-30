/**
 * Plays a sound signal with Web Audio (prototype play(), line 1352).
 * "." short blast, "-" long blast, "bell" rapid ringing. Blasts are
 * shortened for listening (short 0.35 s, long 1.5 s), the ratio is what
 * matters. Created lazily on the first click, as browsers require.
 */
let ctx: AudioContext | null = null;

export function playSignal(code: string): void {
  try {
    ctx ??= new AudioContext();
  } catch {
    return;
  }
  const ac = ctx;
  if (ac.state === 'suspended') void ac.resume();
  let t = ac.currentTime + 0.05;

  if (code === 'bell') {
    for (let i = 0; i < 14; i++) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.frequency.value = 1250;
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.3);
      t += 0.17;
    }
    return;
  }

  for (const c of code) {
    const d = c === '.' ? 0.35 : 1.5;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 380;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.03);
    g.gain.setValueAtTime(0.12, t + d - 0.05);
    g.gain.linearRampToValueAtTime(0, t + d);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + d);
    t += d + 0.28;
  }
}
