import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../data/scenarios';
import { dictionaries } from './dictionaries';

describe.each(Object.entries(dictionaries))('scenario texts: %s', (_lang, m) => {
  it('has one reason per step and a label for every labelled track', () => {
    for (const s of SCENARIOS) {
      const x = m.collisions.examples.scenarios[s.id];
      expect(x.why, s.id).toHaveLength(s.order.length);
      for (const b of s.boats) {
        if (b.labelAt) expect(x.trackLabels?.[b.label], `${s.id} ${b.label}`).toBeTruthy();
        else expect(x.trackLabels?.[b.label], `${s.id} ${b.label}`).toBeUndefined();
      }
    }
  });

  it('never cites a regulation article for the harbour exit rule (DOMAIN_RULES)', () => {
    const text = m.collisions.examples.scenarios.harbourExit.answer.join(' ');
    expect(text).not.toMatch(/članak|čl\.|article|Artikel|§/i);
  });

  it('writes "Križanje kurseva", never "kursova"', () => {
    expect(JSON.stringify(m)).not.toMatch(/kursova/);
  });
});
