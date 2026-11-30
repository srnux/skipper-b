import { describe, expect, it } from 'vitest';
import { CATEGORY_B_MAX_GT, SHORE } from './regulations';
import { dictionaries } from '../i18n/dictionaries';

describe('regulation numbers (DOMAIN_RULES.md)', () => {
  it('pins the shore distances and speed limits', () => {
    expect(SHORE).toEqual({
      slowZoneM: 150,
      slowKnots: 5,
      mediumZoneM: 300,
      mediumKnots: 8,
      planingBeyondM: 300,
      boatsMinM: 50,
      yachtsMinM: 150,
      shipsMinM: 300,
      beachFenceM: 50,
      naturalBeachM: 150,
      swimmersUpToM: 100,
      diverM: 50,
      killCordAboveKnots: 20,
    });
    expect(CATEGORY_B_MAX_GT).toBe(30);
  });
});

/** The prose must carry the same numbers in every language. */
describe.each(Object.entries(dictionaries))('regulation prose: %s', (_lang, m) => {
  const key = m.boatAndRules.regulations.key.items;
  const zones = m.boatAndRules.regulations.zones;
  const has = (text: string, ...numbers: number[]) => {
    for (const n of numbers) expect(text).toMatch(new RegExp(`(^|\\D)${n}(\\D|$)`));
  };

  it('states the speed limits and the planing distance', () => {
    has(key[0] as string, SHORE.slowZoneM, SHORE.slowKnots, SHORE.mediumZoneM, SHORE.mediumKnots);
    has(key[1] as string, SHORE.planingBeyondM);
  });

  it('states the minimum distances', () => {
    has(key[2] as string, SHORE.boatsMinM);
    has(key[3] as string, SHORE.diverM);
    has(key[4] as string, SHORE.swimmersUpToM);
    has(key[5] as string, SHORE.killCordAboveKnots);
    has(zones.beaches, SHORE.beachFenceM, SHORE.naturalBeachM);
    has(zones.vessels, SHORE.yachtsMinM, SHORE.shipsMinM);
    has(zones.diver, SHORE.diverM);
  });

  it('states the category B limit on the home page', () => {
    has(m.home.exam.cards[0]?.text as string, CATEGORY_B_MAX_GT);
  });
});
