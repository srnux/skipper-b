import { describe, expect, it } from 'vitest';
import { BEAUFORT, EMERGENCY, WINDS } from './weather';
import { hr } from '../i18n/hr';

const from = (id: string) => WINDS.find((w) => w.id === id)?.from;

describe('Adriatic winds (DOMAIN_RULES, Weather)', () => {
  it('bura from the northeast, jugo from the southeast, maestral from the northwest, lebić from the southwest', () => {
    expect(from('bura')).toBe(45);
    expect(from('jugo')).toBe(135);
    expect(from('maestral')).toBe(315);
    expect(from('lebic')).toBe(225);
  });

  it('has eight winds 45 degrees apart', () => {
    expect(WINDS.map((w) => w.from)).toEqual([0, 45, 90, 135, 180, 225, 270, 315]);
  });

  it('keeps the facts in the Croatian descriptions', () => {
    const d = hr.weather.rose.descriptions;
    expect(d.bura).toMatch(/na mahove/);
    expect(d.bura).toMatch(/Velebit/);
    expect(d.bura).toMatch(/vedro i hladno/);
    expect(d.jugo).toMatch(/pad tlaka/);
    expect(d.maestral).toMatch(/lijepog vremena/);
    expect(d.lebic).toMatch(/otvorenim prema jugozapadu/);
  });
});

describe('Beaufort scale', () => {
  it('uses the WMO knot ranges', () => {
    const k = Object.fromEntries(BEAUFORT.map((b) => [b.id, b.knots]));
    expect(k.f4).toEqual([11, 16]);
    expect(k.f6).toEqual([22, 27]);
    expect(k.f8to9).toEqual([34, 47]);
    expect(k.f10to12).toEqual([48]);
  });

  it('runs without gaps from force 0 to 12', () => {
    const forces = BEAUFORT.flatMap((b) => (b.force.length === 2 ? [b.force[0], b.force[1]] : [b.force[0]]));
    expect(forces[0]).toBe(0);
    expect(forces[forces.length - 1]).toBe(12);
    // Force 0 is "under 1 knot", force 1 starts at 1.
    expect(BEAUFORT[1]!.knots[0]).toBe(BEAUFORT[0]!.knots[1]);
    for (let i = 2; i < BEAUFORT.length; i++) {
      const prev = BEAUFORT[i - 1]!.knots;
      expect(BEAUFORT[i]!.knots[0]).toBe((prev[1] ?? 0) + 1);
    }
  });
});

describe('emergency numbers (DOMAIN_RULES)', () => {
  it('channel 16 for voice, 70 for DSC only, 195 and 112', () => {
    expect(EMERGENCY).toEqual({ vhfDistress: 16, vhfDsc: 70, searchAndRescue: 195, emergency: 112 });
    const text = hr.safety.numbers.items.join(' ');
    expect(text).toMatch(/Kanal 16/);
    expect(text).toMatch(/Kanal 70/);
    expect(text).toMatch(/195/);
    expect(text).toMatch(/112/);
  });

  it('describes MAYDAY, PAN-PAN and SÉCURITÉ in that order of urgency', () => {
    expect(Object.keys(hr.safety.calls)).toEqual(['mayday', 'panPan', 'securite']);
  });
});
