import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { SCENARIOS, type Scenario, type ScenarioBoat } from '../../data/scenarios';
import { useLang, useMessages } from '../../i18n/context';
import { HTML_LANG } from '../../i18n/lang';
import { fmt } from '../../i18n/format';
import { Rich } from '../layout/Rich';
import { ScenarioScene } from './ScenarioScene';

/**
 * Collision scenario player (prototype SC, scPick, scMove, lines 1804 to 1940).
 * The visitor clicks the boats in the order they pass. A right click shows
 * that boat's track and sails it along. The next boat starts only after the
 * previous one has cleared its track. Wrong clicks show a hint.
 * Keyboard: Tab to a boat, Enter or Space to pick.
 * With reduced motion a boat jumps straight to its end state.
 *
 * The boats are moved by writing their transform attribute directly in an
 * animation frame loop. React never changes those attributes after the first
 * render, and a reset remounts the drawing (runKey), so the two never fight.
 */

const SPEED = 120; // px per second
const SPEED_FACTOR: Partial<Record<ScenarioBoat['kind'], number>> = { fishing: 0.7, large: 0.8 };
const OFFSTAGE = 'translate(-200 -200)';

interface View {
  step: number;
  errors: number;
  moved: number[];
  feedback: string | null;
  done: boolean;
}
const START: View = { step: 0, errors: 0, moved: [], feedback: null, done: false };

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ScenarioPlayer() {
  const lang = useLang();
  const t = useMessages().collisions.examples;
  const [index, setIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [view, setView] = useState<View>(START);

  const scenario = SCENARIOS[index] as Scenario;
  const texts = t.scenarios[scenario.id];

  // Logic state lives in a ref so queued animations and the auto solver read current values.
  const run = useRef({ gen: 0, step: 0, errors: 0, moved: [] as number[], queue: Promise.resolve() });
  const boats = useRef<(SVGGElement | null)[]>([]);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  const reset = useCallback(() => {
    const r = run.current;
    r.gen += 1;
    r.step = 0;
    r.errors = 0;
    r.moved = [];
    r.queue = Promise.resolve();
    setView(START);
    setRunKey((k) => k + 1);
  }, []);

  useEffect(() => () => void (run.current.gen += 1), []);

  /** Sail boat i along its track. Resolves once it has cleared the track, keeps sailing off stage after. */
  const sail = useCallback(
    (i: number, gen: number) =>
      new Promise<void>((cleared) => {
        const el = boats.current[i];
        const path = paths.current[i];
        const b = scenario.boats[i] as ScenarioBoat;
        if (!el || !path || reducedMotion()) {
          el?.setAttribute('transform', OFFSTAGE);
          cleared();
          return;
        }
        const rot = el.querySelector('.sc-rot');
        const length = path.getTotalLength();
        const end = path.getPointAtLength(length);
        const before = path.getPointAtLength(Math.max(length - 3, 0));
        const n = Math.hypot(end.x - before.x, end.y - before.y) || 1;
        const [ux, uy] = [(end.x - before.x) / n, (end.y - before.y) / n];
        const v = SPEED * (SPEED_FACTOR[b.kind] ?? 1);
        const t0 = performance.now();
        let done = false;
        const clear = () => {
          if (!done) {
            done = true;
            cleared();
          }
        };
        const frame = (now: number) => {
          if (gen !== run.current.gen) return clear();
          const d = ((now - t0) / 1000) * v;
          let x: number;
          let y: number;
          let angle: number;
          if (d <= length) {
            const p = path.getPointAtLength(d);
            const q = path.getPointAtLength(Math.min(d + 2, length));
            x = p.x;
            y = p.y;
            const a = (Math.atan2(q.x - p.x, -(q.y - p.y)) * 180) / Math.PI;
            // Turn smoothly from the drawn heading over the first 25 px.
            angle = d < 25 ? b.heading + ((((a - b.heading + 540) % 360) - 180) * d) / 25 : a;
          } else {
            clear();
            x = end.x + ux * (d - length);
            y = end.y + uy * (d - length);
            angle = (Math.atan2(ux, -uy) * 180) / Math.PI;
          }
          el.setAttribute('transform', `translate(${x} ${y})`);
          rot?.setAttribute('transform', `rotate(${angle})`);
          if (x > -90 && x < 810 && y > -90 && y < 510 && d < 1200) requestAnimationFrame(frame);
          else {
            el.setAttribute('transform', OFFSTAGE);
            clear();
          }
        };
        requestAnimationFrame(frame);
      }),
    [scenario],
  );

  /** Pick boat i. Returns a promise that settles when its turn has played out. */
  const pick = useCallback(
    (i: number): Promise<void> => {
      const r = run.current;
      const s = scenario;
      if (r.step >= s.order.length || r.moved.includes(i)) return Promise.resolve();
      if (i !== s.order[r.step]) {
        r.errors += 1;
        const label = (s.boats[i] as ScenarioBoat).label;
        setView((v) => ({
          ...v,
          errors: r.errors,
          feedback: `${fmt(t.notYet, { label })} ${texts.hint ?? t.defaultHint}`,
        }));
        return Promise.resolve();
      }
      r.moved = [...r.moved, i];
      r.step += 1;
      const last = r.step >= s.order.length;
      const gen = r.gen;
      setView((v) => ({ ...v, step: r.step, moved: r.moved, feedback: null }));
      r.queue = r.queue
        .then(() => (gen === r.gen ? sail(i, gen) : undefined))
        .then(() => {
          if (last && gen === r.gen) setView((v) => ({ ...v, done: true }));
        });
      return r.queue;
    },
    [scenario, sail, t, texts],
  );

  const solve = async () => {
    reset();
    // Let the reset render (fresh boats) before sailing.
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    const gen = run.current.gen;
    for (const i of scenario.order) {
      if (gen !== run.current.gen) return;
      await pick(i);
      await new Promise((res) => setTimeout(res, 250));
    }
  };

  const choose = (i: number) => {
    setIndex(i);
    reset();
  };

  const onBoatKey = (i: number) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      void pick(i);
    }
  };

  const prompt =
    view.step === 0
      ? `${texts.question} ${t.firstPrompt}`
      : view.step < scenario.order.length
        ? t.nextPrompt
        : t.allPassed;

  const plural = new Intl.PluralRules(HTML_LANG[lang]).select(view.errors);
  const result =
    view.errors === 0
      ? t.doneClean
      : fmt(t.doneWithErrors[plural === 'one' || plural === 'few' ? plural : 'other'], { n: view.errors });

  return (
    <div className="mt-8">
      <div role="group" aria-label={t.chooseScenario} className="flex flex-wrap gap-2">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => choose(i)}
            className="btn-outline text-left"
          >
            {t.scenarios[s.id].title}
            {s.fromTextbook && <span className="opacity-75"> ({t.textbook})</span>}
          </button>
        ))}
      </div>

      <figure className="mt-6">
        <ScenarioScene
          key={`${scenario.id}-${runKey}`}
          scenario={scenario}
          t={t}
          title={texts.title}
          shownTracks={view.moved}
          trackLabels={texts.trackLabels}
          boatProps={(i) => {
            const b = scenario.boats[i] as ScenarioBoat;
            return {
              ref: (el: SVGGElement | null) => {
                boats.current[i] = el;
              },
              role: 'button',
              tabIndex: view.moved.includes(i) ? -1 : 0,
              'aria-label': `${fmt(t.boat, { label: b.label })} (${t.kinds[b.kind]})`,
              className: 'sc-boat cursor-pointer',
              onClick: () => void pick(i),
              onKeyDown: onBoatKey(i),
            };
          }}
          motionRefs={(i) => (el: SVGPathElement | null) => {
            paths.current[i] = el;
          }}
        />
        <figcaption className="mt-3 text-sm text-muted">{t.legend}</figcaption>
      </figure>

      <p className="mt-6 font-medium">{prompt}</p>
      <p aria-live="polite" className="mt-2 min-h-[1.5em] text-soft">
        {view.feedback}
      </p>

      {view.moved.length > 0 && (
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          {view.moved.map((i, k) => {
            const b = scenario.boats[i] as ScenarioBoat;
            return (
              <li key={b.label}>
                <strong>
                  {b.label} ({t.kinds[b.kind]})
                </strong>
                : {texts.why[k]}
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-outline" onClick={reset}>
          {'↺'} {t.restart}
        </button>
        <button type="button" className="btn-outline" onClick={() => void solve()}>
          {'▶'} {t.showSolution}
        </button>
      </div>

      <div aria-live="polite">
        {view.done && (
          <aside className="my-8 border-l-2 border-ink py-1 pl-6">
            <p className="mb-2 font-medium">{result}</p>
            <p className="mb-2 font-grotesk text-xl font-medium">{texts.answerTitle}</p>
            <ul className="list-disc space-y-2 pl-5 text-soft">
              {texts.answer.map((a) => (
                <li key={a}>
                  <Rich text={a} />
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
