/**
 * Chart pixels to latitude and longitude and back, piecewise linear between
 * grid lines (Mercator is close enough to linear over seven minutes of
 * latitude, SPEC.md). Latitude and longitude are in minutes of arc.
 * Ported from the prototype's pw / px2ll / ll2px / cd / move.
 */
import type { ChartMeta } from '../data/charts';
import { norm360 } from './nav';

export interface LatLon {
  lat: number;
  lon: number;
}

/** Interpolate in a list of [a, b] pairs: from column `from` to column `to`. */
function piecewise(pairs: [number, number][], v: number, from: 0 | 1, to: 0 | 1): number {
  const p = [...pairs].sort((a, b) => a[from] - b[from]);
  if (p.length < 2) throw new Error('piecewise: need two reference pairs');
  let i = 0;
  while (i < p.length - 2 && v > (p[i + 1] as [number, number])[from]) i++;
  const a = p[i] as [number, number];
  const b = p[i + 1] as [number, number];
  return a[to] + ((v - a[from]) * (b[to] - a[to])) / (b[from] - a[from]);
}

export const pxToLatLon = (c: ChartMeta, x: number, y: number): LatLon => ({
  lat: piecewise(c.ys, y, 0, 1),
  lon: piecewise(c.xs, x, 0, 1),
});

export const latLonToPx = (c: ChartMeta, p: LatLon): { x: number; y: number } => ({
  x: piecewise(c.xs, p.lon, 1, 0),
  y: piecewise(c.ys, p.lat, 1, 0),
});

const toRad = (deg: number) => (deg * Math.PI) / 180;
/** Middle latitude in radians, from minutes of arc. */
const midLat = (a: number, b: number) => toRad((a + b) / 2 / 60);

/**
 * True course in degrees and distance in nautical miles from a to b
 * (plane sailing with the middle latitude, one minute of latitude is one mile).
 */
export function courseAndDistance(a: LatLon, b: LatLon): { course: number; distance: number } {
  const dn = b.lat - a.lat;
  const de = (b.lon - a.lon) * Math.cos(midLat(a.lat, b.lat));
  return { course: norm360((Math.atan2(de, dn) * 180) / Math.PI), distance: Math.hypot(dn, de) };
}

/** Dead reckoning: the position after `distance` miles on true `course` from a. */
export function move(a: LatLon, course: number, distance: number): LatLon {
  const r = toRad(course);
  const lat = a.lat + distance * Math.cos(r);
  return { lat, lon: a.lon + (distance * Math.sin(r)) / Math.cos(midLat(a.lat, lat)) };
}
