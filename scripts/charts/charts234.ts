/**
 * Practice charts 2, 3 and 4, ported from charts.py. Place names are
 * fictional and stay as printed in every language, generic labels come from
 * the dictionaries.
 */
import { CHARTS } from '../../src/data/charts';
import { fmt } from '../../src/i18n/format';
import { Chart, type Labels } from './chart';
import { blob, coast, exterior, maxBy, minBy, type Pt } from './geometry';
import { variationText } from './variation';

type LightText = (character: string) => string;
const deg = (r: number) => (r * 180) / Math.PI;
const mod360 = (v: number) => ((v % 360) + 360) % 360;

export function chart2(
  labels: Labels,
  lightText: LightText,
  soundingsSvg?: string[],
): Chart & { svg: string } {
  const c = new Chart(44 * 60 + 5, 44 * 60 + 12, 15 * 60, 15 * 60 + 15, labels, lightText);
  const ML = coast([
    [1000, -80],
    [985, 120],
    [950, 240],
    [905, 330],
    [890, 385],
    [960, 425],
    [1060, 445],
    [1090, 495],
    [1050, 545],
    [950, 565],
    [885, 610],
    [860, 720],
    [820, 840],
    [790, 1050],
    [1500, 1050],
    [1500, -80],
  ]);
  const I = blob(460, 300, 160, 72, 21, { rot: 0.15 });
  const R1 = blob(700, 250, 16, 11, 3, { n: 16, rough: 0.1 });
  c.land = [ML, I, R1];
  c.name(470, 318, 'SESTRICA', 28, 8);
  c.name(1230, 700, labels.mainland, 22, 5);
  const [wx, wy] = minBy(exterior(I), (p) => p[0]);
  c.light(wx, wy, 190, 'B Bl 5s 22m 11M', wx - 16, wy + 30, 'end', {
    name: 'Rt Pećina',
    x: wx - 16,
    y: wy - 14,
  });
  c.buoy(658, 252, 'W', 'B K Bl(9) 15s', 658, 196, 'middle');
  c.t(722, 240, 'Hrid Pupak', 13, 'start', true);
  c.breakwater([
    [1000, 435],
    [1000, 478],
  ]);
  c.breakwater([
    [1012, 552],
    [1012, 516],
  ]);
  c.portLight(1000, 478, 'r', 200, 'C Bl 3s 6m 3M', 992, 470, 'end');
  c.portLight(1012, 516, 'g', 160, 'Z Bl 3s 6m 3M', 1022, 530);
  c.t(1052, 488, 'Luka Zaton', 15, 'start', true);
  c.village(1150, 585, 'Zaton');
  c.leading([1140, 497], [1185, 497], 560, fmt(labels.leadingLine, { deg: '090°' }));
  for (const [x, yp, ys] of [
    [840, 458, 528],
    [720, 450, 540],
  ] as const) {
    c.buoy(x, yp, 'port', x === 840 ? 'C Bl 4s' : undefined);
    c.buoy(x, ys, 'stbd', x === 840 ? 'Z Bl 4s' : undefined, undefined, ys + 22);
  }
  c.shoal(640, 720, 4, 'Plič Kosa', 668, 700);
  c.buoy(640, 790, 'S', 'B K Bl(6)+D Bl 15s', 660, 800);
  c.wavy(580, 350, 905, 305, labels.submarineCable);
  c.noAnchor(660, 330);
  c.noAnchor(820, 310);
  c.anchorage(820, 660);
  c.t(840, 666, labels.anchorage, 14, 'start', true);
  c.peak(1230, 250, '312');
  const b = labels.seabed;
  for (const [x, y, t] of [
    [300, 520, b.sand],
    [560, 600, b.mud],
    [760, 380, b.sandMud],
    [180, 160, b.rock],
    [450, 840, b.mud],
  ] as const)
    c.letter(x, y, t);
  const svg = c.render({
    title: labels.titles.chart2,
    subtitle: labels.subtitles.chart2,
    ...variationText(CHARTS.chart2.variation),
    rose: [240, 700, 95],
    seed: 9,
    soundingsSvg,
  });
  return Object.assign(c, { svg });
}

export function chart3(
  labels: Labels,
  lightText: LightText,
  soundingsSvg?: string[],
): Chart & { svg: string } {
  const c = new Chart(43 * 60 + 40, 43 * 60 + 47, 17 * 60, 17 * 60 + 15, labels, lightText);
  const A = blob(330, 500, 240, 125, 31, { rot: 0.18 });
  const B = blob(1010, 430, 230, 115, 44, { rot: -0.12 });
  c.land = [A, B];
  c.name(320, 520, 'VELI OTOK', 26, 7);
  c.name(1030, 455, 'DUGAČ', 24, 7);
  const [bx, by] = minBy(exterior(B), (p) => p[0]);
  const [ax, ay] = maxBy(exterior(A), (p) => p[0]);
  c.t((ax + bx) / 2, (ay + by) / 2 - 120, 'Prolaz Vratnik', 17, 'middle', true);
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2 + 10;
  c.rock(mx, my + 150);
  c.buoy(mx, my + 150, 'iso', 'B Bl(2) 5s', mx + 14, my + 140);
  c.t(mx + 14, my + 168, 'Hrid Školjić', 13, 'start', true);
  const brg = mod360(deg(Math.atan2(bx - mx, -(by - (by - 300)))));
  c.sector(
    bx,
    by,
    [
      [brg - 32, brg - 5, 'R'],
      [brg - 5, brg + 5, 'W'],
      [brg + 5, brg + 32, 'R'],
    ],
    330,
  );
  c.light(bx, by, 150, 'BC Bl 4s 18m 8/5M', bx + 18, by + 4, 'start', {
    name: 'Rt Vrata',
    x: bx + 18,
    y: by - 16,
  });
  c.buoy(mx, 150, 'safe', 'B Izo 4s', mx + 14, 140);
  c.area(
    [
      [150, 700],
      [330, 700],
      [330, 790],
      [150, 790],
    ],
    labels.fishFarm,
    240,
    744,
    '#9a7b00',
  );
  c.buoy(150, 700, 'spec');
  c.buoy(330, 790, 'spec', 'Ž Bl 4s', 342, 780);
  c.wreck(1120, 720, labels.newWreck);
  c.buoy(1120, 680, 'new', 'Pm Bl Ž/P 3s', 1134, 670);
  const uy = minBy(exterior(B), (p) => p[1]);
  c.anchorage(uy[0] + 40, uy[1] - 40);
  c.t(uy[0] + 58, uy[1] - 34, 'Uvala Lučica', 14, 'start', true);
  c.village(uy[0] - 60, uy[1] + 30, 'Lučica', 'end');
  c.peak(290, 495, '188');
  c.peak(1040, 420, '143');
  c.shoal(520, 260, 6, 'Plič Bok', 548, 250);
  c.buoy(520, 214, 'N', 'B K Bl', 536, 200);
  const b = labels.seabed;
  for (const [x, y, t] of [
    [700, 260, b.sand],
    [560, 780, b.mud],
    [820, 640, b.sandMud],
    [200, 250, b.rock],
    [1200, 250, b.mud],
  ] as const)
    c.letter(x, y, t);
  const svg = c.render({
    title: labels.titles.chart3,
    subtitle: labels.subtitles.chart3,
    ...variationText(CHARTS.chart3.variation),
    rose: [700, 760, 80],
    seed: 12,
    soundingsSvg,
    contours: [
      [A, [320, 500], [0.6, 0.3]],
      [B, [1030, 430], [0.55]],
    ],
  });
  return Object.assign(c, { svg });
}

export function chart4(
  labels: Labels,
  lightText: LightText,
  soundingsSvg?: string[],
): Chart & { svg: string } {
  const c = new Chart(42 * 60 + 40, 42 * 60 + 47, 18 * 60, 18 * 60 + 15, labels, lightText);
  const ML = coast([
    [-100, -80],
    [-100, 230],
    [120, 250],
    [260, 300],
    [380, 330],
    [460, 330],
    [530, 380],
    [575, 460],
    [610, 540],
    [650, 585],
    [700, 570],
    [735, 500],
    [770, 420],
    [840, 370],
    [930, 345],
    [1020, 330],
    [1120, 285],
    [1250, 255],
    [1500, 245],
    [1500, -80],
  ]);
  const I = blob(330, 640, 55, 30, 5, { n: 20, rough: 0.12 });
  c.land = [ML, I];
  c.name(700, 200, labels.mainland, 24, 6);
  c.name(330, 692, 'OTOČIĆ MALI', 15, 3);
  const tip: Pt = maxBy(exterior(ML), (p) => (400 < p[0] && p[0] < 900 ? p[1] : -1));
  c.light(tip[0], tip[1], 95, 'B Bl(3) 15s 45m 20M', tip[0] + 18, tip[1] + 30, 'start', {
    name: 'Rt Oštri',
    x: tip[0] + 18,
    y: tip[1] + 48,
  });
  c.t(tip[0] + 18, tip[1] + 66, labels.fogSignal, 13);
  c.rock(930, 520);
  c.t(830, 510, 'Greben Sika', 13, 'start', true);
  c.shoal(905, 545, 2);
  c.buoy(990, 530, 'E', 'B K Bl(3) 10s', 1004, 518);
  c.buoy(640, 860, 'safe', 'B Izo 6s', 654, 850);
  c.area(
    [
      [120, 780],
      [420, 780],
      [420, 880],
      [120, 880],
    ],
    labels.restricted,
    270,
    826,
  );
  c.breakwater([
    [300, 318],
    [318, 360],
  ]);
  c.portLight(318, 360, 'r', 120, 'C Bl 3s 5m 3M', 250, 384, 'start');
  c.t(205, 300, 'Luka Sutivan', 15, 'start', true);
  c.village(210, 240, 'Sutivan');
  c.wavy(1170, 280, 1240, 880, labels.submarineCable);
  c.noAnchor(1195, 500);
  c.noAnchor(1222, 720);
  c.anchorage(400, 420);
  c.t(418, 428, 'Uvala Zala', 14, 'start', true);
  c.peak(620, 250, '406');
  c.peak(1000, 180, '522');
  c.buoy(270, 600, 'stbd', 'Z Bl 3s', 196, 596);
  const b = labels.seabed;
  for (const [x, y, t] of [
    [500, 560, b.sand],
    [820, 700, b.mud],
    [200, 480, b.rock],
    [1240, 420, b.sandMud],
    [560, 760, b.gravel],
  ] as const)
    c.letter(x, y, t);
  const svg = c.render({
    title: labels.titles.chart4,
    subtitle: labels.subtitles.chart4,
    ...variationText(CHARTS.chart4.variation),
    rose: [985, 720, 80],
    seed: 21,
    soundingsSvg,
    contours: [[ML, [700, 120], []]],
  });
  return Object.assign(c, { svg });
}
