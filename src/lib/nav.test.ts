import { describe, expect, it } from 'vitest';
import {
  CABLE_NM,
  METRES_PER_NM,
  compassToTrue,
  distanceNm,
  norm360,
  speedKn,
  timeMin,
  trueToCompass,
  variationForYear,
} from './nav';

describe('units (DOMAIN_RULES)', () => {
  it('1 nautical mile is 1852 metres, a cable a tenth of a mile', () => {
    expect(METRES_PER_NM).toBe(1852);
    expect(CABLE_NM).toBe(0.1);
  });
});

describe('speed, time and distance', () => {
  it('12 knots for 45 minutes is 9 miles, 1 mile every 5 minutes', () => {
    expect(distanceNm(12, 45)).toBe(9);
    expect(distanceNm(12, 5)).toBe(1);
  });
  it('round trips', () => {
    expect(timeMin(9, 12)).toBe(45);
    expect(speedKn(9, 45)).toBe(12);
  });
});

describe('course conversion (DOMAIN_RULES)', () => {
  it('compass to chart adds deviation, then variation', () => {
    expect(compassToTrue(120, 2, 4)).toEqual({ kk: 120, mk: 122, pk: 126 });
  });
  it('west is minus', () => {
    expect(compassToTrue(120, -3, -2)).toEqual({ kk: 120, mk: 117, pk: 115 });
  });
  it('chart to compass subtracts', () => {
    expect(trueToCompass(126, 4, 2)).toEqual({ pk: 126, mk: 122, kk: 120 });
  });
  it('normalises across north', () => {
    expect(compassToTrue(358, 3, 4)).toEqual({ kk: 358, mk: 1, pk: 5 });
    expect(trueToCompass(2, 4, 3)).toEqual({ pk: 2, mk: 358, kk: 355 });
    expect(norm360(360)).toBe(0);
    expect(norm360(-30)).toBe(330);
  });
  it('the two directions are inverse', () => {
    for (const [kk, dev, vr] of [
      [10, 3, -2],
      [200, -4.5, 3],
      [359, 2, 2],
    ] as const) {
      const { pk } = compassToTrue(kk, dev, vr);
      expect(trueToCompass(pk, vr, dev).kk).toBeCloseTo(kk);
    }
  });
});

describe('variation for the current year (DOMAIN_RULES)', () => {
  it("2°20'E 2016 (6'E) is 3°20'E in 2026", () => {
    expect(variationForYear({ minutes: 140, year: 2016, annualChangeMinutes: 6 }, 2026)).toBe(200);
  });
  it('west decreasing', () => {
    expect(variationForYear({ minutes: -30, year: 2020, annualChangeMinutes: 5 }, 2026)).toBe(0);
  });
});
