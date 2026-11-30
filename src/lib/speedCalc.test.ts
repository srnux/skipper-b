import { describe, expect, it } from 'vitest';
import { dictionaries } from '../i18n/dictionaries';
import { solveSpeedTimeDistance } from './speedCalc';

describe.each(Object.entries(dictionaries))('speed calculator texts: %s', (lang, messages) => {
  const m = messages.navigation.calculator;
  const run = (
    ...a: Parameters<typeof solveSpeedTimeDistance> extends [unknown, unknown, ...infer R] ? R : never
  ) => solveSpeedTimeDistance(lang as 'hr', m, ...a);

  it('distance: 12 knots for 45 minutes is 9 miles', () => {
    const r = run('d', 12, 45, NaN);
    expect(r?.result).toContain('9');
    expect(r?.steps).toHaveLength(m.stepsDistance.length);
  });

  it('time over an hour and under an hour', () => {
    expect(run('t', 12, NaN, 23.5)?.steps).toHaveLength(m.stepsTime.length + 2);
    expect(run('t', 12, NaN, 3)?.result).toBeTruthy();
  });

  it('speed: 9 miles in 45 minutes is 12 knots', () => {
    expect(run('v', NaN, 45, 9)?.result).toContain('12');
  });

  it('needs two known values', () => {
    expect(run('d', 12, NaN, NaN)).toBeNull();
    expect(run('t', 0, NaN, 5)).toBeNull();
  });
});

describe('Croatian durations', () => {
  const m = dictionaries.hr.navigation.calculator;
  it.each([
    [12, 23.5, '1 sat i 58 minuta'],
    [6, 21, '3 sata i 30 minuta'],
    [12, 0.2, '1 minuta'],
    [12, 0.4, '2 minute'],
  ])('%s kn for %s nm', (v, d, text) => {
    expect(solveSpeedTimeDistance('hr', m, 't', v, NaN, d)?.result).toContain(text);
  });
});
