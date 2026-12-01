import { describe, expect, it } from 'vitest';
import { seamanship } from './seamanship';

/** DOMAIN_RULES, Seamanship: the facts must survive in the prose. */
describe('seamanship facts in Croatian', () => {
  it('anchoring scope: chain 3 to 5 times the depth, rope 5 to 7 times, more in strong wind', () => {
    expect(seamanship.anchoring.chain).toBe('lanac: 3 do 5 puta d');
    expect(seamanship.anchoring.rope).toMatch(/^konop: 5 do 7 puta d, a u jakom vjetru više$/);
    expect(seamanship.anchoring.steps.join(' ')).toMatch(/pijeska ili mulja.*posidonije/);
  });

  it('Mediterranean mooring in the corrected order', () => {
    const s = seamanship.mooring.steps;
    const at = (re: RegExp) => s.findIndex((x) => re.test(x));
    const neutral = at(/prazni hod/);
    const windward = at(/Prvo veži privjetrinsku/);
    const lazyLine = at(/Uzicu uzmi s obale kod krme/);
    const bow = at(/pramčanu bitvu/);
    const tighten = at(/Tek onda dotegni krmene cime/);
    expect([neutral, windward, lazyLine, bow, tighten]).toEqual([0, 1, 2, 3, 4]);
    expect(s[2]).toMatch(/s vanjske strane bokobrana/);
    expect(s[4]).toMatch(/oko metar od obale/);
  });
});
