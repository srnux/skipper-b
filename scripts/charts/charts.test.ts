import { describe, expect, it } from 'vitest';
import { CHARTS, CHART_IDS } from '../../src/data/charts';
import { generateCharts } from './index';

const generated = generateCharts('hr');

describe('generated practice charts', () => {
  it.each(CHART_IDS)('%s: frame and ranges match src/data/charts.ts', (id) => {
    const g = generated.find((x) => x.id === id)!.georef;
    const c = CHARTS[id];
    expect(g.width).toBe(c.width);
    expect(g.height).toBe(c.height);
    expect(c.xs).toEqual([
      [g.X0, g.lon[0]],
      [g.X1, g.lon[1]],
    ]);
    expect(c.ys[0]![0]).toBeCloseTo(g.Y1, 2);
    expect(c.ys[1]![0]).toBeCloseTo(g.Y0, 2);
    expect([c.ys[0]![1], c.ys[1]![1]]).toEqual(g.lat);
  });

  it.each(CHART_IDS)('%s: every charted light is where the data says', (id) => {
    const g = generated.find((x) => x.id === id)!.georef;
    expect(g.lights).toEqual(CHARTS[id].lights);
  });

  it('prints the variation of each chart on its rose', () => {
    expect(generated[0]!.svg).toContain("2°20'E 2016 (6'E)");
    expect(generated[3]!.svg).toContain("2°30'E 2012 (5'E)");
  });

  it('writes light characters in the page notation and loads nothing external', () => {
    const svg = generated[1]!.svg;
    expect(svg).toContain('B K Bl (9) 15s');
    expect(svg).not.toMatch(/https?:\/\/(?!www\.w3\.org)/);
    expect(svg).not.toContain('Barlow');
  });

  it('is deterministic', () => {
    expect(generateCharts('hr').map((c) => c.svg)).toEqual(generated.map((c) => c.svg));
  });
});

describe('charts in other languages', () => {
  it('reuse the Croatian soundings and write international light notation', async () => {
    const en = generateCharts('en');
    const soundings = (svg: string) =>
      svg.match(/<text [^>]*class="snd"[^>]*>[^<]*(?:<tspan[^>]*>\d<\/tspan>)?<\/text>/g);
    expect(soundings(en[0]!.svg)).toEqual(soundings(generated[0]!.svg));
    expect(en[1]!.svg).toContain('Q(9) 15s');
    expect(en[1]!.svg).not.toContain('B K Bl');
    expect(en.map((c) => c.georef)).toEqual(generated.map((c) => c.georef));
  });
});
