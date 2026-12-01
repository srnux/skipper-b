/**
 * Adriatic winds and the Beaufort scale. Wind names are Croatian in every
 * language (CLAUDE.md: bura, jugo and the others stay, explained in text).
 * Directions are where the wind blows from, in degrees.
 */
export const WINDS = [
  { id: 'tramontana', name: 'Tramontana', from: 0 },
  { id: 'bura', name: 'Bura', from: 45 },
  { id: 'levant', name: 'Levant', from: 90 },
  { id: 'jugo', name: 'Jugo', from: 135 },
  { id: 'ostro', name: 'Oštro', from: 180 },
  { id: 'lebic', name: 'Lebić', from: 225 },
  { id: 'pulenat', name: 'Pulenat', from: 270 },
  { id: 'maestral', name: 'Maestral', from: 315 },
] as const;
export type WindId = (typeof WINDS)[number]['id'];

/** The wind selected before the visitor picks one (the prototype opens on bura). */
export const FIRST_WIND: WindId = 'bura';

/**
 * Beaufort scale, grouped as in the prototype. Knots are the WMO ranges:
 * the lower bound of the first force to the upper bound of the last.
 * `knots[1]` undefined means "and more".
 */
export const BEAUFORT = [
  /** Force 0: under 1 knot. */
  { id: 'f0', force: [0], knots: [0, 1] },
  { id: 'f1to2', force: [1, 2], knots: [1, 6] },
  { id: 'f3', force: [3], knots: [7, 10] },
  { id: 'f4', force: [4], knots: [11, 16] },
  { id: 'f5', force: [5], knots: [17, 21] },
  { id: 'f6', force: [6], knots: [22, 27] },
  { id: 'f7', force: [7], knots: [28, 33] },
  { id: 'f8to9', force: [8, 9], knots: [34, 47] },
  { id: 'f10to12', force: [10, 12], knots: [48] },
] as const satisfies readonly { id: string; force: readonly number[]; knots: readonly number[] }[];
export type BeaufortId = (typeof BEAUFORT)[number]['id'];

/** Distress, urgency, safety: in falling order of priority. */
export const RADIO_CALLS = ['mayday', 'panPan', 'securite'] as const;
export type RadioCallId = (typeof RADIO_CALLS)[number];

/** VHF channels and phone numbers (DOMAIN_RULES, Exam and licence). */
export const EMERGENCY = { vhfDistress: 16, vhfDsc: 70, searchAndRescue: 195, emergency: 112 } as const;
