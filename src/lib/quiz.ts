/**
 * Quiz logic without React: rounds, answer order, the year dependent
 * variation question and the result grade.
 */
import { QUIZ, QUIZ_VARIATION, type QuizId, type RoundSize } from '../data/quiz';
import type { Lang } from '../i18n/lang';
import type { Messages } from '../i18n/messages';
import { formatDegMin } from './chartFormat';
import { variationForYear } from './nav';
import { pluralForm } from './numberFormat';

/** Values for the placeholders of the variation question. */
export function quizValues(lang: Lang, year: number, m: Messages['quiz']): Record<string, string | number> {
  const v = QUIZ_VARIATION;
  const years = year - v.year;
  const change = years * v.annualChangeMinutes;
  return {
    year,
    years,
    yearsWord: m.years[pluralForm(lang, years)],
    change,
    changeDm: formatDegMin(change),
    result: formatDegMin(variationForYear(v, year)),
    oneYear: formatDegMin(v.minutes + v.annualChangeMinutes),
    base: formatDegMin(v.minutes),
    double: formatDegMin(v.minutes + 2 * change),
  };
}

/**
 * Answer order for the prerendered page: deterministic, so server and client
 * match, and the right answer (index 0) is not always first.
 */
export const staticOrder = (i: number): number[] => {
  const start = (4 - (i % 4)) % 4;
  return [0, 1, 2, 3].map((k) => (start + k) % 4);
};

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export interface Round {
  ids: QuizId[];
  /** Answer order per question, indices into the dictionary answers. */
  orders: Partial<Record<QuizId, number[]>>;
}

/** Every question in data order, the prerendered round. */
export const STATIC_ROUND: Round = {
  ids: QUIZ.map((q) => q.id),
  orders: Object.fromEntries(QUIZ.map((q, i) => [q.id, staticOrder(i)])),
};

export function newRound(size: RoundSize, random: () => number = Math.random): Round {
  const all = shuffle(
    QUIZ.map((q) => q.id),
    random,
  );
  const ids = size === 0 ? all : all.slice(0, size);
  return { ids, orders: Object.fromEntries(ids.map((id) => [id, shuffle([0, 1, 2, 3], random)])) };
}

export type Grade = 'great' | 'good' | 'again';
/** 90 percent and more is great, 70 percent good, below that study again. */
export const grade = (ok: number, total: number): Grade =>
  ok >= total * 0.9 ? 'great' : ok >= total * 0.7 ? 'good' : 'again';
