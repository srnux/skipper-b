import { describe, expect, it } from 'vitest';
import { dictionaries } from './dictionaries';
import { QUIZ } from '../data/quiz';

/** Numbers from DOMAIN_RULES must survive in every language's prose. */
const has = (text: string, ...numbers: (number | string)[]) => {
  for (const n of numbers)
    expect(text).toMatch(new RegExp(`(^|[^\\d])${String(n).replace('.', '[.,]')}([^\\d]|$)`));
};

describe.each(Object.entries(dictionaries))('domain facts in %s', (_lang, m) => {
  it('emergency channels and numbers', () => {
    has(m.safety.numbers.items.join(' '), 16, 70, 195, 112);
  });

  it('anchoring scope and the Mediterranean mooring order', () => {
    has(m.seamanship.anchoring.chain, 3, 5);
    has(m.seamanship.anchoring.rope, 5, 7);
    expect(m.seamanship.mooring.steps).toHaveLength(5);
  });

  it('quiz: 49 questions, four different answers, numeric right answers unchanged', () => {
    expect(Object.keys(m.quiz.questions)).toHaveLength(QUIZ.length);
    for (const { id } of QUIZ) expect(new Set(m.quiz.questions[id].answers).size, id).toBe(4);
    const first = (id: keyof typeof m.quiz.questions) => m.quiz.questions[id].answers[0];
    has(first('speed200m'), 8);
    has(first('planing'), 300);
    has(first('diver'), 50);
    expect(first('mastheadArc')).toBe('225°');
    expect(first('nauticalMile')).toBe('1852');
    expect(first('channel16')).toBe('16');
    expect(first('searchAndRescue')).toBe('195');
    expect(first('categoryB')).toBe('30');
    has(first('killCord'), 20);
    has(first('anchorChain'), 3, 5);
    expect(first('compassToTrue')).toBe('095°');
    expect(first('trueToCompass')).toBe('115°');
  });

  it('light arcs on the lights page', () => {
    has(JSON.stringify(m.lights), 225, '112.5', 135);
  });
});
