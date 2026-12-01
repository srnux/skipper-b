import { describe, expect, it } from 'vitest';
import { parseLightCharacter } from './lightChar';
import { lightAt, lightSequence } from './lightSequence';
import { CHARTS, CHART_IDS, RHYTHM_EXAMPLES } from '../data/charts';

const seq = (s: string) => lightSequence(parseLightCharacter(s));
const lit = (s: string) => seq(s).segments.filter((x) => x.on);

describe('lightSequence', () => {
  it('fills exactly the period of every periodic light on the charts and in the table', () => {
    const all = [
      ...CHART_IDS.flatMap((id) => CHARTS[id].lights.map((l) => l.character)),
      ...RHYTHM_EXAMPLES.map((r) => r.character),
    ];
    for (const c of all) {
      const lc = parseLightCharacter(c);
      const s = lightSequence(lc);
      if (lc.period !== undefined) expect(s.period, c).toBeCloseTo(lc.period, 6);
      expect(
        s.segments.every((x) => x.seconds > 0),
        c,
      ).toBe(true);
    }
  });

  it('gives a group flashing light as many flashes as its group', () => {
    expect(lit('B Bl(3) 15s')).toHaveLength(3);
    expect(lit('B Bl(2) 10s')).toHaveLength(2);
    expect(lit('B Bl 5s')).toHaveLength(1);
  });

  it('draws the cardinal rhythms of DOMAIN_RULES: east 3, south 6 plus a long flash, west 9', () => {
    expect(lit('B K Bl(3) 10s')).toHaveLength(3);
    expect(lit('B K Bl(9) 15s')).toHaveLength(9);
    const south = lit('B K Bl(6)+D Bl 15s');
    expect(south).toHaveLength(7);
    expect(south[6]?.seconds).toBeGreaterThanOrEqual(2);
    expect(seq('B K Bl').periodic).toBe(false);
  });

  it('makes a long flash at least 2 seconds and quick faster than a plain flash', () => {
    expect(lit('B D Bl 10s')[0]?.seconds).toBeGreaterThanOrEqual(2);
    const perMinute = (s: string) => 60 / seq(s).period;
    expect(perMinute('B K Bl')).toBeGreaterThanOrEqual(50);
    expect(perMinute('B K Bl')).toBeLessThanOrEqual(80);
    expect(perMinute('B VK Bl')).toBeGreaterThan(80);
    expect(perMinute('B VK Bl')).toBeLessThanOrEqual(160);
  });

  it('keeps light longer than dark for occulting and equal for isophase', () => {
    const oc = seq('C Pk 4s').segments;
    expect(oc[0]?.on && oc[0].seconds > (oc[1]?.seconds ?? 0)).toBe(true);
    const iso = seq('B Izo 4s').segments;
    expect(iso[0]?.seconds).toBe(iso[1]?.seconds);
    const oc2 = seq('B Pk(2) 8s').segments.filter((x) => !x.on);
    expect(oc2).toHaveLength(2);
  });

  it('spells Morse K as dash, dot, dash', () => {
    expect(
      lit('B Mo(K) 8s')
        .map((x) => (x.seconds > 1 ? '-' : '.'))
        .join(''),
    ).toBe('-.-');
  });

  it('alternates the colours of the emergency wreck light, yellow and blue', () => {
    expect(lit('Pm Bl Ž/P 3s').map((x) => x.colour)).toEqual(['Y', 'Bu']);
    expect(lit('Pm B C 6s').map((x) => x.colour)).toEqual(['W', 'R']);
    expect(seq('Pm B C 6s').segments.every((x) => x.on)).toBe(true);
  });

  it('shows a sectored light in white and lights in their own colour', () => {
    expect(lit('BC Bl 4s 18m 8/5M')[0]?.colour).toBe('W');
    expect(lit('C Bl 3s')[0]?.colour).toBe('R');
    expect(lit('Ž Bl 4s')[0]?.colour).toBe('Y');
  });

  it('reports the state at a given time', () => {
    const s = seq('B Bl 5s');
    expect(lightAt(s, 0.2).on).toBe(true);
    expect(lightAt(s, 2).on).toBe(false);
    expect(lightAt(s, 5.2).on).toBe(true);
  });
});
