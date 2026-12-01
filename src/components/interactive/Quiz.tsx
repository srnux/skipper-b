import { useEffect, useMemo, useState } from 'react';
import { QUIZ, ROUND_SIZES, type QuizId, type RoundSize } from '../../data/quiz';
import { ROUTES, type TopicId } from '../../routes';
import { useLang, useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { routePath } from '../../i18n/paths';
import { grade, newRound, quizValues, STATIC_ROUND, type Round } from '../../lib/quiz';
import { formatNumber } from '../../lib/numberFormat';
import { useCurrentYear } from '../../lib/year';
import { ExamBadge } from '../layout/ExamBadge';

/**
 * The review quiz (prototype quiz(), lines 1561 to 1580). The prerendered
 * page lists all 49 questions in a fixed order, each with its solution in a
 * <details>. After mount a random round of 10, 20 or all questions replaces
 * it, answers are shuffled, the solution shows after answering.
 */
const SIZE_KEY = 'skipper-quiz-size';
const TOPIC = Object.fromEntries(QUIZ.map((q) => [q.id, q])) as Record<
  QuizId,
  { id: QuizId; topic: TopicId; asked?: true }
>;

export function Quiz() {
  const lang = useLang();
  const m = useMessages();
  const qm = m.quiz;
  const year = useCurrentYear();
  const values = useMemo(() => quizValues(lang, year, qm), [lang, year, qm]);
  const [enhanced, setEnhanced] = useState(false);
  const [size, setSize] = useState<RoundSize>(10);
  const [round, setRound] = useState<Round>(STATIC_ROUND);
  const [chosen, setChosen] = useState<Partial<Record<QuizId, number>>>({});

  useEffect(() => {
    let stored: RoundSize = 10;
    try {
      const v = Number(localStorage.getItem(SIZE_KEY));
      if ((ROUND_SIZES as readonly number[]).includes(v) && localStorage.getItem(SIZE_KEY) !== null)
        stored = v as RoundSize;
    } catch {
      // Storage blocked: keep the default.
    }
    setSize(stored);
    setRound(newRound(stored));
    setEnhanced(true);
  }, []);

  const start = (s: RoundSize) => {
    setSize(s);
    setRound(newRound(s));
    setChosen({});
    try {
      localStorage.setItem(SIZE_KEY, String(s));
    } catch {
      // Not remembered, the round still works.
    }
  };

  const answered = round.ids.filter((id) => chosen[id] !== undefined);
  const ok = answered.filter((id) => chosen[id] === 0).length;
  const total = round.ids.length;
  const done = enhanced && answered.length === total;
  const sizeLabel = (s: RoundSize) =>
    s === 10 ? qm.sizes.ten : s === 20 ? qm.sizes.twenty : fmt(qm.sizes.all, { n: QUIZ.length });

  const pageOf = (topic: TopicId) => {
    const r = ROUTES.find((x) => (x.topics as readonly TopicId[]).includes(topic));
    if (!r) return null;
    return {
      href: `${routePath(lang, r.id)}${r.topics.length > 1 ? `#${topic}` : ''}`,
      title: m.routes[r.id].title,
    };
  };

  return (
    <div>
      <div className="js-only my-8 flex flex-wrap items-end gap-4">
        <div role="group" aria-label={qm.roundSize}>
          <p className="label mb-2 text-muted">{qm.roundSize}</p>
          <div className="flex flex-wrap">
            {ROUND_SIZES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => start(s)}
                className="-ml-px border border-ink px-3 py-2 first:ml-0 hover:bg-ink hover:text-ground aria-pressed:bg-ink aria-pressed:text-ground"
              >
                {sizeLabel(s)}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="btn-outline" onClick={() => start(size)}>
          {qm.newRound}
        </button>
      </div>

      <p className="js-only label border-y border-ink py-2" aria-live="polite">
        {fmt(qm.score, { ok, answered: answered.length, total })}
      </p>
      <p className="no-js my-6 text-sm text-muted">{qm.staticNote}</p>

      <ol className="mt-6 space-y-10">
        {round.ids.map((id, i) => {
          const q = qm.questions[id];
          const meta = TOPIC[id];
          const pick = chosen[id];
          const order = round.orders[id] ?? [0, 1, 2, 3];
          const page = pageOf(meta.topic);
          const answer = (k: number) => fmt(q.answers[k] as string, values);
          return (
            <li
              key={id}
              className={`border-t border-rule-subtle pt-6 ${!enhanced && i >= 10 ? 'no-js' : ''}`}
            >
              <p className="font-grotesk text-xl font-medium">
                {i + 1}. {fmt(q.question, values)}
                {meta.asked && <ExamBadge />}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {order.map((k) => {
                  const isRight = pick !== undefined && k === 0;
                  const isWrongPick = pick === k && k !== 0;
                  return (
                    <button
                      key={k}
                      type="button"
                      disabled={pick !== undefined}
                      onClick={() => setChosen((c) => ({ ...c, [id]: k }))}
                      className={`border border-ink px-4 py-3 text-left transition-colors duration-150 ${
                        isRight
                          ? 'bg-ink text-ground'
                          : isWrongPick
                            ? 'line-through decoration-2'
                            : pick === undefined
                              ? 'hover:bg-ink hover:text-ground'
                              : 'text-muted'
                      }`}
                    >
                      {isRight && <span aria-hidden="true">{'✓ '}</span>}
                      {isWrongPick && <span aria-hidden="true">{'✗ '}</span>}
                      {answer(k)}
                    </button>
                  );
                })}
              </div>
              {pick !== undefined && (
                <div className="mt-4" role="status">
                  <p>
                    <strong>{pick === 0 ? qm.correct : qm.wrong}</strong> {fmt(q.explanation, values)}
                  </p>
                  {page && (
                    <a href={page.href} className="mt-2 inline-block underline hover:no-underline">
                      {fmt(qm.more, { page: page.title })} {'→'}
                    </a>
                  )}
                </div>
              )}
              <details className={`mt-4 ${enhanced ? 'hidden' : 'no-js'}`}>
                <summary className="cursor-pointer text-sm underline">{qm.showAnswer}</summary>
                <p className="mt-2">
                  <strong>{qm.rightAnswer}:</strong> {answer(0)}. {fmt(q.explanation, values)}
                </p>
              </details>
            </li>
          );
        })}
      </ol>

      {done && (
        <div className="mt-12 border border-ink p-6" role="status">
          <p className="font-grotesk text-3xl">
            {fmt(qm.result, { ok, total, percent: formatNumber(lang, Math.round((ok / total) * 100)) })}
          </p>
          <p className="mt-2 text-soft">{qm.resultNotes[grade(ok, total)]}</p>
          <button type="button" className="btn-outline mt-4" onClick={() => start(size)}>
            {qm.newRound}
          </button>
        </div>
      )}
    </div>
  );
}
