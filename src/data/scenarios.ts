/**
 * Collision avoidance scenarios for the scenario player. Language neutral:
 * geometry in a 720 by 420 viewBox, the passing order and track flags.
 * Text (title, question, hint, reasons, answer, track labels) lives in the
 * dictionaries under collisions.examples.scenarios.<id>.
 * Ported from SC, ORD and WHY in the prototype (lines 1805 to 1891), with
 * each track assigned to its boat explicitly instead of by nearest start.
 */

export type VesselKind = 'power' | 'sailing' | 'fishing' | 'notUnderCommand' | 'large';

export interface ScenarioBoat {
  label: 'A' | 'B' | 'C';
  kind: VesselKind;
  x: number;
  y: number;
  /** Heading in degrees, 0 = up (north), clockwise. */
  heading: number;
  /** Planned course, drawn dashed before anyone moves. */
  plan: string;
  /** Path the boat takes when it is its turn. */
  track: string;
  /** Short wait track (slow down, stop), drawn dashed. */
  waits?: boolean;
  /** Breaks the rules, drawn red. */
  breaksRules?: boolean;
  /** Where the track label goes, text in the dictionaries. */
  labelAt?: [number, number];
}

export interface Scenario {
  id: ScenarioId;
  /** From Luka's textbook. */
  fromTextbook: boolean;
  background?: 'channel' | 'port';
  boats: ScenarioBoat[];
  /** Boat indices in the order they pass. */
  order: number[];
  /** The boat with right of way, when it is not the first to pass. */
  standOn?: number;
}

export const SCENARIO_IDS = [
  'threePower',
  'sailingTwoPower',
  'sailingFromPort',
  'fishing',
  'notUnderCommand',
  'sailingOvertakes',
  'narrowChannel',
  'noReaction',
  'harbourExit',
] as const;
export type ScenarioId = (typeof SCENARIO_IDS)[number];

export const SCENARIOS: readonly Scenario[] = [
  {
    id: 'threePower',
    fromTextbook: true,
    boats: [
      {
        label: 'A',
        kind: 'power',
        x: 600,
        y: 200,
        heading: 270,
        plan: 'M560 200 L300 200',
        track: 'M560 200 L110 200',
      },
      {
        label: 'B',
        kind: 'power',
        x: 360,
        y: 375,
        heading: 0,
        plan: 'M360 335 L360 230',
        track: 'M360 335 C360 285 400 255 480 245',
      },
      {
        label: 'C',
        kind: 'power',
        x: 150,
        y: 345,
        heading: 52,
        plan: 'M180 320 L330 215',
        track: 'M182 320 C230 300 280 310 330 340',
      },
    ],
    order: [0, 1, 2],
  },
  {
    id: 'sailingTwoPower',
    fromTextbook: true,
    boats: [
      {
        label: 'A',
        kind: 'sailing',
        x: 200,
        y: 345,
        heading: 45,
        plan: 'M225 320 L420 125',
        track: 'M225 320 L470 75',
      },
      {
        label: 'B',
        kind: 'power',
        x: 300,
        y: 70,
        heading: 180,
        plan: 'M300 105 L300 210',
        track: 'M300 105 C300 150 270 185 210 195',
      },
      {
        label: 'C',
        kind: 'power',
        x: 610,
        y: 240,
        heading: 270,
        plan: 'M575 240 L330 240',
        track: 'M575 240 L505 240',
        waits: true,
        labelAt: [470, 272],
      },
    ],
    order: [0, 1, 2],
  },
  {
    id: 'sailingFromPort',
    fromTextbook: false,
    boats: [
      {
        label: 'A',
        kind: 'power',
        x: 400,
        y: 370,
        heading: 0,
        plan: 'M400 330 L400 200',
        track: 'M400 332 C400 290 430 265 520 262',
      },
      {
        label: 'B',
        kind: 'sailing',
        x: 120,
        y: 200,
        heading: 90,
        plan: 'M150 200 L380 200',
        track: 'M150 200 L640 200',
      },
    ],
    order: [1, 0],
  },
  {
    id: 'fishing',
    fromTextbook: false,
    boats: [
      {
        label: 'A',
        kind: 'fishing',
        x: 360,
        y: 300,
        heading: 300,
        plan: 'M330 283 L220 220',
        track: 'M330 283 L150 180',
      },
      {
        label: 'B',
        kind: 'power',
        x: 610,
        y: 120,
        heading: 240,
        plan: 'M580 137 L430 225',
        track: 'M580 137 C545 150 520 135 470 95',
      },
      {
        label: 'C',
        kind: 'sailing',
        x: 120,
        y: 110,
        heading: 110,
        plan: 'M150 120 L330 190',
        track: 'M150 118 C200 130 230 100 250 60',
      },
    ],
    order: [0, 2, 1],
  },
  {
    id: 'notUnderCommand',
    fromTextbook: false,
    boats: [
      {
        label: 'A',
        kind: 'notUnderCommand',
        x: 180,
        y: 250,
        heading: 80,
        plan: 'M215 244 L560 185',
        track: 'M215 244 L660 168',
      },
      {
        label: 'B',
        kind: 'sailing',
        x: 470,
        y: 60,
        heading: 200,
        plan: 'M460 93 L410 220',
        track: 'M460 93 C450 130 420 150 350 150',
      },
      {
        label: 'C',
        kind: 'power',
        x: 600,
        y: 330,
        heading: 290,
        plan: 'M567 318 L430 270',
        track: 'M567 318 L510 298',
        waits: true,
        labelAt: [470, 345],
      },
    ],
    order: [0, 1, 2],
  },
  {
    id: 'sailingOvertakes',
    fromTextbook: false,
    boats: [
      {
        label: 'A',
        kind: 'sailing',
        x: 200,
        y: 250,
        heading: 85,
        plan: 'M235 253 L400 265',
        track: 'M235 253 C330 270 420 275 520 262 C580 255 620 240 660 236',
      },
      {
        label: 'B',
        kind: 'power',
        x: 430,
        y: 210,
        heading: 90,
        plan: 'M465 210 L560 210',
        track: 'M465 210 L670 210',
      },
    ],
    order: [1, 0],
  },
  {
    id: 'narrowChannel',
    fromTextbook: false,
    background: 'channel',
    boats: [
      {
        label: 'A',
        kind: 'large',
        x: 360,
        y: 350,
        heading: 0,
        plan: 'M360 300 L360 120',
        track: 'M360 290 L360 30',
      },
      {
        label: 'B',
        kind: 'power',
        x: 130,
        y: 150,
        heading: 90,
        plan: 'M160 150 L330 150',
        track: 'M160 150 L215 150',
        waits: true,
        labelAt: [50, 112],
      },
    ],
    order: [0, 1],
  },
  {
    id: 'noReaction',
    fromTextbook: false,
    boats: [
      {
        label: 'A',
        kind: 'power',
        x: 420,
        y: 370,
        heading: 0,
        plan: 'M420 330 L420 170',
        track: 'M420 332 C420 300 440 285 470 280 C500 275 505 245 505 205',
        labelAt: [455, 335],
      },
      {
        label: 'B',
        kind: 'power',
        x: 120,
        y: 150,
        heading: 90,
        plan: 'M155 150 L400 150',
        track: 'M155 150 L660 150',
        breaksRules: true,
        labelAt: [470, 135],
      },
    ],
    // B ignores A's right of way and passes first. A has right of way.
    order: [1, 0],
    standOn: 0,
  },
  {
    id: 'harbourExit',
    fromTextbook: false,
    background: 'port',
    boats: [
      {
        label: 'A',
        kind: 'power',
        x: 360,
        y: 90,
        heading: 180,
        plan: 'M360 125 L360 250',
        track: 'M360 126 L360 210 C360 250 330 272 270 290 L160 318',
      },
      {
        label: 'B',
        kind: 'power',
        x: 360,
        y: 375,
        heading: 0,
        plan: 'M360 340 L360 230',
        track: 'M360 340 C400 325 430 300 405 265 C390 245 368 230 362 200 L362 60',
        labelAt: [430, 335],
      },
    ],
    order: [0, 1],
  },
];

export const scenarioById = (id: ScenarioId): Scenario => SCENARIOS.find((s) => s.id === id) as Scenario;

/** The boat with right of way: drawn with a green track. */
export const standOnBoat = (s: Scenario): number => s.standOn ?? (s.order[0] as number);

/**
 * Priority ladder, high to low (DOMAIN_RULES.md, Collision avoidance).
 * Overtaking and narrow channel rules override it.
 */
export const PRIORITY = [
  'notUnderCommand',
  'restrictedManoeuvre',
  'constrainedByDraught',
  'fishing',
  'sailing',
  'power',
] as const;
export type PriorityId = (typeof PRIORITY)[number];
