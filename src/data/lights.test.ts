import { describe, expect, it } from 'vitest';
import {
  ARCS,
  DAY_VESSELS,
  FOG_SIGNALS,
  LIGHT_CARDS,
  NIGHT_VESSELS,
  RANGES_UNDER_12M,
  SOUND_SIGNALS,
  aspectsFor,
} from './lights';

const card = (id: string) => LIGHT_CARDS.find((c) => c.id === id);
const night = (id: string) => NIGHT_VESSELS.find((v) => v.id === id);
const day = (id: string) => DAY_VESSELS.find((v) => v.id === id);

describe('lights (DOMAIN_RULES)', () => {
  it('arcs: masthead 225, sidelights 112.5 each, sternlight 135, together a full circle', () => {
    expect(ARCS).toEqual({ masthead: 225, sidelight: 112.5, sternlight: 135 });
    expect(2 * ARCS.sidelight + ARCS.sternlight).toBe(360);
    expect(ARCS.masthead + ARCS.sternlight).toBe(360);
  });

  it('ranges under 12 metres: masthead 2, sidelights 1, sternlight 2, all-round 2', () => {
    expect(RANGES_UNDER_12M).toEqual({ masthead: 2, sidelight: 1, sternlight: 2, allRound: 2 });
  });

  it('a sailing vessel under sail never shows a masthead light', () => {
    expect(night('sailing')?.masthead).toBe(0);
    expect(card('sailing')?.night).toEqual(['rg']);
  });

  it('a sailing vessel under engine: masthead, sidelights, sternlight, cone apex down by day', () => {
    expect(card('sailingUnderEngine')).toMatchObject({ night: ['w', 'rg'], day: ['coneDown'] });
    expect(day('sailingUnderEngine')?.shapes).toEqual(['coneDown']);
  });

  it('towing: two masthead lights, three over 200 metres, yellow towing light, diamond over 200 metres', () => {
    expect(night('towingShort')).toMatchObject({
      mastheadVertical: 2,
      towing: true,
      sidelights: true,
      sternlight: true,
    });
    expect(night('towingLong')).toMatchObject({ mastheadVertical: 3, towing: true });
    expect(card('towingLong')?.day).toEqual(['diamond']);
    expect(card('towingShort')?.day).toEqual([]);
    expect(card('towed')).toMatchObject({ night: ['rg'], day: ['diamond'] });
  });

  it('air-cushion vessel: flashing yellow all-round light in addition to power-driven lights', () => {
    expect(night('hovercraft')).toMatchObject({
      masthead: 1,
      sidelights: true,
      sternlight: true,
      allRound: ['y'],
      flashing: true,
    });
  });

  it('day shapes', () => {
    expect(day('anchored')?.shapes).toEqual(['ball']);
    expect(day('notUnderCommand')?.shapes).toEqual(['ball', 'ball']);
    expect(day('restricted')?.shapes).toEqual(['ball', 'diamond', 'ball']);
    expect(day('constrained')?.shapes).toEqual(['cylinder']);
    expect(day('fishing')?.shapes).toEqual(['hourglass']);
    expect(card('trawling')?.day).toEqual(card('fishing')?.day);
    expect(day('aground')?.shapes).toEqual(['ball', 'ball', 'ball']);
    expect(day('diving')?.shapes).toEqual(['flagA']);
    expect(day('pilot')?.shapes).toEqual(['flagH']);
  });

  it('trainer ambiguity rules', () => {
    const ids = NIGHT_VESSELS.map((v) => v.id) as string[];
    expect(ids).not.toContain('sailingUnderEngine');
    expect(ids.some((id) => /under7|small/i.test(id))).toBe(false);
    expect(aspectsFor(night('powerOver50')!)).not.toContain('ahead');
    expect(aspectsFor(night('anchored')!)).toEqual(['allRound']);
    expect(aspectsFor(night('towingShort')!)).toContain('astern');
  });

  it('fog signals for towing: one long two short, towed one long three short', () => {
    expect(FOG_SIGNALS.find((f) => f.id === 'restricted')?.code).toBe('-..');
    expect(FOG_SIGNALS.find((f) => f.id === 'towed')?.code).toBe('-...');
  });

  it('manoeuvring signals and at least five short blasts for doubt', () => {
    expect(SOUND_SIGNALS.map((s) => s.code).slice(0, 4)).toEqual(['.', '..', '...', '.....']);
  });
});
