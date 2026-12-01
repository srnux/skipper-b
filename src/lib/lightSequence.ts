/**
 * The timing of a light character: light and dark segments over one period,
 * for the strips in the character table and the lamp simulator. One function
 * for every character, so the table and the charted lights blink alike.
 *
 * Durations follow common practice, not a standard: a flash 0.5 s, quick 60
 * per minute (0.3 s on), very quick 120 per minute (0.15 s on), a long flash
 * 2 s (DOMAIN_RULES: 2 seconds or longer), Morse dot 0.5 s and dash 1.5 s.
 */
import type { LightCharacter, LightColour } from './lightChar';

export interface Segment {
  on: boolean;
  seconds: number;
  /** Set when on. */
  colour?: LightColour;
}

export interface LightSequence {
  segments: Segment[];
  /** Length of one repetition in seconds. */
  period: number;
  /** False for lights without a period (fixed, continuous quick). */
  periodic: boolean;
}

// prettier-ignore
const MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
  J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
};

const FLASH = 0.5;
const FLASH_GAP = 1;
const QUICK = { on: 0.3, off: 0.7 };
const VERY_QUICK = { on: 0.15, off: 0.35 };
const LONG_FLASH = 2;
const ECLIPSE = 0.7;
const ECLIPSE_GAP = 0.8;
/** Window shown for lights that do not repeat. */
const CONTINUOUS_WINDOW = 4;

const round = (s: number) => Math.round(s * 1000) / 1000;

export function lightSequence(lc: LightCharacter): LightSequence {
  const p = lc.period;
  const segs: Segment[] = [];
  const light = (seconds: number) => segs.push({ on: true, seconds });
  const dark = (seconds: number) => segs.push({ on: false, seconds });
  const used = () => segs.reduce((a, s) => a + s.seconds, 0);
  const fillDark = (period: number) => {
    const rest = round(period - used());
    if (rest < 0) throw new Error(`light sequence longer than its period ${period}s`);
    if (rest > 0) dark(rest);
  };
  const flashes = (n: number, on: number, gap: number) => {
    for (let i = 0; i < n; i++) {
      light(on);
      if (i < n - 1) dark(gap);
    }
  };
  const group = lc.group.reduce((a, b) => a + b, 0) || 1;

  switch (lc.rhythm) {
    case 'F':
      if (lc.alternating && p) {
        // Pm B C 6s: the colour changes, the light never goes out.
        for (let i = 0; i < lc.colours.length; i++) light(p / lc.colours.length);
      } else light(p ?? CONTINUOUS_WINDOW);
      break;
    case 'Fl':
      if (lc.alternating && p) {
        // Pm Bl Ž/P 3s: one flash per colour, evenly spaced.
        for (let i = 0; i < lc.colours.length; i++) {
          light(FLASH);
          dark(p / lc.colours.length - FLASH);
        }
      } else {
        flashes(group, FLASH, FLASH_GAP);
        if (p) fillDark(p);
        else dark(FLASH_GAP * 3);
      }
      break;
    case 'LFl':
      light(LONG_FLASH);
      fillDark(p ?? 10);
      break;
    case 'Q':
    case 'VQ': {
      const t = lc.rhythm === 'Q' ? QUICK : VERY_QUICK;
      if (!p) {
        light(t.on);
        dark(t.off);
        break;
      }
      flashes(group, t.on, t.off);
      if (lc.plusLongFlash) {
        dark(t.off);
        light(LONG_FLASH);
      }
      fillDark(p);
      break;
    }
    case 'IQ': {
      // A run of quick flashes over about 60 percent of the period, then dark.
      const period = p ?? 15;
      flashes(Math.round(period * 0.6), QUICK.on, QUICK.off);
      fillDark(period);
      break;
    }
    case 'Oc': {
      const period = p ?? 4;
      if (group <= 1) {
        light(period * 0.75);
        dark(period * 0.25);
      } else {
        light(round(period - group * ECLIPSE - (group - 1) * ECLIPSE_GAP));
        for (let i = 0; i < group; i++) {
          dark(ECLIPSE);
          if (i < group - 1) light(ECLIPSE_GAP);
        }
      }
      break;
    }
    case 'Iso': {
      const period = p ?? 4;
      light(period / 2);
      dark(period / 2);
      break;
    }
    case 'Mo': {
      const code = MORSE[lc.morse ?? ''];
      if (!code) throw new Error(`no Morse code for "${lc.morse}"`);
      [...code].forEach((c, i) => {
        if (i > 0) dark(FLASH);
        light(c === '.' ? FLASH : 3 * FLASH);
      });
      if (p) fillDark(p);
      else dark(3 * FLASH_GAP);
      break;
    }
  }

  // Colours: alternating lights cycle through their colours on each lit
  // segment, every other light shows its first colour (white of a BC light).
  let k = 0;
  for (const s of segs) {
    if (!s.on) continue;
    s.colour = lc.alternating ? lc.colours[k++ % lc.colours.length] : lc.colours[0];
  }
  const period = round(used());
  const periodic = p !== undefined && !(lc.rhythm === 'F' && !lc.alternating);
  return { segments: segs.map((s) => ({ ...s, seconds: round(s.seconds) })), period, periodic };
}

/** State of the light at time t (seconds since start). */
export function lightAt(seq: LightSequence, t: number): Segment {
  let x = ((t % seq.period) + seq.period) % seq.period;
  for (const s of seq.segments) {
    if (x < s.seconds) return s;
    x -= s.seconds;
  }
  return seq.segments[seq.segments.length - 1] as Segment;
}
