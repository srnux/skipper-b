/**
 * Geometry for the chart generator, ported from vk.py and gen.py.
 * Shapes are lists of points in chart pixels. Buffering (isobaths) uses
 * clipper-lib where the Python code used shapely.
 */
import ClipperLib from 'clipper-lib';
import { PyRandom } from './rng';

export type Pt = [number, number];
export type Ring = Pt[];

/** Catmull-Rom spline through the points, `samples` points per segment (vk.py catmull). */
export function catmull(pts: Ring, closed = true, samples = 6): Ring {
  const out: Ring = [];
  const n = pts.length;
  const at = (i: number) => pts[((i % n) + n) % n] as Pt;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = closed || i > 0 ? at(i - 1) : (pts[0] as Pt);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = closed || i + 2 < n ? at(i + 2) : (pts[n - 1] as Pt);
    for (let k = 0; k < samples; k++) {
      const t = k / samples;
      const t2 = t * t;
      const t3 = t2 * t;
      const c = (j: 0 | 1) =>
        0.5 *
        (2 * p1[j] +
          (-p0[j] + p2[j]) * t +
          (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
          (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
      out.push([c(0), c(1)]);
    }
  }
  if (!closed) out.push(pts[n - 1] as Pt);
  return out;
}

/**
 * A random island outline (vk.py blob with six harmonics, gen.py blob with
 * seven). Returns the raw points, smooth them with catmull() for vk charts.
 */
export function blobPoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  { n = 36, rough = 0.2, rot = 0, harmonics = 6 } = {},
): Ring {
  const r = new PyRandom(seed);
  const a = Array.from({ length: harmonics }, () => r.uniform(-1, 1));
  const ph = Array.from({ length: harmonics }, () => r.uniform(0, 6.3));
  const pts: Ring = [];
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n;
    let f = 1;
    for (let k = 0; k < harmonics; k++)
      f += ((rough * (a[k] as number)) / (k + 1)) * Math.sin((k + 2) * t + (ph[k] as number));
    const x = rx * f * Math.cos(t);
    const y = ry * f * Math.sin(t);
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}

/** vk.py blob(): smoothed island polygon. */
export const blob = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  o: { n?: number; rough?: number; rot?: number } = {},
) => catmull(blobPoints(cx, cy, rx, ry, seed, o));

/** vk.py coast(): a smoothed coastline polygon. */
export const coast = (pts: Ring) => catmull(pts, true, 5);

/** Shapely's exterior.coords repeats the first point at the end. */
export const exterior = (ring: Ring): Ring => [...ring, ring[0] as Pt];

/** First point with the smallest key, as Python's min(..., key=...). */
export function minBy(ring: Ring, key: (p: Pt) => number): Pt {
  let best = ring[0] as Pt;
  let bestK = key(best);
  for (const p of ring) {
    const k = key(p);
    if (k < bestK) {
      best = p;
      bestK = k;
    }
  }
  return best;
}
export const maxBy = (ring: Ring, key: (p: Pt) => number) => minBy(ring, (p) => -key(p));

export function insidePolygon([x, y]: Pt, poly: Ring): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, y1] = poly[j] as Pt;
    const [x2, y2] = poly[i] as Pt;
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c;
  }
  return c;
}

function segmentDistance([px, py]: Pt, [ax, ay]: Pt, [bx, by]: Pt): number {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** Distance to the outline of a polygon (shapely distance for a point outside). */
export function outlineDistance(p: Pt, poly: Ring): number {
  let d = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    d = Math.min(d, segmentDistance(p, poly[j] as Pt, poly[i] as Pt));
  return d;
}

/** Land as a set of polygons: contains and distance, like a shapely union. */
export class Land {
  constructor(readonly polys: Ring[]) {}
  contains(p: Pt): boolean {
    return this.polys.some((poly) => insidePolygon(p, poly));
  }
  distance(p: Pt): number {
    return this.contains(p) ? 0 : Math.min(...this.polys.map((poly) => outlineDistance(p, poly)));
  }
}

const SCALE = 100;
const toPath = (ring: Ring) => ring.map(([x, y]) => ({ X: Math.round(x * SCALE), Y: Math.round(y * SCALE) }));
const fromPaths = (paths: { X: number; Y: number }[][]): Ring[] =>
  paths.map((p) => p.map((q): Pt => [q.X / SCALE, q.Y / SCALE]));

/**
 * The land grown by `d` pixels with round joins (shapely buffer), clipped to
 * a rectangle. Returns rings, outer and holes, for an even-odd fill.
 */
export function buffer(polys: Ring[], d: number, clip: [number, number, number, number]): Ring[] {
  // Union first, so every outline comes out with the orientation of an outer
  // polygon (a coastline drawn clockwise would otherwise be offset as a hole).
  const u = new ClipperLib.Clipper();
  u.AddPaths(polys.map(toPath), ClipperLib.PolyType.ptSubject, true);
  const merged: { X: number; Y: number }[][] = [];
  u.Execute(
    ClipperLib.ClipType.ctUnion,
    merged,
    ClipperLib.PolyFillType.pftNonZero,
    ClipperLib.PolyFillType.pftNonZero,
  );
  const co = new ClipperLib.ClipperOffset(2, 0.25 * SCALE);
  co.AddPaths(merged, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  const grown: { X: number; Y: number }[][] = [];
  co.Execute(grown, d * SCALE);
  const [x0, y0, x1, y1] = clip;
  const rect = toPath([
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ]);
  const c = new ClipperLib.Clipper();
  c.AddPaths(grown, ClipperLib.PolyType.ptSubject, true);
  c.AddPath(rect, ClipperLib.PolyType.ptClip, true);
  const out: { X: number; Y: number }[][] = [];
  c.Execute(
    ClipperLib.ClipType.ctIntersection,
    out,
    ClipperLib.PolyFillType.pftNonZero,
    ClipperLib.PolyFillType.pftNonZero,
  );
  return fromPaths(out);
}

/** SVG path data for rings, one decimal like the Python output. */
export const ringsPath = (rings: Ring[]): string =>
  rings.map((r) => `M${r.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')} Z`).join(' ');

/**
 * Python's f"{v:.1f}" and f"{v:.0f}". toFixed rounds an exact tie up, Python
 * to even, so a tie on the exact binary value is rounded to even here.
 */
export const f1 = (v: number) => fixed(v, 1);
export const f0 = (v: number) => fixed(v, 0);
export function fixed(v: number, digits: number): string {
  const exact = Math.abs(v).toFixed(60);
  const cut = exact.indexOf('.') + 1 + digits;
  const rest = exact.slice(cut);
  if (/^50*$/.test(rest)) {
    // Exact tie: keep the even last digit.
    const kept = exact.slice(0, digits ? cut : cut - 1);
    const lastDigit = Number(kept.replace('.', '').slice(-1));
    const down = lastDigit % 2 === 0;
    const r = down ? Number(kept) : Number(kept) + 10 ** -digits;
    return (v < 0 ? '-' : '') + r.toFixed(digits);
  }
  return v.toFixed(digits);
}
