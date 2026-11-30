import { describe, expect, it } from 'vitest';
import { PRIORITY, SCENARIOS, SCENARIO_IDS, scenarioById, standOnBoat } from './scenarios';

const start = (d: string) => (d.match(/^M\s*([\d.]+)\s+([\d.]+)/) as RegExpMatchArray).slice(1).map(Number);

describe('collision scenarios', () => {
  it('has every scenario once, in order', () => {
    expect(SCENARIOS.map((s) => s.id)).toEqual([...SCENARIO_IDS]);
  });

  it('every order is a permutation of the boats', () => {
    for (const s of SCENARIOS) expect([...s.order].sort()).toEqual(s.boats.map((_, i) => i));
  });

  it('every track starts next to its own boat', () => {
    for (const s of SCENARIOS) {
      for (const b of s.boats) {
        const [x, y] = start(b.track) as [number, number];
        const own = Math.hypot(x - b.x, y - b.y);
        for (const other of s.boats) {
          if (other !== b) expect(own).toBeLessThan(Math.hypot(x - other.x, y - other.y));
        }
      }
    }
  });

  it('three power-driven vessels: A, B, C (DOMAIN_RULES, answered by Luka)', () => {
    const s = scenarioById('threePower');
    expect(s.order.map((i) => s.boats[i]?.label)).toEqual(['A', 'B', 'C']);
    expect(s.fromTextbook).toBe(true);
  });

  it('other vessel does not react: B passes first, A keeps right of way', () => {
    const s = scenarioById('noReaction');
    expect(s.order.map((i) => s.boats[i]?.label)).toEqual(['B', 'A']);
    expect(s.boats[standOnBoat(s)]?.label).toBe('A');
    expect(s.boats.find((b) => b.label === 'B')?.breaksRules).toBe(true);
  });

  it('the overtaking vessel keeps clear, also a sailing vessel', () => {
    const s = scenarioById('sailingOvertakes');
    expect(s.boats[s.order[0] as number]).toMatchObject({ label: 'B', kind: 'power' });
  });

  it('a vessel leaving port goes before one entering', () => {
    const s = scenarioById('harbourExit');
    expect(s.boats[s.order[0] as number]?.label).toBe('A');
    expect(s.boats[0]?.heading).toBe(180);
  });

  it('sailing vessel before power-driven, fishing before both', () => {
    const f = scenarioById('fishing');
    expect(f.order.map((i) => f.boats[i]?.kind)).toEqual(['fishing', 'sailing', 'power']);
    const p = scenarioById('sailingFromPort');
    expect(p.boats[p.order[0] as number]?.kind).toBe('sailing');
  });

  it('priority ladder, high to low', () => {
    expect([...PRIORITY]).toEqual([
      'notUnderCommand',
      'restrictedManoeuvre',
      'constrainedByDraught',
      'fishing',
      'sailing',
      'power',
    ]);
  });
});
