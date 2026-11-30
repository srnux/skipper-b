import type { DayShape, Light } from '../../data/lights';
import { useMessages } from '../../i18n/context';
import { LIGHT_COLOUR, NIGHT, Shape } from './night';

/** Night lights on the left, day shapes on the right, for the light cards. Prototype lightIcon(). */
export function LightIcon({ night, day }: { night: readonly Light[]; day: readonly DayShape[] }) {
  const m = useMessages().lights;
  const n = night.length;
  const gap = Math.min(26, 80 / Math.max(n, 1));
  const y0 = 55 - ((n - 1) * gap) / 2;
  const d0 = 55 - ((day.length - 1) * 28) / 2;
  return (
    <svg viewBox="0 0 140 110" className="h-28 w-auto" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="66" height="110" fill={NIGHT.deep} />
      {night.map((c, i) => {
        const y = y0 + i * gap;
        if (c === 'rg')
          return (
            <g key={i}>
              <circle cx="22" cy={y} r="5" fill={LIGHT_COLOUR.g} />
              <circle cx="44" cy={y} r="5" fill={LIGHT_COLOUR.r} />
            </g>
          );
        return (
          <g key={i}>
            <circle cx="33" cy={y} r="9" fill={LIGHT_COLOUR[c]} opacity=".25" />
            <circle cx="33" cy={y} r="5" fill={LIGHT_COLOUR[c]} />
          </g>
        );
      })}
      <rect x="74" y="0" width="66" height="110" fill="var(--n-sea)" />
      {day.map((t, i) => (
        <Shape key={i} type={t} x={107} y={d0 + i * 28} />
      ))}
      <text x="33" y="104" fontSize="10" textAnchor="middle" fill={NIGHT.muted}>
        {m.night}
      </text>
      <text x="107" y="104" fontSize="10" textAnchor="middle" fill="var(--ink-muted)">
        {m.day}
      </text>
    </svg>
  );
}
