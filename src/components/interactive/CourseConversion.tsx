import { useState } from 'react';
import { useLang, useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { compassToTrue, norm360, trueToCompass } from '../../lib/nav';
import { formatCourse, formatNumber } from '../../lib/numberFormat';
import { polar } from '../heroes/parts';
import { ArrowMarker } from '../diagrams/Arrow';
import { BoatTop } from '../diagrams/BoatTop';
import { Rich } from '../layout/Rich';

/**
 * Course conversion with a live drawing (prototype kcalc(), lines 1443 to 1486).
 * True, magnetic and compass north and the course drawn from the inputs,
 * arcs labelled PK, MK, KK, variation and deviation exaggerated so they can
 * be told apart (the caption says by how much), steps in both directions.
 * Prerendered with the example KK 120°, deviation +2°, variation +4°.
 */
type Dir = 'k2p' | 'p2k';
const COL = { t: 'var(--ink)', m: '#d32f2f', c: '#1c7a48', k: '#e3a008' };

export function CourseConversion() {
  const lang = useLang();
  const m = useMessages().compass;
  const [dir, setDir] = useState<Dir>('k2p');
  const [input, setInput] = useState('120');
  const [devIn, setDevIn] = useState('2');
  const [varIn, setVarIn] = useState('4');

  const num = (s: string) => Number(s.replace(',', '.')) || 0;
  const x = num(input);
  const dev = num(devIn);
  const va = num(varIn);
  const c = (a: number) => formatCourse(lang, norm360(a));
  const abs = (a: number) => formatNumber(lang, Math.abs(a), 1);
  const signed = (a: number) => `${a >= 0 ? '+' : '−'} ${abs(a)}°`;
  const ew = (a: number) => (a === 0 ? '0°' : fmt(a > 0 ? m.east : m.west, { v: abs(a) }));
  /** A step's result in bold, with the 360° correction spelled out when it crosses north. */
  const res = (raw: number) =>
    raw >= 360 || raw < 0
      ? fmt(raw >= 360 ? m.wrapSub : m.wrapAdd, {
          raw: `${raw < 0 ? '\u2212' : ''}${formatNumber(lang, Math.abs(raw), 1)}°`,
          v: c(raw),
        })
      : `**${c(raw)}**`;

  let given: string;
  let steps: string[];
  let result: string;
  let pk: number;
  let mk: number;
  let kk: number;
  if (dir === 'k2p') {
    ({ kk, mk, pk } = compassToTrue(x, dev, va));
    const vals = {
      kk: c(x),
      mk: c(mk),
      pk: c(pk),
      dev: ew(dev),
      var: ew(va),
      devSigned: signed(dev),
      varSigned: signed(va),
      mkResult: res(x + dev),
      pkResult: res(mk + va),
    };
    given = fmt(m.givenK2p, vals);
    steps = m.stepsK2p.map((s) => fmt(s, vals));
    result = fmt(m.resultK2p, vals);
  } else {
    ({ pk, mk, kk } = trueToCompass(x, va, dev));
    const vals = {
      pk: c(x),
      mk: c(mk),
      kk: c(kk),
      dev: ew(dev),
      var: ew(va),
      devSigned: signed(-dev),
      varSigned: signed(-va),
      mkResult: res(x - va),
      kkResult: res(mk - dev),
    };
    given = fmt(m.givenP2k, vals);
    steps = m.stepsP2k.map((s) => fmt(s, vals));
    result = fmt(m.resultP2k, vals);
  }

  // Drawing: angles exaggerated by k so small corrections are visible.
  const total = Math.abs(va) + Math.abs(dev);
  const k = total > 0 ? Math.min(Math.max(28 / total, 1), 6) : 1;
  const aT = 0;
  const aM = va * k;
  const aC = (va + dev) * k;
  const aK = pk;
  const cx = 255;
  const cy = 244;
  const line = (a: number, r: number, col: string, w: number, marker: string) => {
    const [x2, y2] = polar(cx, cy, r, a);
    return (
      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={col} strokeWidth={w} markerEnd={`url(#${marker})`} />
    );
  };
  const arc = (a1: number, a2: number, r: number, col: string, label: string, dashed = false) => {
    const d = norm360(a2 - a1);
    if (d < 0.01) return null;
    const [x1, y1] = polar(cx, cy, r, a1);
    const [x2, y2] = polar(cx, cy, r, a1 + d);
    const [lx, ly] = polar(cx, cy, r + (label.length > 8 ? -16 : 14), a1 + d / 2);
    return (
      <g key={`${label}-${r}`}>
        <path
          d={`M${x1} ${y1} A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${x2} ${y2}`}
          fill="none"
          stroke={col}
          strokeWidth="2"
          strokeDasharray={dashed ? '4 4' : undefined}
        />
        <text
          x={lx}
          y={ly + 5}
          fill={col}
          textAnchor="middle"
          className="font-grotesk"
          fontSize="16"
          fontWeight="500"
          stroke="var(--ground)"
          strokeWidth="4"
          paintOrder="stroke"
        >
          {label}
        </text>
      </g>
    );
  };
  const legend: [string, string][] = [
    [m.drawing.trueNorth, COL.t],
    [m.drawing.magneticNorth, COL.m],
    [m.drawing.compassNorth, COL.c],
    [m.drawing.course, COL.k],
  ];

  const field = (label: string, value: string, set: (s: string) => void, extra = {}) => (
    <label className="flex flex-col gap-1 text-sm text-muted">
      {label}
      <input
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => set(e.target.value)}
        className="field"
        {...extra}
      />
    </label>
  );

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1 text-sm text-muted">
          {m.direction}
          <select value={dir} onChange={(e) => setDir(e.target.value as Dir)} className="field">
            <option value="k2p">{m.directions.k2p}</option>
            <option value="p2k">{m.directions.p2k}</option>
          </select>
        </label>
        {field(dir === 'k2p' ? m.inputCompass : m.inputTrue, input, setInput, { min: 0, max: 360 })}
        {field(m.deviation, devIn, setDevIn, { step: 0.5 })}
        {field(m.variation, varIn, setVarIn, { step: 0.5 })}
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
        <figure>
          <svg
            viewBox="0 0 520 520"
            role="img"
            aria-label={m.drawing.ariaLabel}
            className="h-auto w-full border border-ink"
          >
            <defs>
              <ArrowMarker id="kc-t" fill={COL.t} size={5} />
              <ArrowMarker id="kc-m" fill={COL.m} size={5} />
              <ArrowMarker id="kc-c" fill={COL.c} size={5} />
              <ArrowMarker id="kc-k" fill={COL.k} size={5} />
            </defs>
            <rect width="520" height="520" fill="var(--ground)" />
            <circle cx={cx} cy={cy} r="232" fill="none" stroke="var(--rule-subtle)" strokeDasharray="2 6" />
            {arc(aT, aK, 190, COL.t, `PK ${c(pk)}`)}
            {arc(aM, aK, 150, COL.m, `MK ${c(mk)}`)}
            {arc(aC, aK, 110, COL.c, `KK ${c(kk)}`)}
            {va !== 0 &&
              (va > 0
                ? arc(aT, aM, 222, COL.m, m.drawing.variation, true)
                : arc(aM, aT, 222, COL.m, m.drawing.variation, true))}
            {dev !== 0 &&
              (dev > 0
                ? arc(aM, aC, 206, COL.c, m.drawing.deviation, true)
                : arc(aC, aM, 206, COL.c, m.drawing.deviation, true))}
            {line(aT, 232, COL.t, 3, 'kc-t')}
            {line(aM, 232, COL.m, 3, 'kc-m')}
            {line(aC, 232, COL.c, 3, 'kc-c')}
            {line(aK, 235, COL.k, 5, 'kc-k')}
            <g className="font-grotesk" fontSize="15" fontWeight="500">
              {legend.map(([t, col], i) => (
                <g key={t}>
                  <line
                    x1={12 + (i % 2) * 250}
                    y1={486 + Math.floor(i / 2) * 22}
                    x2={36 + (i % 2) * 250}
                    y2={486 + Math.floor(i / 2) * 22}
                    stroke={col}
                    strokeWidth="4"
                  />
                  <text x={42 + (i % 2) * 250} y={491 + Math.floor(i / 2) * 22} fill={col}>
                    {t}
                  </text>
                </g>
              ))}
            </g>
            <g transform={`translate(${cx} ${cy}) rotate(${Math.round(aK * 10) / 10}) scale(.9)`}>
              <BoatTop x={0} y={0} />
            </g>
          </svg>
          <figcaption className="mt-3 text-sm text-muted">
            {k > 1.01 ? fmt(m.captionScaled, { k: Math.round(k) }) : m.captionExact}
          </figcaption>
        </figure>
        <div aria-live="polite">
          <p>
            <Rich text={given} />
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            {steps.map((s) => (
              <li key={s}>
                <Rich text={s} />
              </li>
            ))}
          </ol>
          <p className="mt-4 font-grotesk text-2xl font-medium">{result}</p>
          <p className="mt-4 border-l-2 border-ink pl-4 text-sm text-muted">{m.hint}</p>
        </div>
      </div>
    </div>
  );
}
