import { useEffect, useMemo, useRef, useState, type Ref } from 'react';
import { CHARTS, CHART_IDS, RHYTHM_EXAMPLES, type ChartLight } from '../../data/charts';
import { useLang, useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import type { Messages } from '../../i18n/messages';
import { describeLight } from '../../lib/describeLight';
import { formatLight } from '../../lib/formatLight';
import { parseLightCharacter } from '../../lib/lightChar';
import { lightAt, lightSequence, type LightSequence } from '../../lib/lightSequence';
import { formatNumber } from '../../lib/numberFormat';
import { LightStrip } from './LightStrip';
import { LAMP_OFF, LIGHT_HEX, STRIP_DARK } from './lightColours';

/**
 * The light character table and the lamp simulator (prototype KAR, strip(),
 * sched(), explain(), #lampSel, lines 1621 to 1665). The table's ▶ buttons
 * select a rhythm in the simulator. The prerendered lamp shows the first
 * light steadily lit with its whole sequence, the animation starts after
 * mount and stays off with prefers-reduced-motion.
 */

interface Option {
  id: string;
  label: string;
  character: string;
}

export function objectName(m: Messages['chart'], l: ChartLight): string {
  const object = fmt(m.objects[l.kind], { place: l.place ?? '' });
  return l.place && l.kind !== 'named' ? fmt(m.objectWithPlace, { place: l.place, object }) : object;
}

export function LightCharacters() {
  const lang = useLang();
  const m = useMessages().chart;
  const groups = useMemo(() => {
    const charts = CHART_IDS.map((id) => ({
      label: m.charts[id].short,
      options: CHARTS[id].lights.map((l, i): Option => ({
        id: `${id}-${i}`,
        label: `${objectName(m, l)}: ${formatLight(lang, l.character)}`,
        character: l.character,
      })),
    }));
    const table = {
      label: m.lamp.fromTable,
      options: RHYTHM_EXAMPLES.map((r): Option => ({
        id: `rhythm-${r.id}`,
        label: formatLight(lang, r.character),
        character: r.character,
      })),
    };
    return [...charts, table];
  }, [lang, m]);
  const all = groups.flatMap((g) => g.options);
  const [selected, setSelected] = useState(all[0]?.id ?? '');
  const lampRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  const play = (id: string) => {
    setSelected(`rhythm-${id}`);
    lampRef.current?.scrollIntoView({ block: 'center' });
    selectRef.current?.focus({ preventScroll: true });
  };

  const periodLabel = (s: number) => fmt(m.lamp.periodLabel, { s: formatNumber(lang, s) });
  const option = all.find((o) => o.id === selected) ?? all[0];

  return (
    <>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-ink">
              {m.rhythm.headers.map((h) => (
                <th key={h} scope="col" className="label py-2 pr-4 font-normal uppercase text-muted">
                  {h}
                </th>
              ))}
              <td />
            </tr>
          </thead>
          <tbody>
            {RHYTHM_EXAMPLES.map((r) => {
              const seq = lightSequence(parseLightCharacter(r.character));
              const notation = formatLight(lang, r.character);
              return (
                <tr key={r.id} className="border-b border-rule-subtle align-top">
                  <td className="py-3 pr-4">
                    <LightStrip seq={seq} periodLabel={`${formatNumber(lang, seq.period)} s`} />
                  </td>
                  <th scope="row" className="whitespace-nowrap py-3 pr-4 font-grotesk text-lg font-medium">
                    {notation}
                  </th>
                  <td className="py-3 pr-4">{m.rhythm.rows[r.id].description}</td>
                  <td className="py-3 pr-4 text-soft">{m.rhythm.rows[r.id].where}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => play(r.id)}
                      aria-label={fmt(m.rhythm.play, { character: notation })}
                    >
                      {'▶'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {option && (
        <Lamp
          ref={lampRef}
          selectRef={selectRef}
          groups={groups}
          option={option}
          onSelect={setSelected}
          periodLabel={periodLabel}
        />
      )}
    </>
  );
}

function Lamp({
  ref,
  selectRef,
  groups,
  option,
  onSelect,
  periodLabel,
}: {
  ref: Ref<HTMLDivElement>;
  selectRef: Ref<HTMLSelectElement>;
  groups: { label: string; options: Option[] }[];
  option: Option;
  onSelect: (id: string) => void;
  periodLabel: (s: number) => string;
}) {
  const lang = useLang();
  const m = useMessages().chart.lamp;
  const lc = parseLightCharacter(option.character);
  const seq = lightSequence(lc);
  const [reduced, setReduced] = useState(false);
  const bulbRef = useRef<SVGGElement>(null);
  const cursorRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const bulb = bulbRef.current;
    const cursor = cursorRef.current;
    if (!bulb || !cursor) return;
    const t0 = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = ((now - t0) / 1000) % seq.period;
      const s = lightAt(seq, t);
      paintBulb(bulb, s.on && s.colour ? LIGHT_HEX[s.colour] : null);
      const x = String(Math.round((10 + (t * 500) / seq.period) * 10) / 10);
      cursor.setAttribute('x1', x);
      cursor.setAttribute('x2', x);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      paintBulb(bulb, firstColour(seq));
      cursor.setAttribute('x1', '10');
      cursor.setAttribute('x2', '10');
    };
    // seq is derived from option.id, which is the real dependency.
  }, [option.id, reduced]);

  const k = 500 / seq.period;
  let x = 0;
  const bars = seq.segments.map((s, i) => {
    const bar =
      s.on && s.colour ? (
        <rect
          key={i}
          x={r2(10 + x * k)}
          y="8"
          width={r2(Math.max(s.seconds * k - 0.8, 2))}
          height="16"
          fill={LIGHT_HEX[s.colour]}
        />
      ) : null;
    x += s.seconds;
    return bar;
  });
  const lit = firstColour(seq);

  return (
    <div ref={ref} className="my-8 grid gap-6 border border-ink p-6 md:grid-cols-[auto_1fr] md:items-center">
      <svg viewBox="0 0 120 120" className="mx-auto h-28 w-28 border border-ink" aria-hidden="true">
        <rect width="120" height="120" fill={STRIP_DARK} />
        <g ref={bulbRef} fill={lit ?? LAMP_OFF}>
          <circle cx="60" cy="60" r="48" opacity={lit ? 0.3 : 0} data-halo="" />
          <circle cx="60" cy="60" r="28" />
        </g>
      </svg>
      <div>
        <label htmlFor="lamp-select" className="label block text-muted">
          {m.select}
        </label>
        <select
          id="lamp-select"
          ref={selectRef}
          className="field mt-2 w-full max-w-xl"
          value={option.id}
          onChange={(e) => onSelect(e.target.value)}
        >
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <p className="mt-3" aria-live="polite">
          <span className="font-grotesk text-lg font-medium">{formatLight(lang, option.character)}</span>
          {': '}
          {describeLight(lang, lc, m)}.
        </p>
        <svg viewBox="0 0 520 46" className="mt-3 h-auto w-full max-w-xl" aria-hidden="true">
          <rect x="10" y="8" width="500" height="16" fill={STRIP_DARK} />
          {bars}
          <line
            ref={cursorRef}
            x1="10"
            y1="4"
            x2="10"
            y2="28"
            stroke="currentColor"
            strokeWidth="2"
            className={reduced ? 'hidden' : ''}
          />
          <text x="10" y="42" fontSize="11" fill="currentColor">
            {m.start}
          </text>
          <text x="510" y="42" fontSize="11" fill="currentColor" textAnchor="end">
            {periodLabel(seq.period)}
          </text>
        </svg>
        {reduced && <p className="mt-2 text-sm text-muted">{m.staticNote}</p>}
      </div>
    </div>
  );
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function firstColour(seq: LightSequence): string | null {
  const s = seq.segments.find((x) => x.on && x.colour);
  return s?.colour ? LIGHT_HEX[s.colour] : null;
}

/** Lamp on in a colour, or off. */
function paintBulb(el: SVGGElement, colour: string | null) {
  el.setAttribute('fill', colour ?? LAMP_OFF);
  el.querySelector('[data-halo]')?.setAttribute('opacity', colour ? '0.3' : '0');
}
