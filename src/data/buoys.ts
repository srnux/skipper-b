/**
 * IALA (International Association of Marine Aids to Navigation and Lighthouse
 * Authorities) system A marks. Language neutral: names and descriptions are
 * in the dictionaries under buoyage.marks.<id>.
 * Facts are pinned in buoys.test.ts against handoff/docs/DOMAIN_RULES.md.
 */

export type BuoyColour = 'red' | 'green' | 'yellow' | 'black' | 'white' | 'blue';
export type Topmark =
  'can' | 'cone' | 'north' | 'south' | 'east' | 'west' | 'twoBalls' | 'ball' | 'x' | 'cross';

export const BUOY_IDS = [
  'lateralPort',
  'lateralStarboard',
  'cardinalNorth',
  'cardinalEast',
  'cardinalSouth',
  'cardinalWest',
  'isolatedDanger',
  'safeWater',
  'special',
  'emergencyWreck',
] as const;
export type BuoyId = (typeof BUOY_IDS)[number];

export interface Buoy {
  id: BuoyId;
  /** Body colours, top to bottom, or left to right when striped. */
  bands: BuoyColour[];
  /** Vertical stripes instead of horizontal bands. */
  stripes: boolean;
  topmark: Topmark;
  topmarkColour: BuoyColour;
  /** Colours of the light, two for an alternating light. */
  lightColours: BuoyColour[];
  /**
   * Light characters in Croatian notation. "rule" lists every character the
   * mark may show, "example" is one typical character among many allowed.
   */
  lights: { kind: 'rule' | 'example'; characters: string[] };
  /** Asked at Luka's exam in November 2026. */
  asked: boolean;
}

export const BUOYS: readonly Buoy[] = [
  {
    id: 'lateralPort',
    bands: ['red'],
    stripes: false,
    topmark: 'can',
    topmarkColour: 'red',
    lightColours: ['red'],
    lights: { kind: 'example', characters: ['C Bl 4s'] },
    asked: false,
  },
  {
    id: 'lateralStarboard',
    bands: ['green'],
    stripes: false,
    topmark: 'cone',
    topmarkColour: 'green',
    lightColours: ['green'],
    lights: { kind: 'example', characters: ['Z Bl 4s'] },
    asked: false,
  },
  {
    id: 'cardinalNorth',
    bands: ['black', 'yellow'],
    stripes: false,
    topmark: 'north',
    topmarkColour: 'black',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B K Bl', 'B VK Bl'] },
    asked: true,
  },
  {
    id: 'cardinalEast',
    bands: ['black', 'yellow', 'black'],
    stripes: false,
    topmark: 'east',
    topmarkColour: 'black',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B K Bl (3) 10s', 'B VK Bl (3) 5s'] },
    asked: true,
  },
  {
    id: 'cardinalSouth',
    bands: ['yellow', 'black'],
    stripes: false,
    topmark: 'south',
    topmarkColour: 'black',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B K Bl (6) + D Bl 15s', 'B VK Bl (6) + D Bl 10s'] },
    asked: true,
  },
  {
    id: 'cardinalWest',
    bands: ['yellow', 'black', 'yellow'],
    stripes: false,
    topmark: 'west',
    topmarkColour: 'black',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B K Bl (9) 15s', 'B VK Bl (9) 10s'] },
    asked: true,
  },
  {
    id: 'isolatedDanger',
    bands: ['black', 'red', 'black'],
    stripes: false,
    topmark: 'twoBalls',
    topmarkColour: 'black',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B Bl (2) 5s'] },
    asked: true,
  },
  {
    id: 'safeWater',
    bands: ['red', 'white'],
    stripes: true,
    topmark: 'ball',
    topmarkColour: 'red',
    lightColours: ['white'],
    lights: { kind: 'rule', characters: ['B Izo 4s', 'B Pk 6s', 'B D Bl 10s', 'B Mo (A) 8s'] },
    asked: false,
  },
  {
    id: 'special',
    bands: ['yellow'],
    stripes: false,
    topmark: 'x',
    topmarkColour: 'yellow',
    lightColours: ['yellow'],
    lights: { kind: 'example', characters: ['Ž Bl 4s'] },
    asked: false,
  },
  {
    id: 'emergencyWreck',
    bands: ['blue', 'yellow'],
    stripes: true,
    topmark: 'cross',
    topmarkColour: 'yellow',
    lightColours: ['blue', 'yellow'],
    lights: { kind: 'example', characters: ['Pm Bl Ž/P 3s'] },
    asked: false,
  },
];

export const buoyById = (id: BuoyId): Buoy => BUOYS.find((b) => b.id === id) as Buoy;
