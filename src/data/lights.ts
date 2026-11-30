/**
 * Navigation lights, day shapes and sound signals. Language neutral, names
 * and explanations in the dictionaries. Facts pinned in lights.test.ts
 * against handoff/docs/DOMAIN_RULES.md (Lights and shapes).
 * Ported from lightData, types, dayTypes, sounds and fog in the prototype
 * (lines 1189 to 1366).
 */

/** Arcs in degrees. */
export const ARCS = { masthead: 225, sidelight: 112.5, sternlight: 135 } as const;
/** Minimum ranges in nautical miles for vessels under 12 metres. */
export const RANGES_UNDER_12M = { masthead: 2, sidelight: 1, sternlight: 2, allRound: 2 } as const;

/** w white, r red, g green, y yellow, rg the pair of sidelights seen from ahead. */
export type Light = 'w' | 'r' | 'g' | 'y' | 'rg';
export type DayShape =
  'ball' | 'coneUp' | 'coneDown' | 'diamond' | 'cylinder' | 'hourglass' | 'flagA' | 'flagH';

/** Light and day shape cards, night lights top to bottom. */
export const LIGHT_CARDS = [
  { id: 'anchored', night: ['w'], day: ['ball'] },
  { id: 'notUnderCommand', night: ['r', 'r'], day: ['ball', 'ball'] },
  { id: 'restricted', night: ['r', 'w', 'r'], day: ['ball', 'diamond', 'ball'] },
  { id: 'constrainedByDraught', night: ['r', 'r', 'r'], day: ['cylinder'] },
  { id: 'trawling', night: ['g', 'w'], day: ['hourglass'] },
  { id: 'fishing', night: ['r', 'w'], day: ['hourglass'] },
  { id: 'aground', night: ['r', 'r', 'w'], day: ['ball', 'ball', 'ball'] },
  { id: 'pilot', night: ['w', 'r'], day: ['flagH'] },
  { id: 'sailing', night: ['rg'], day: [] },
  { id: 'sailingUnderEngine', night: ['w', 'rg'], day: ['coneDown'] },
  { id: 'towingShort', night: ['w', 'w', 'rg'], day: [] },
  { id: 'towingLong', night: ['w', 'w', 'w', 'rg'], day: ['diamond'] },
  { id: 'towed', night: ['rg'], day: ['diamond'] },
  { id: 'hovercraft', night: ['y', 'w', 'rg'], day: [] },
  { id: 'diving', night: ['r', 'w', 'r'], day: ['flagA'] },
] as const satisfies readonly { id: string; night: readonly Light[]; day: readonly DayShape[] }[];
export type LightCardId = (typeof LIGHT_CARDS)[number]['id'];

/**
 * Night trainer vessels. masthead: masthead lights in a fore and aft line
 * (2 for over 50 metres), mastheadVertical: lights in a vertical line
 * (towing), allRound: the all-round stack top to bottom.
 *
 * Left out on purpose (DOMAIN_RULES, trainer ambiguity rules): a sailing
 * vessel under engine looks the same as a power-driven vessel, and a boat
 * under 7 metres with one white light looks the same as an anchored vessel.
 */
export interface NightVessel {
  id: string;
  masthead: 0 | 1 | 2;
  mastheadVertical?: 2 | 3;
  sidelights: boolean;
  sternlight: boolean;
  allRound: ('w' | 'r' | 'g' | 'y')[];
  sailing?: boolean;
  towing?: boolean;
  /** Air-cushion vessel: the yellow all-round light flashes. */
  flashing?: boolean;
}

export const NIGHT_VESSELS = [
  { id: 'powerUnder50', masthead: 1, sidelights: true, sternlight: true, allRound: [] },
  { id: 'powerOver50', masthead: 2, sidelights: true, sternlight: true, allRound: [] },
  { id: 'sailing', masthead: 0, sidelights: true, sternlight: true, allRound: [], sailing: true },
  {
    id: 'towingShort',
    masthead: 0,
    mastheadVertical: 2,
    sidelights: true,
    sternlight: true,
    allRound: [],
    towing: true,
  },
  {
    id: 'towingLong',
    masthead: 0,
    mastheadVertical: 3,
    sidelights: true,
    sternlight: true,
    allRound: [],
    towing: true,
  },
  { id: 'anchored', masthead: 0, sidelights: false, sternlight: false, allRound: ['w'] },
  { id: 'nucStopped', masthead: 0, sidelights: false, sternlight: false, allRound: ['r', 'r'] },
  { id: 'nucMaking', masthead: 0, sidelights: true, sternlight: true, allRound: ['r', 'r'] },
  { id: 'restricted', masthead: 1, sidelights: true, sternlight: true, allRound: ['r', 'w', 'r'] },
  { id: 'constrained', masthead: 1, sidelights: true, sternlight: true, allRound: ['r', 'r', 'r'] },
  { id: 'trawling', masthead: 0, sidelights: true, sternlight: true, allRound: ['g', 'w'] },
  { id: 'fishing', masthead: 0, sidelights: true, sternlight: true, allRound: ['r', 'w'] },
  { id: 'aground', masthead: 0, sidelights: false, sternlight: false, allRound: ['r', 'r', 'w'] },
  { id: 'pilot', masthead: 0, sidelights: true, sternlight: true, allRound: ['w', 'r'] },
  { id: 'hovercraft', masthead: 1, sidelights: true, sternlight: true, allRound: ['y'], flashing: true },
] as const satisfies readonly NightVessel[];
export type NightVesselId = (typeof NIGHT_VESSELS)[number]['id'];

export type Aspect = 'ahead' | 'port' | 'starboard' | 'astern' | 'allRound';
/** A sailing vessel's optional masthead lights. */
export type SailVariant = 'none' | 'tricolour' | 'redOverGreen';

/** Which aspects the trainer may show for a vessel. */
export function aspectsFor(v: NightVessel): Aspect[] {
  if (!v.sidelights && !v.masthead && !v.mastheadVertical) return ['allRound'];
  // Over 50 metres head-on looks like a towing vessel: never shown from ahead.
  const pool: Aspect[] = v.masthead === 2 ? ['port', 'starboard'] : ['ahead', 'port', 'starboard'];
  if ((v.allRound.length && v.sternlight) || v.towing) pool.push('astern');
  return pool;
}

export interface DayVessel {
  id: string;
  shapes: DayShape[];
  /** What is drawn: a motor vessel, a sailing yacht or a tow. */
  hull: 'motor' | 'sail' | 'tow';
  /** Sails set (sailing vessel under sail). */
  sailsSet?: boolean;
  /** Shape forward, where it is best seen (cone of a yacht under engine). */
  forward?: boolean;
}

export const DAY_VESSELS = [
  { id: 'anchored', shapes: ['ball'], hull: 'motor' },
  { id: 'notUnderCommand', shapes: ['ball', 'ball'], hull: 'motor' },
  { id: 'restricted', shapes: ['ball', 'diamond', 'ball'], hull: 'motor' },
  { id: 'constrained', shapes: ['cylinder'], hull: 'motor' },
  { id: 'fishing', shapes: ['hourglass'], hull: 'motor' },
  { id: 'aground', shapes: ['ball', 'ball', 'ball'], hull: 'motor' },
  { id: 'sailingUnderEngine', shapes: ['coneDown'], hull: 'sail', forward: true },
  { id: 'sailing', shapes: [], hull: 'sail', sailsSet: true },
  { id: 'diving', shapes: ['flagA'], hull: 'motor' },
  { id: 'pilot', shapes: ['flagH'], hull: 'motor' },
  { id: 'power', shapes: [], hull: 'motor' },
  { id: 'towingLong', shapes: ['diamond'], hull: 'tow' },
] as const satisfies readonly DayVessel[];
export type DayVesselId = (typeof DAY_VESSELS)[number]['id'];

/** Sound signals: "." short blast, "-" long blast, "bell" rapid ringing. */
export const SOUND_SIGNALS = [
  { id: 'starboard', code: '.' },
  { id: 'port', code: '..' },
  { id: 'astern', code: '...' },
  { id: 'doubt', code: '.....' },
  { id: 'bend', code: '-' },
  { id: 'overtakeStarboard', code: '--.' },
  { id: 'overtakePort', code: '--..' },
  { id: 'agree', code: '-.-.' },
] as const;
export type SoundId = (typeof SOUND_SIGNALS)[number]['id'];

export const FOG_SIGNALS = [
  { id: 'powerMaking', code: '-' },
  { id: 'powerStopped', code: '--' },
  { id: 'restricted', code: '-..' },
  { id: 'towed', code: '-...' },
  { id: 'anchored', code: 'bell' },
] as const;
export type FogId = (typeof FOG_SIGNALS)[number]['id'];
