/**
 * Chart workbench arithmetic without React (prototype brgRes, drRes and the
 * task checks, lines 1745 to 1795). Positions in minutes of arc.
 */
import type { ChartMeta } from '../data/charts';
import { courseAndDistance, latLonToPx, move, type LatLon } from './chartGeo';
import { norm360 } from './nav';

/** Smallest difference of two directions in degrees, 0 to 180. */
export const angleDiff = (a: number, b: number): number => Math.abs(((((a - b) % 360) + 540) % 360) - 180);

/** A number typed with a comma or a point, NaN when empty or invalid. */
export const parseNum = (s: string): number => (s.trim() === '' ? NaN : Number(s.trim().replace(',', '.')));

export type FixResult =
  | { ok: true; position: LatLon; distance1: number; distance2: number }
  | { ok: false; reason: 'parallel' | 'behind' };

/**
 * Position from true bearings b1 and b2 (from the boat to objects o1 and o2):
 * the boat lies on the reciprocal line through each object.
 */
export function crossBearings(o1: LatLon, o2: LatLon, b1: number, b2: number): FixResult {
  const m = Math.cos(((o1.lat + o2.lat) / 2) * (Math.PI / 10800));
  const dir = (b: number): [number, number] => {
    const r = ((b + 180) * Math.PI) / 180;
    return [Math.sin(r), Math.cos(r)];
  };
  const [ax, ay] = dir(b1);
  const [bx, by] = dir(b2);
  const dx = (o2.lon - o1.lon) * m;
  const dy = o2.lat - o1.lat;
  const det = ax * -by - -bx * ay;
  if (Math.abs(det) < 1e-6) return { ok: false, reason: 'parallel' };
  const t1 = (dx * -by - -bx * dy) / det;
  const t2 = (ax * dy - ay * dx) / det;
  if (t1 < 0 || t2 < 0) return { ok: false, reason: 'behind' };
  const position = { lat: o1.lat + t1 * ay, lon: o1.lon + (t1 * ax) / m };
  return { ok: true, position, distance1: t1, distance2: t2 };
}

/** Dead reckoning from a start: true course, speed in knots, time in minutes. */
export function deadReckoning(start: LatLon, course: number, knots: number, minutes: number) {
  const distance = (knots * minutes) / 60;
  return { distance, position: move(start, course, distance) };
}

/** True to magnetic to compass, east positive, normalised. */
export function chartToCompass(trueCourse: number, variationDeg: number, deviationDeg: number) {
  const mk = norm360(trueCourse - variationDeg);
  return { mk, kk: norm360(mk - deviationDeg) };
}

/** A random point inside the chart frame, away from the edges. */
export function randomChartPoint(c: ChartMeta, random: () => number = Math.random): { x: number; y: number } {
  const [x0, x1] = [c.xs[0]![0], c.xs[1]![0]];
  const [y1, y0] = [c.ys[0]![0], c.ys[1]![0]];
  const m = 0.06;
  return {
    x: x0 + (x1 - x0) * (m + random() * (1 - 2 * m)),
    y: y0 + (y1 - y0) * (m + random() * (1 - 2 * m)),
  };
}

/** Is a pixel inside the chart frame? */
export function inFrame(c: ChartMeta, p: { x: number; y: number }): boolean {
  return p.x >= c.xs[0]![0] && p.x <= c.xs[1]![0] && p.y >= c.ys[1]![0] && p.y <= c.ys[0]![0];
}

/** Course and distance check for the course task: 3 degrees, 5 percent or 0.2 miles. */
export function courseAnswerOk(
  answer: { course: number; distance: number },
  truth: { course: number; distance: number },
) {
  return (
    angleDiff(answer.course, truth.course) <= 3 &&
    Math.abs(answer.distance - truth.distance) <= Math.max(0.2, truth.distance * 0.05)
  );
}

export { courseAndDistance, latLonToPx };
