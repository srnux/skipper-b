import { describe, expect, it } from 'vitest';
import { QUIZ, ROUND_SIZES } from '../data/quiz';
import { hr } from '../i18n/hr';
import { fmt } from '../i18n/format';
import { grade, newRound, quizValues, staticOrder, STATIC_ROUND } from './quiz';

const values = quizValues('hr', 2026, hr.quiz);
const q = (id: keyof typeof hr.quiz.questions) => hr.quiz.questions[id];

describe('question bank', () => {
  it('has 49 questions, each with four different answers once the placeholders are filled', () => {
    expect(QUIZ).toHaveLength(49);
    for (const { id } of QUIZ) {
      const answers = q(id).answers.map((a) => fmt(a, values));
      expect(new Set(answers).size, id).toBe(4);
      expect(() => fmt(q(id).question, values)).not.toThrow();
      expect(() => fmt(q(id).explanation, values)).not.toThrow();
    }
  });

  it('computes the variation question for the current year', () => {
    expect(values.result).toBe("2°55'");
    expect(fmt(q('variationYear').explanation, values)).toBe(
      "35 godina × 3' = 105' = 1°45', zbrojeno s 1°10' daje 2°55'.",
    );
    expect(quizValues('hr', 2027, hr.quiz).result).toBe("2°58'");
  });

  it('keeps the DOMAIN_RULES numbers as the right answers', () => {
    expect(q('speed200m').answers[0]).toBe('8 čvorova');
    expect(q('planing').answers[0]).toBe('Više od 300 metara');
    expect(q('diver').answers[0]).toBe('50 metara');
    expect(q('mastheadArc').answers[0]).toBe('225°');
    expect(q('nauticalMile').answers[0]).toBe('1852');
    expect(q('channel16').answers[0]).toBe('16');
    expect(q('searchAndRescue').answers[0]).toBe('195');
    expect(q('categoryB').answers[0]).toBe('30');
    expect(q('killCord').answers[0]).toBe('Više od 20 čvorova');
    expect(q('anchorChain').answers[0]).toBe('3 do 5 puta dubine');
    expect(q('airCushion').answers[0]).toMatch(/zračnom jastuku/);
  });
});

describe('rounds', () => {
  it('prerenders every question and does not always put the right answer first', () => {
    expect(STATIC_ROUND.ids).toHaveLength(49);
    const firstIsRight = QUIZ.map((_, i) => staticOrder(i)[0] === 0).filter(Boolean).length;
    expect(firstIsRight).toBeLessThan(15);
    for (let i = 0; i < 8; i++) expect([...staticOrder(i)].sort()).toEqual([0, 1, 2, 3]);
  });

  it('draws rounds of 10, 20 or all questions without repeats', () => {
    for (const size of ROUND_SIZES) {
      const r = newRound(size);
      expect(r.ids).toHaveLength(size === 0 ? 49 : size);
      expect(new Set(r.ids).size).toBe(r.ids.length);
      for (const id of r.ids) expect([...(r.orders[id] ?? [])].sort()).toEqual([0, 1, 2, 3]);
    }
  });

  it('grades 9 of 10 great, 7 good, 6 study again', () => {
    expect(grade(9, 10)).toBe('great');
    expect(grade(7, 10)).toBe('good');
    expect(grade(6, 10)).toBe('again');
  });
});
