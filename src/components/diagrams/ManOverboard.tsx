import { useMessages } from '../../i18n/context';
import { ArrowMarker } from './Arrow';
import { BoatTop } from './BoatTop';

/**
 * Man overboard manoeuvre (prototype lines 1035 to 1045, redrawn so it shows
 * DOMAIN_RULES): the wind comes from the east, the boat turns towards the side
 * the person fell from, runs back downwind and approaches heading east, into
 * the wind, with the person at the bow.
 */
export function ManOverboard() {
  const m = useMessages().safety.overboard;
  return (
    <svg
      viewBox="0 0 720 280"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <defs>
        <ArrowMarker id="mob-track" fill="var(--n-magenta)" size={7} />
        <ArrowMarker id="mob-wind" fill="var(--ink)" />
      </defs>
      <rect width="720" height="280" fill="var(--n-sea)" />
      <path
        d="M110 220 L340 220 C430 220 440 90 350 90 L170 90 C90 90 80 160 150 160 L222 160"
        fill="none"
        stroke="var(--n-magenta)"
        strokeWidth="2.5"
        strokeDasharray="7 5"
        markerEnd="url(#mob-track)"
      />
      <BoatTop x={90} y={220} rotate={90} />
      <g transform="translate(262 160)">
        <circle r="16" fill="none" stroke="var(--n-port)" strokeWidth="6" />
        <circle r="6" fill="var(--ink)" />
      </g>
      <g stroke="var(--ink)" strokeWidth="2">
        <line x1="680" y1="40" x2="600" y2="40" markerEnd="url(#mob-wind)" />
        <line x1="680" y1="58" x2="620" y2="58" markerEnd="url(#mob-wind)" />
      </g>
      <g className="font-grotesk" fontSize="16" fill="var(--ink)">
        <text x="610" y="84">
          {m.wind}
        </text>
        <text x="235" y="200">
          {m.person}
        </text>
        <text x="440" y="160">
          {m.turn}
        </text>
        <text x="160" y="40">
          {m.approach[0]}
        </text>
        <text x="160" y="58">
          {m.approach[1]}
        </text>
      </g>
    </svg>
  );
}
