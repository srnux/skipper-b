/**
 * Light characters. Croatian chart notation is the canonical form in data
 * (for example "B K Bl (6) + D Bl 15s"), parsed into a language neutral
 * structure and rendered back as Croatian or international notation.
 *
 * Croatian abbreviations (see handoff/docs/DOMAIN_RULES.md):
 *   colours  B white, C red, Z green, Ž yellow, P blue, BC sectored white and red
 *   rhythm   Bl flash, D Bl long flash, K Bl quick, VK Bl very quick,
 *            K Bl Pk interrupted quick, Pk occulting, Izo isophase,
 *            Mo (X) Morse code, Pm alternating, no rhythm word = fixed
 */

export type Rhythm = 'F' | 'Fl' | 'LFl' | 'Q' | 'VQ' | 'IQ' | 'Oc' | 'Iso' | 'Mo';
export type LightColour = 'W' | 'R' | 'G' | 'Y' | 'Bu';

export interface LightCharacter {
  rhythm: Rhythm;
  colours: LightColour[];
  /** True for "BC": one light, coloured by sector. */
  sectored: boolean;
  /** True for "Pm": the colours alternate. */
  alternating: boolean;
  /** Flashes per group, for example [3] for K Bl (3). Empty when not grouped. */
  group: number[];
  /** Q(6)+LFl: a long flash follows the group. */
  plusLongFlash: boolean;
  /** Letter for Mo (A). */
  morse?: string;
  /** Period in seconds. */
  period?: number;
  /** Height in metres above mean sea level. */
  height?: number;
  /** Nominal range in nautical miles, two values for a sectored light (8/5M). */
  range?: number[];
}

const HR_COLOUR: Record<string, LightColour> = { B: 'W', C: 'R', Z: 'G', Ž: 'Y', P: 'Bu' };
const COLOUR_HR: Record<LightColour, string> = { W: 'B', R: 'C', G: 'Z', Y: 'Ž', Bu: 'P' };

/** Croatian rhythm words, longest first so "K Bl Pk" wins over "K Bl". */
const HR_RHYTHM: [string[], Rhythm][] = [
  [['K', 'Bl', 'Pk'], 'IQ'],
  [['VK', 'Bl'], 'VQ'],
  [['K', 'Bl'], 'Q'],
  [['D', 'Bl'], 'LFl'],
  [['Bl'], 'Fl'],
  [['Pk'], 'Oc'],
  [['Izo'], 'Iso'],
  [['Mo'], 'Mo'],
];
const RHYTHM_HR: Record<Rhythm, string> = Object.fromEntries([
  ['F', ''],
  ...HR_RHYTHM.map(([words, r]) => [r, words.join(' ')]),
]) as Record<Rhythm, string>;

export function parseLightCharacter(input: string): LightCharacter {
  const tokens = input
    .trim()
    .replace(/\s*\(\s*/g, ' (')
    .replace(/\s*\)/g, ')')
    .replace(/\s*\+\s*/g, ' + ')
    .split(/\s+/)
    .filter(Boolean);

  const lc: LightCharacter = {
    rhythm: 'F',
    colours: [],
    sectored: false,
    alternating: false,
    group: [],
    plusLongFlash: false,
  };
  let rhythmSeen = false;
  const fail = (why: string): never => {
    throw new Error(`Light character "${input}": ${why}`);
  };

  let i = 0;
  while (i < tokens.length) {
    const t = tokens[i] as string;
    const at = (words: string[]) => words.every((w, k) => tokens[i + k] === w);

    if (t === 'Pm') {
      lc.alternating = true;
      i += 1;
      continue;
    }
    if (t === 'BC') {
      lc.colours.push('W', 'R');
      lc.sectored = true;
      i += 1;
      continue;
    }
    if (/^[BCZŽP](\/[BCZŽP])*$/.test(t)) {
      for (const c of t.split('/')) lc.colours.push(HR_COLOUR[c] as LightColour);
      i += 1;
      continue;
    }
    if (t === '+') {
      if (!at(['+', 'D', 'Bl'])) fail('only "+ D Bl" may follow a group');
      lc.plusLongFlash = true;
      i += 3;
      continue;
    }
    const rhythm = HR_RHYTHM.find(([words]) => at(words));
    if (rhythm) {
      if (rhythmSeen) fail('two rhythms');
      rhythmSeen = true;
      lc.rhythm = rhythm[1];
      i += rhythm[0].length;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = t.match(/^\(([A-Z])\)$/))) {
      if (lc.rhythm !== 'Mo') fail('a letter group needs Mo');
      lc.morse = m[1];
    } else if ((m = t.match(/^\((\d+(?:\+\d+)*)\)$/))) {
      lc.group = (m[1] as string).split('+').map(Number);
    } else if ((m = t.match(/^(\d+(?:[.,]\d+)?)s$/))) {
      lc.period = Number((m[1] as string).replace(',', '.'));
    } else if ((m = t.match(/^(\d+)m$/))) {
      lc.height = Number(m[1]);
    } else if ((m = t.match(/^(\d+(?:\/\d+)*)M$/))) {
      lc.range = (m[1] as string).split('/').map(Number);
    } else {
      fail(`unknown token "${t}"`);
    }
    i += 1;
  }

  if (lc.colours.length === 0) fail('no colour');
  if (lc.rhythm === 'Mo' && !lc.morse) fail('Mo needs a letter');
  return lc;
}

const tail = (lc: LightCharacter): string[] => [
  ...(lc.period !== undefined ? [`${lc.period}s`] : []),
  ...(lc.height !== undefined ? [`${lc.height}m`] : []),
  ...(lc.range ? [`${lc.range.join('/')}M`] : []),
];

const groupPart = (lc: LightCharacter): string =>
  lc.morse ? `(${lc.morse})` : lc.group.length ? `(${lc.group.join('+')})` : '';

/** Croatian notation, the form used on Croatian charts and in the exam. */
export function formatHr(lc: LightCharacter): string {
  const colours = lc.sectored ? 'BC' : lc.colours.map((c) => COLOUR_HR[c]).join('/');
  const rhythm = [RHYTHM_HR[lc.rhythm], groupPart(lc)].filter(Boolean).join(' ');
  const parts = lc.alternating ? ['Pm', rhythm, colours] : [colours, rhythm];
  if (lc.plusLongFlash) parts.push('+ D Bl');
  return [...parts.filter(Boolean), ...tail(lc)].join(' ');
}

/**
 * International notation (IHO chart 1 style). White is left out unless the
 * light is sectored or alternating, as on international charts.
 * REVIEW in step 6: check against INT 1 and the German BSH notation.
 */
export function formatIntl(lc: LightCharacter): string {
  const onlyWhite = lc.colours.length === 1 && lc.colours[0] === 'W';
  const colours = onlyWhite ? '' : lc.colours.join('');
  // A fixed light that changes colour is just "Al.WR", without F.
  if (lc.alternating && lc.rhythm === 'F') return [`Al.${colours}`, ...tail(lc)].join(' ');
  const rhythm = `${lc.alternating ? 'Al.' : ''}${lc.rhythm}${groupPart(lc)}${lc.plusLongFlash ? '+LFl' : ''}`;
  return [rhythm, colours, ...tail(lc)].filter(Boolean).join(' ');
}
