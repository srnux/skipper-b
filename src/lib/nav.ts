/**
 * Navigation arithmetic, pinned in nav.test.ts against
 * handoff/docs/DOMAIN_RULES.md (Navigation).
 */

/** 1 nautical mile = 1852 metres = one minute of latitude. */
export const METRES_PER_NM = 1852;
/** One cable is a tenth of a nautical mile. */
export const CABLE_NM = 0.1;

/** Distance in nautical miles from speed in knots and time in minutes. */
export const distanceNm = (knots: number, minutes: number): number => (knots * minutes) / 60;
/** Time in minutes from distance in nautical miles and speed in knots. */
export const timeMin = (nm: number, knots: number): number => (nm * 60) / knots;
/** Speed in knots from distance in nautical miles and time in minutes. */
export const speedKn = (nm: number, minutes: number): number => (nm * 60) / minutes;

/** Normalise an angle to 0 (inclusive) to 360 (exclusive) degrees. */
export const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;

/**
 * Compass to chart: MK = KK + deviation, PK = MK + variation, east plus,
 * west minus. Chart to compass: subtract. Results normalised to 0 to 360.
 */
export function compassToTrue(kk: number, deviation: number, variation: number) {
  const mk = norm360(kk + deviation);
  const pk = norm360(mk + variation);
  return { kk: norm360(kk), mk, pk };
}

export function trueToCompass(pk: number, variation: number, deviation: number) {
  const mk = norm360(pk - variation);
  const kk = norm360(mk - deviation);
  return { pk: norm360(pk), mk, kk };
}

/**
 * Variation from a chart's compass rose, for example 2°20'E 2016 (6'E):
 * value and annual change in minutes of arc, east positive.
 * Returns the variation in minutes for the given year.
 */
export interface ChartVariation {
  minutes: number;
  year: number;
  annualChangeMinutes: number;
}
export const variationForYear = (v: ChartVariation, year: number): number =>
  v.minutes + (year - v.year) * v.annualChangeMinutes;
