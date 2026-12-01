import { describe, expect, it } from 'vitest';
import { CHARTS } from '../data/charts';
import { courseAndDistance, move, pxToLatLon } from './chartGeo';
import {
  angleDiff,
  chartToCompass,
  courseAnswerOk,
  crossBearings,
  deadReckoning,
  inFrame,
  parseNum,
  randomChartPoint,
} from './workbench';

describe('workbench arithmetic', () => {
  it('finds the boat from two bearings and returns the distances', () => {
    const boat = { lat: 2563, lon: 1087 };
    const o1 = move(boat, 320, 2);
    const o2 = move(boat, 45, 3);
    const b1 = courseAndDistance(boat, o1).course;
    const b2 = courseAndDistance(boat, o2).course;
    const r = crossBearings(o1, o2, b1, b2);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.position.lat).toBeCloseTo(boat.lat, 3);
    expect(r.position.lon).toBeCloseTo(boat.lon, 3);
    expect(r.distance1).toBeCloseTo(2, 2);
    expect(r.distance2).toBeCloseTo(3, 2);
  });

  it('rejects parallel bearings and fixes behind the objects', () => {
    const o1 = { lat: 2563, lon: 1087 };
    const o2 = { lat: 2563, lon: 1090 };
    expect(crossBearings(o1, o2, 0, 0)).toEqual({ ok: false, reason: 'parallel' });
    expect(crossBearings(o1, o2, 135, 225)).toEqual({ ok: false, reason: 'behind' });
  });

  it('dead reckons 6 knots for 30 minutes as 3 miles', () => {
    const r = deadReckoning({ lat: 2563, lon: 1087 }, 0, 6, 30);
    expect(r.distance).toBe(3);
    expect(r.position.lat).toBeCloseTo(2566, 9);
  });

  it('converts chart to compass with east positive (DOMAIN_RULES)', () => {
    expect(chartToCompass(120, 3, 2)).toEqual({ mk: 117, kk: 115 });
    expect(chartToCompass(2, 4, 0).mk).toBe(358);
  });

  it('measures angle errors across north and reads commas', () => {
    expect(angleDiff(359, 2)).toBe(3);
    expect(angleDiff(90, 270)).toBe(180);
    expect(parseNum('12,5')).toBe(12.5);
    expect(parseNum('')).toBeNaN();
  });

  it('places random task points inside the frame', () => {
    for (let i = 0; i < 50; i++) expect(inFrame(CHARTS.chart2, randomChartPoint(CHARTS.chart2))).toBe(true);
  });

  it('accepts the worked example within the course task tolerance', () => {
    const c = CHARTS.chart4;
    const truth = courseAndDistance(pxToLatLon(c, 660, 587), pxToLatLon(c, 640, 860));
    expect(courseAnswerOk({ course: 184, distance: 2.5 }, truth)).toBe(true);
    expect(courseAnswerOk({ course: 4, distance: 2.5 }, truth)).toBe(false);
  });
});
