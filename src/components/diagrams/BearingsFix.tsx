import { fmt } from '../../i18n/format';
import { useMessages } from '../../i18n/context';
import { norm360 } from '../../lib/nav';

/**
 * Position from two bearings (prototype lines 914 to 925). Both lines are
 * drawn through the fix and the bearing labels are computed from the drawing,
 * so the numbers match the picture.
 */
const FIX = { x: 377, y: 232 };
const MARKS = [
  { x: 190, y: 78, label: { x: 40, y: 122 }, bearing: { x: 165, y: 190 } },
  { x: 560, y: 68, label: { x: 585, y: 110 }, bearing: { x: 490, y: 190 } },
];

export function BearingsFix() {
  const m = useMessages().chart.bearings;
  const r1 = (n: number) => Math.round(n * 10) / 10;
  return (
    <svg
      viewBox="0 0 720 300"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="300" fill="var(--n-sea)" />
      <path
        d="M0 0 L720 0 L720 60 C600 90 520 40 430 70 C330 100 260 50 160 80 C90 100 40 70 0 90 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
      />
      {MARKS.map((mk, i) => {
        // Bearing measured from the boat to the lighthouse, drawn from the lighthouse out to sea.
        const deg = Math.round(norm360((Math.atan2(mk.x - FIX.x, FIX.y - mk.y) * 180) / Math.PI));
        const t = 1.3;
        return (
          <g key={i}>
            <line
              x1={mk.x}
              y1={mk.y}
              x2={r1(mk.x + (FIX.x - mk.x) * t)}
              y2={r1(mk.y + (FIX.y - mk.y) * t)}
              stroke="var(--ink)"
              strokeWidth="2"
            />
            <circle cx={mk.x} cy={mk.y} r="7" fill="var(--n-magenta)" />
            <g className="font-grotesk" fontSize="17" fill="var(--ink)">
              <text x={mk.label.x} y={mk.label.y}>
                {fmt(m.lighthouse, { n: i + 1 })}
              </text>
              <text x={mk.bearing.x} y={mk.bearing.y}>
                {fmt(m.bearing, { deg: `${String(deg).padStart(3, '0')}°` })}
              </text>
            </g>
          </g>
        );
      })}
      <circle cx={FIX.x} cy={FIX.y} r="9" fill="none" stroke="var(--n-port)" strokeWidth="3" />
      <text x={FIX.x + 16} y={FIX.y + 8} className="font-grotesk" fontSize="17" fill="var(--ink)">
        {m.position}
      </text>
    </svg>
  );
}
