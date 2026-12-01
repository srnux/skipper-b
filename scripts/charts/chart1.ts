/**
 * Practice chart 1, ported from gen.py (written before the vk.py library).
 * Same island outlines, light positions and soundings as the prototype. The
 * isobaths now use the library's buffering, like charts 2 to 4, instead of
 * gen.py's radial scaling.
 */
import { CHARTS } from '../../src/data/charts';
import { Chart, esc, MG, COAST, soundingText, type Labels } from './chart';
import { blobPoints, catmull, insidePolygon, maxBy, minBy, type Pt, type Ring } from './geometry';
import { PyRandom } from './rng';
import { variationText } from './variation';

type LightText = (character: string) => string;

const LAT0 = 43 * 60 + 22;
const LAT1 = 43 * 60 + 29;
const LON0 = 16 * 60 + 10;
const LON1 = 16 * 60 + 25;
const X0 = 90;
const X1 = 1310;
const KX = (X1 - X0) / (LON1 - LON0);
/** gen.py used 43.42 degrees for the middle latitude. */
const KY = KX / Math.cos((43.42 * Math.PI) / 180);
const Y0 = Math.trunc((910 + 90) / 2 - ((LAT1 - LAT0) * KY) / 2);
const Y1 = Math.trunc(Y0 + (LAT1 - LAT0) * KY);

export function chart1(labels: Labels, lightText: LightText): Chart & { svg: string } {
  const c = new Chart(LAT0, LAT1, LON0, LON1, labels, lightText, { ky: KY, top: Y0 - 18, Y1, H: 1130 });
  const opts = { n: 90, rough: 0.18, harmonics: 7 };
  const I1 = blobPoints(520, 560, 250, 120, 3, { ...opts, rot: -0.35 });
  const I2 = blobPoints(1010, 690, 120, 70, 11, { ...opts, rot: 0.4 });
  const I3 = blobPoints(800, 355, 24, 15, 5, { ...opts, n: 40, rough: 0.1 });
  const ML: Ring = [
    [X1, Y0],
    [X1, 260],
    [1240, 250],
    [1190, 215],
    [1150, 230],
    [1080, 190],
    [1010, 175],
    [960, 140],
    [900, 130],
    [860, Y0],
  ];
  // gen.py drew the islands as closed Catmull-Rom curves through the points.
  c.land = [catmull(I1, true, 4), catmull(I2, true, 4), catmull(I3, true, 4), ML];

  const soundingsSvg = soundings([I1, I2, I3], ML);

  // Names
  c.top.push(
    `<text x="470" y="600" class="cn" font-size="34" letter-spacing="9" fill="${COAST}">LASTOVAC</text>`,
    `<text x="975" y="705" class="cn" font-size="22" letter-spacing="5" fill="${COAST}">MRKAN</text>`,
    `<text x="1170" y="150" class="cn" font-size="20" letter-spacing="4" fill="${COAST}">${esc(labels.mainland)}</text>`,
    `<text x="735" y="690" class="cn" font-size="26" letter-spacing="16" fill="#5b7686" transform="rotate(-28 735 690)">${esc(labels.channel)}</text>`,
  );
  // Lights
  const [wx, wy] = minBy(I1, (p) => p[0]);
  c.light(wx, wy, 200, 'B Bl(2) 10s 21m 10M', wx + 12, wy + 26, 'start', {
    name: 'Rt Kosa',
    x: wx + 12,
    y: wy - 12,
  });
  const [ex, ey] = maxBy(I2, (p) => p[0]);
  c.light(ex, ey, -20, 'B Bl 5s 15m 8M', ex - 10, ey + 28, 'end', { name: 'Rt Vir', x: ex - 10, y: ey - 14 });
  c.light(800, 355, -60, 'B Bl(2) 5s 9m 5M', 834, 372, 'start', { name: 'Hrid Galeb', x: 834, y: 346 });
  // Harbour on the north coast of Lastovac
  const [nx, ny] = minBy(I1, (p) => p[1]);
  c.t(nx - 30, ny - 72, 'Luka Brižna', 16, 'end', true);
  c.breakwater(
    [
      [nx - 40, ny + 4],
      [nx - 40, ny - 22],
      [nx - 6, ny - 22],
    ],
    5,
  );
  c.breakwater(
    [
      [nx + 40, ny + 6],
      [nx + 40, ny - 22],
      [nx + 8, ny - 22],
    ],
    5,
  );
  c.portLight(nx - 6, ny - 22, 'r', 200, 'C Bl 3s 7m 3M', nx - 26, ny - 50, 'end', 'Luka Brižna');
  c.portLight(nx + 8, ny - 22, 'g', -20, 'Z Bl 3s 7m 3M', nx + 26, ny - 32, 'start', 'Luka Brižna');
  // Anchorage south of Lastovac
  const [sx, sy] = maxBy(I1, (p) => p[1]);
  c.anchorage(sx - 60, sy + 50);
  c.t(sx - 40, sy + 56, 'Uvala Tiha', 15, 'start', true);
  // Shoal with a north cardinal, wreck
  c.shoal(690, 760, 3, 'Plič Ježić', 716, 790);
  c.buoy(690, 718, 'N', 'B K Bl', 700, 694);
  c.wreck(560, 800);
  // Submarine cable to the mainland with no anchoring
  c.wavy(1010, 600, 1100, 262);
  c.dashline(
    [
      [975, 600],
      [1062, 268],
    ],
    MG,
    '7 5',
    1,
    false,
  );
  c.dashline(
    [
      [1048, 606],
      [1138, 272],
    ],
    MG,
    '7 5',
    1,
    false,
  );
  c.noAnchor(1030, 540);
  c.noAnchor(1078, 360);
  c.top.push(
    `<text x="1075" y="430" class="nm" font-size="13" font-style="italic" fill="${MG}" transform="rotate(-76 1075 430)">${esc(labels.submarineCable)}</text>`,
  );
  c.peak(497, 553, '217');
  const b = labels.seabed;
  for (const [x, y, t] of [
    [360, 430, b.sand],
    [700, 640, b.mud],
    [1120, 560, b.sandMud],
    [250, 760, b.rock],
    [930, 470, b.gravel],
    [1200, 820, b.mud],
  ] as const)
    c.letters.push([x, y, t]);

  const svg = c.render({
    title: labels.titles.chart1,
    subtitle: labels.subtitles.chart1,
    ...variationText(CHARTS.chart1.variation),
    rose: [262, 262, 95],
    soundingsSvg,
    titleWidth: 330,
    halfMile: true,
    roseStyle: [1.6, 30, 6],
    contours: [
      [c.land[0] as Ring, [500, 555], [0.72, 0.45, 0.2]],
      [c.land[1] as Ring, [1010, 690], [0.5]],
    ],
  });
  return Object.assign(c, { svg });

  /** gen.py soundings: distance to the island points, its own exclusion boxes, seed 4. */
  function soundings(islands: Ring[], mainland: Ring): string[] {
    const dist = (p: Pt, poly: Ring) => Math.min(...poly.map(([x, y]) => Math.hypot(p[0] - x, p[1] - y)));
    const landD = (p: Pt) =>
      islands.some((poly) => insidePolygon(p, poly)) || insidePolygon(p, mainland)
        ? -1
        : Math.min(...islands.map((poly) => dist(p, poly)), dist(p, mainland));
    const [I1w, I2e] = [minBy(islands[0] as Ring, (p) => p[0]), maxBy(islands[1] as Ring, (p) => p[0])];
    const [I1n, I1s] = [minBy(islands[0] as Ring, (p) => p[1]), maxBy(islands[0] as Ring, (p) => p[1])];
    const EXC: [number, number, number, number][] = [
      [I1w[0] - 20, I1w[1] - 40, I1w[0] + 170, I1w[1] + 40],
      [I2e[0] - 150, I2e[1] - 40, I2e[0] + 20, I2e[1] + 40],
      [780, 330, 980, 385],
      [I1n[0] - 130, I1n[1] - 80, I1n[0] + 130, I1n[1] + 10],
      [I1s[0] - 80, I1s[1] + 30, I1s[0] + 60, I1s[1] + 70],
      [640, 690, 780, 800],
      [540, 785, 650, 815],
      [960, 250, 1160, 620],
      [1040, 590, 1260, 820],
      [140, 140, 385, 385],
      [690, 560, 900, 720],
      [420, 560, 690, 620],
      [860, 640, 1010, 720],
    ];
    const bp: [number, number][] = [
      [0, 1],
      [16, 5],
      [34, 10],
      [62, 20],
      [150, 50],
      [400, 80],
    ];
    const r = new PyRandom(4);
    const snd: [number, number, number][] = [];
    let tries = 0;
    while (snd.length < 120 && tries < 6000) {
      tries++;
      const x = r.uniform(X0 + 20, X1 - 20);
      const y = r.uniform(Y0 + 20, Y1 - 20);
      const d = landD([x, y]);
      if (d < 10) continue;
      if (snd.some(([a, bb]) => Math.hypot(x - a, y - bb) < 48)) continue;
      if (EXC.some(([bx0, by0, bx1, by1]) => bx0 < x && x < bx1 && by0 < y && y < by1)) continue;
      let dep: number | undefined;
      for (let k = 0; k < bp.length - 1; k++) {
        if (d <= (bp[k + 1] as [number, number])[0]) {
          const [a0, v0] = bp[k] as [number, number];
          const [a1, v1] = bp[k + 1] as [number, number];
          dep = v0 + ((d - a0) / (a1 - a0)) * (v1 - v0) + r.uniform(-0.8, 0.8) * (v1 - v0) * 0.3;
          break;
        }
      }
      if (dep === undefined) dep = 78 + r.uniform(-3, 4);
      if (x > 1150 && y < 300) dep = Math.min(dep, 30);
      snd.push([x, y, dep]);
    }
    const out: string[] = [];
    for (const [x, y, dep] of snd) {
      if (640 < x && x < 760 && 700 < y && y < 800) continue;
      out.push(soundingText(x, y, dep, r));
    }
    return out;
  }
}
