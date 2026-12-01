import type { ChartVariation } from '../lib/nav';

/**
 * The four practice charts: georeference, variation and every object with a
 * light character. Values from the prototype's CH object and the chart
 * generator's meta.json / meta1.json (handoff/reference/chart-generator).
 * The chart files in public/charts/hr/ are the prototype's Croatian charts
 * until step 5 regenerates them per language from scripts/charts/.
 */
export const CHART_IDS = ['chart1', 'chart2', 'chart3', 'chart4'] as const;
export type ChartId = (typeof CHART_IDS)[number];

/** What a charted light belongs to. Names live in the dictionaries. */
export type ChartObjectKind =
  | 'named'
  | 'breakwaterPort'
  | 'breakwaterStarboard'
  | 'harbourLightPort'
  | 'harbourLightStarboard'
  | 'lateralPort'
  | 'lateralStarboard'
  | 'cardinalN'
  | 'cardinalE'
  | 'cardinalS'
  | 'cardinalW'
  | 'isolatedDanger'
  | 'safeWater'
  | 'special'
  | 'newDanger';

export interface ChartLight {
  kind: ChartObjectKind;
  /** Place name printed on the chart (fictional), for "named" and breakwaters. */
  place?: string;
  /** Position in chart pixels. */
  x: number;
  y: number;
  /** Croatian chart notation, parsed by lib/lightChar.ts. */
  character: string;
}

export interface ChartMeta {
  id: ChartId;
  /** Chart number printed in the title block. */
  number: 1 | 2 | 3 | 4;
  width: number;
  height: number;
  /** Pairs of [pixel x, longitude in minutes of arc]. */
  xs: [number, number][];
  /** Pairs of [pixel y, latitude in minutes of arc]. */
  ys: [number, number][];
  variation: ChartVariation;
  /** Self check tolerance in minutes of arc, for the workbench (step 5). */
  tolerance: number;
  lights: ChartLight[];
}

export const CHARTS: Record<ChartId, ChartMeta> = {
  chart1: {
    id: 'chart1',
    number: 1,
    width: 1400,
    height: 1130,
    xs: [
      [90, 970],
      [1310, 985],
    ],
    ys: [
      [891, 2602],
      [108, 2609],
    ],
    variation: { minutes: 140, year: 2016, annualChangeMinutes: 6 },
    tolerance: 0.15,
    lights: [
      { kind: 'named', place: 'Rt Kosa', x: 269, y: 624, character: 'B Bl(2) 10s 21m 10M' },
      { kind: 'named', place: 'Rt Vir', x: 1119, y: 695, character: 'B Bl 5s 15m 8M' },
      { kind: 'named', place: 'Hrid Galeb', x: 800, y: 355, character: 'B Bl(2) 5s 9m 5M' },
      { kind: 'breakwaterPort', place: 'Luka Brižna', x: 663, y: 389, character: 'C Bl 3s 7m 3M' },
      { kind: 'breakwaterStarboard', place: 'Luka Brižna', x: 677, y: 389, character: 'Z Bl 3s 7m 3M' },
    ],
  },
  chart2: {
    id: 'chart2',
    number: 2,
    width: 1400,
    height: 1141,
    xs: [
      [90, 900],
      [1310, 915],
    ],
    ys: [
      [901.36, 2645],
      [108, 2652],
    ],
    variation: { minutes: 110, year: 2014, annualChangeMinutes: 6 },
    tolerance: 0.15,
    lights: [
      { kind: 'named', place: 'Rt Pećina', x: 281, y: 285, character: 'B Bl 5s 22m 11M' },
      { kind: 'cardinalW', x: 658, y: 252, character: 'B K Bl(9) 15s' },
      { kind: 'harbourLightPort', x: 1000, y: 478, character: 'C Bl 3s 6m 3M' },
      { kind: 'harbourLightStarboard', x: 1012, y: 516, character: 'Z Bl 3s 6m 3M' },
      { kind: 'lateralPort', x: 840, y: 458, character: 'C Bl 4s' },
      { kind: 'lateralStarboard', x: 840, y: 528, character: 'Z Bl 4s' },
      { kind: 'cardinalS', x: 640, y: 790, character: 'B K Bl(6)+D Bl 15s' },
    ],
  },
  chart3: {
    id: 'chart3',
    number: 3,
    width: 1400,
    height: 1136,
    xs: [
      [90, 1020],
      [1310, 1035],
    ],
    ys: [
      [895.82, 2620],
      [108, 2627],
    ],
    variation: { minutes: 120, year: 2010, annualChangeMinutes: 6 },
    tolerance: 0.15,
    lights: [
      { kind: 'isolatedDanger', x: 659, y: 652, character: 'B Bl(2) 5s' },
      { kind: 'named', place: 'Rt Vrata', x: 777, y: 479, character: 'BC Bl 4s 18m 8/5M' },
      { kind: 'safeWater', x: 659, y: 150, character: 'B Izo 4s' },
      { kind: 'special', x: 330, y: 790, character: 'Ž Bl 4s' },
      { kind: 'newDanger', x: 1120, y: 680, character: 'Pm Bl Ž/P 3s' },
      { kind: 'cardinalN', x: 520, y: 214, character: 'B K Bl' },
    ],
  },
  chart4: {
    id: 'chart4',
    number: 4,
    width: 1400,
    height: 1123,
    xs: [
      [90, 1080],
      [1310, 1095],
    ],
    ys: [
      [883.01, 2560],
      [108, 2567],
    ],
    variation: { minutes: 150, year: 2012, annualChangeMinutes: 5 },
    tolerance: 0.15,
    lights: [
      { kind: 'named', place: 'Rt Oštri', x: 660, y: 587, character: 'B Bl(3) 15s 45m 20M' },
      { kind: 'cardinalE', x: 990, y: 530, character: 'B K Bl(3) 10s' },
      { kind: 'safeWater', x: 640, y: 860, character: 'B Izo 6s' },
      { kind: 'harbourLightPort', x: 318, y: 360, character: 'C Bl 3s 5m 3M' },
      { kind: 'lateralStarboard', x: 270, y: 600, character: 'Z Bl 3s' },
    ],
  },
};

/** Interim path of a chart file, Croatian labels until step 5. */
export const chartFile = (id: ChartId): string => `/charts/hr/chart-${CHARTS[id].number}.svg`;

/**
 * The twelve light rhythms of the character table, each with an example in
 * Croatian notation. Descriptions live in the dictionaries.
 */
export const RHYTHM_EXAMPLES = [
  { id: 'fixed', character: 'C' },
  { id: 'flash', character: 'B Bl 4s' },
  { id: 'occulting', character: 'C Pk 4s' },
  { id: 'isophase', character: 'B Izo 4s' },
  { id: 'groupFlash', character: 'B Bl(3) 10s' },
  { id: 'quick', character: 'B K Bl' },
  { id: 'veryQuick', character: 'B VK Bl' },
  { id: 'interruptedQuick', character: 'B K Bl Pk 15s' },
  { id: 'groupOcculting', character: 'B Pk(2) 8s' },
  { id: 'alternating', character: 'Pm B C 6s' },
  { id: 'morse', character: 'B Mo(K) 8s' },
  { id: 'longFlash', character: 'B D Bl 10s' },
] as const;
export type RhythmExampleId = (typeof RHYTHM_EXAMPLES)[number]['id'];

/** A crop of a practice chart: x1, y1, x2, y2 in chart pixels. */
export interface ChartCrop {
  chart: ChartId;
  box: [number, number, number, number];
}

/** Crops that illustrate chart reading (prototype ".crop" elements, topic 11). */
export const CROPS = {
  titleBlock: { chart: 'chart1', box: [90, 955, 455, 1122] },
  compassRose: { chart: 'chart1', box: [140, 120, 385, 380] },
  soundings: { chart: 'chart1', box: [540, 255, 905, 460] },
  shoal: { chart: 'chart1', box: [610, 680, 800, 825] },
  lighthouse: { chart: 'chart4', box: [555, 530, 820, 690] },
} as const satisfies Record<string, ChartCrop>;

/** The "other symbols" grid, one crop per symbol. */
export const SYMBOL_CROPS = {
  cable: { chart: 'chart2', box: [560, 262, 940, 372] },
  harbourEntry: { chart: 'chart2', box: [610, 380, 1220, 560] },
  sectorLight: { chart: 'chart3', box: [540, 120, 900, 520] },
  fishFarm: { chart: 'chart3', box: [105, 630, 405, 825] },
  newDanger: { chart: 'chart3', box: [1045, 625, 1305, 735] },
  restricted: { chart: 'chart4', box: [100, 745, 455, 885] },
} as const satisfies Record<string, ChartCrop>;
export type SymbolCropId = keyof typeof SYMBOL_CROPS;
