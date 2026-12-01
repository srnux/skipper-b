import { describe, expect, it } from 'vitest';
import { formatHr, formatIntl, parseLightCharacter } from './lightChar';

describe('parseLightCharacter', () => {
  it('reads a south cardinal with the long flash', () => {
    const lc = parseLightCharacter('B K Bl(6)+D Bl 15s');
    expect(lc).toMatchObject({ rhythm: 'Q', colours: ['W'], group: [6], plusLongFlash: true, period: 15 });
  });

  it('reads a lighthouse with height and range', () => {
    expect(parseLightCharacter('B Bl(2) 10s 21m 10M')).toMatchObject({
      rhythm: 'Fl',
      group: [2],
      period: 10,
      height: 21,
      range: [10],
    });
  });

  it('reads a sectored light with two ranges', () => {
    expect(parseLightCharacter('BC Bl 4s 18m 8/5M')).toMatchObject({
      sectored: true,
      colours: ['W', 'R'],
      range: [8, 5],
    });
  });

  it('reads the alternating emergency wreck light', () => {
    expect(parseLightCharacter('Pm Bl Ž/P 3s')).toMatchObject({
      alternating: true,
      rhythm: 'Fl',
      colours: ['Y', 'Bu'],
      period: 3,
    });
  });

  it.each([
    ['B K Bl', 'Q'],
    ['B VK Bl', 'VQ'],
    ['B K Bl Pk 15s', 'IQ'],
    ['B D Bl 10s', 'LFl'],
    ['B Pk (2) 8s', 'Oc'],
    ['B Izo 4s', 'Iso'],
    ['B Mo (A) 8s', 'Mo'],
    ['C', 'F'],
  ] as const)('%s is %s', (input, rhythm) => {
    expect(parseLightCharacter(input).rhythm).toBe(rhythm);
  });

  it('rejects unknown notation', () => {
    expect(() => parseLightCharacter('B Xy 4s')).toThrow(/unknown token/);
    expect(() => parseLightCharacter('Bl 4s')).toThrow(/no colour/);
  });
});

describe('formatting', () => {
  it.each([
    ['B K Bl(6)+D Bl 15s', 'B K Bl (6) + D Bl 15s', 'Q(6)+LFl 15s'],
    ['B K Bl(3) 10s', 'B K Bl (3) 10s', 'Q(3) 10s'],
    ['C Bl 4s', 'C Bl 4s', 'Fl R 4s'],
    ['BC Bl 4s 18m 8/5M', 'BC Bl 4s 18m 8/5M', 'Fl WR 4s 18m 8/5M'],
    ['B Mo(A) 8s', 'B Mo (A) 8s', 'Mo(A) 8s'],
    ['Pm Bl Ž/P 3s', 'Pm Bl Ž/P 3s', 'Al.Fl YBu 3s'],
    ['Z', 'Z', 'F G'],
  ])('%s renders as %s and %s', (input, hr, intl) => {
    const lc = parseLightCharacter(input);
    expect(formatHr(lc)).toBe(hr);
    expect(formatIntl(lc)).toBe(intl);
    expect(parseLightCharacter(formatHr(lc))).toEqual(lc);
  });
});

describe('formatIntl alternating', () => {
  it('writes an alternating fixed light without F', () => {
    expect(formatIntl(parseLightCharacter('Pm B C 6s'))).toBe('Al.WR 6s');
    expect(formatIntl(parseLightCharacter('Pm Bl Ž/P 3s'))).toBe('Al.Fl YBu 3s');
  });
});
