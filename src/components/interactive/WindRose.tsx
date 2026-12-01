import { useEffect, useState } from 'react';
import { FIRST_WIND, WINDS, type WindId } from '../../data/weather';
import { useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { Figure } from '../layout/Figure';

/**
 * The Adriatic wind rose (prototype winds, lines 1487 to 1507). Each wind is
 * a button on the rose. The prerendered page lists every description, after
 * mount only the chosen one is shown, the others stay in the DOM hidden.
 */
const R = 118;
const pos = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: Math.round(Math.sin(a) * r * 10) / 10, y: Math.round(-Math.cos(a) * r * 10) / 10 };
};

export function WindRose() {
  const m = useMessages().weather.rose;
  const [enhanced, setEnhanced] = useState(false);
  const [selected, setSelected] = useState<WindId>(FIRST_WIND);
  useEffect(() => setEnhanced(true), []);

  const ticks = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <Figure caption={m.caption}>
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,22rem)_1fr]">
        <svg
          viewBox="-160 -160 320 320"
          role="group"
          aria-label={m.ariaLabel}
          className="mx-auto h-auto w-full max-w-sm"
        >
          <circle r="150" fill="var(--n-sea)" />
          <circle r="85" fill="none" stroke="var(--n-sea-shallow)" strokeWidth="2" />
          {ticks.map((a) => {
            const inner = pos(a, a % 45 ? 70 : 40);
            const outer = pos(a, 92);
            return (
              <line
                key={a}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--ink)"
                strokeWidth={a % 45 ? 1 : 1.5}
                opacity="0.5"
              />
            );
          })}
          <path d="M0 -60 L9 -9 L0 0 L-9 -9 Z" fill="var(--ink)" />
          <path d="M0 60 L9 9 L0 0 L-9 9 Z" fill="var(--muted)" />
          {WINDS.map((w) => {
            const p = pos(w.from, R);
            const on = enhanced && w.id === selected;
            return (
              <g
                key={w.id}
                role="button"
                tabIndex={0}
                aria-pressed={enhanced ? on : undefined}
                aria-label={fmt(m.button, { name: w.name, direction: m.directions[w.id] })}
                className="wind-button cursor-pointer"
                onClick={() => setSelected(w.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(w.id);
                  }
                }}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="30"
                  fill={on ? 'var(--ink)' : 'var(--ground)'}
                  stroke="var(--ink)"
                />
                <text
                  x={p.x}
                  y={p.y + 5}
                  textAnchor="middle"
                  fontSize={w.name.length > 8 ? 12 : 14}
                  fontWeight="600"
                  fill={on ? 'var(--ground)' : 'var(--ink)'}
                  className="font-grotesk"
                >
                  {w.name}
                </text>
              </g>
            );
          })}
        </svg>
        <div aria-live="polite" className="space-y-6">
          {WINDS.map((w) => (
            <div key={w.id} className={w.id === selected ? '' : enhanced ? 'hidden' : 'no-js'}>
              <h3 className="font-grotesk text-2xl font-medium">{w.name}</h3>
              <p className="label mt-1 text-muted">
                {fmt(m.blowsFrom, {
                  direction: m.directions[w.id],
                  deg: `${String(w.from).padStart(3, '0')}°`,
                })}
              </p>
              <p className="mt-2">{m.descriptions[w.id]}</p>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  );
}
