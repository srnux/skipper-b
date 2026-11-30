import { useMessages } from '../../i18n/context';
import { BoatTop } from './BoatTop';

/** Entering harbour from sea: red marks to port, green to starboard (IALA A). */
const PORT_MARKS = [
  [230, 235],
  [265, 175],
  [295, 122],
] as const;
const STARBOARD_MARKS = [
  [490, 235],
  [455, 175],
  [425, 122],
] as const;

export function HarbourEntry() {
  const m = useMessages().buoyage.harbour;
  // One harbour diagram per page, so a fixed marker id is unique.
  const arrow = 'harbour-entry-arrow';
  return (
    <figure className="my-10">
      <svg
        viewBox="0 0 720 300"
        role="img"
        aria-label={m.ariaLabel}
        className="h-auto w-full border border-ink"
      >
        <defs>
          <marker
            id={arrow}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--n-magenta)" />
          </marker>
        </defs>
        <rect width="720" height="300" fill="var(--n-sea)" />
        <rect width="720" height="40" fill="var(--n-land)" />
        <path d="M0 40 L310 40 L310 64 L0 92 Z" fill="var(--n-land)" stroke="var(--ink)" strokeWidth="1.5" />
        <path
          d="M720 40 L410 40 L410 64 L720 92 Z"
          fill="var(--n-land)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        <text x="360" y="26" textAnchor="middle" className="font-grotesk" fontSize="17" fill="var(--ink)">
          {m.harbour}
        </text>
        {PORT_MARKS.map(([x, y]) => (
          <g key={`p${x}`}>
            <rect x={x - 9} y={y - 22} width="18" height="28" fill="var(--buoy-red)" stroke="var(--ink)" />
            <rect x={x - 6} y={y - 34} width="12" height="10" fill="var(--buoy-red)" />
          </g>
        ))}
        {STARBOARD_MARKS.map(([x, y]) => (
          <g key={`s${x}`}>
            <path
              d={`M${x - 10} ${y + 6} L${x - 7} ${y - 22} L${x + 7} ${y - 22} L${x + 10} ${y + 6} Z`}
              fill="var(--buoy-green)"
              stroke="var(--ink)"
            />
            <path d={`M${x} ${y - 38} L${x + 7} ${y - 26} L${x - 7} ${y - 26} Z`} fill="var(--buoy-green)" />
          </g>
        ))}
        <BoatTop x={360} y={270} />
        <path
          d="M360 240 L360 50"
          stroke="var(--n-magenta)"
          strokeWidth="2.5"
          strokeDasharray="7 5"
          markerEnd={`url(#${arrow})`}
        />
        <g className="font-grotesk" fontSize="17" fontWeight="500">
          <text x="20" y="288" fill="var(--n-port)">
            {m.port}
          </text>
          <text x="700" y="288" textAnchor="end" fill="var(--n-starboard)">
            {m.starboard}
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted">{m.caption}</figcaption>
    </figure>
  );
}
