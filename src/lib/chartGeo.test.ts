import { describe, expect, it } from 'vitest';
import { CHARTS, CHART_IDS } from '../data/charts';
import { courseAndDistance, latLonToPx, move, pxToLatLon } from './chartGeo';
import { variationForYear } from './nav';

describe('chart georeference', () => {
  it('maps the frame corners to the latitude and longitude ranges', () => {
    const c = CHARTS.chart4;
    expect(pxToLatLon(c, 90, 883.01)).toEqual({ lat: 2560, lon: 1080 });
    expect(pxToLatLon(c, 1310, 108)).toEqual({ lat: 2567, lon: 1095 });
  });

  it('round trips pixels for every charted light', () => {
    for (const id of CHART_IDS) {
      const c = CHARTS[id];
      for (const l of c.lights) {
        const back = latLonToPx(c, pxToLatLon(c, l.x, l.y));
        expect(back.x).toBeCloseTo(l.x, 6);
        expect(back.y).toBeCloseTo(l.y, 6);
      }
    }
  });

  it('keeps every charted light inside the frame', () => {
    for (const id of CHART_IDS) {
      const c = CHARTS[id];
      for (const l of c.lights) {
        expect(l.x).toBeGreaterThan(90);
        expect(l.x).toBeLessThan(1310);
        expect(l.y).toBeGreaterThan(108);
        expect(l.y).toBeLessThan(c.ys[0]![0]);
      }
    }
  });
});

describe('course and distance', () => {
  it('one minute of latitude due north is one nautical mile on course 000', () => {
    const r = courseAndDistance({ lat: 2580, lon: 1000 }, { lat: 2581, lon: 1000 });
    expect(r.distance).toBeCloseTo(1, 9);
    expect(r.course).toBeCloseTo(0, 9);
  });

  it('solves the worked example on practice chart 4 (Rt Oštri to the safe water mark)', () => {
    const c = CHARTS.chart4;
    const [oštri, , safeWater] = c.lights;
    const r = courseAndDistance(pxToLatLon(c, oštri!.x, oštri!.y), pxToLatLon(c, safeWater!.x, safeWater!.y));
    expect(Math.round(r.course)).toBe(184);
    expect(Math.round(r.distance * 10) / 10).toBe(2.5);
    // 2°30'E 2012 (5'E): 150' + 14 × 5' = 220' = 3°40' in 2026.
    expect(variationForYear(c.variation, 2026)).toBe(220);
  });

  it('moves back to the start after the reverse course', () => {
    const a = { lat: 2563, lon: 1087 };
    const b = move(a, 135, 4);
    const r = courseAndDistance(b, a);
    expect(r.course).toBeCloseTo(315, 1);
    expect(r.distance).toBeCloseTo(4, 2);
  });
});

describe('chart variation', () => {
  it("chart 1 carries 2°20'E 2016 (6'E), the DOMAIN_RULES example", () => {
    expect(CHARTS.chart1.variation).toEqual({ minutes: 140, year: 2016, annualChangeMinutes: 6 });
    expect(variationForYear(CHARTS.chart1.variation, 2026)).toBe(200);
  });
});
