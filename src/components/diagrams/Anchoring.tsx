import { useMessages } from '../../i18n/context';
import { ArrowMarker } from './Arrow';

/**
 * Anchoring scope (prototype lines 1078 to 1092, redrawn): the boat lies bow
 * to the wind and the anchor holds on the bottom upwind, ahead of the bow.
 * The prototype had the anchor downwind of the boat.
 */
export function Anchoring() {
  const m = useMessages().seamanship.anchoring;
  return (
    <svg
      viewBox="0 0 720 300"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <defs>
        <ArrowMarker id="anchor-depth" fill="var(--n-magenta)" />
        <ArrowMarker id="anchor-wind" fill="var(--ink)" />
      </defs>
      <rect width="720" height="300" fill="var(--ground)" />
      <rect y="90" width="720" height="210" fill="var(--n-sea)" />
      <line x1="0" y1="90" x2="720" y2="90" stroke="var(--n-sea-shallow)" strokeWidth="3" />
      <path d="M0 255 C320 245 520 255 720 250 L720 300 L0 300 Z" fill="var(--n-land)" />
      {/* Hull, bow to the right, into the wind. */}
      <path
        d="M60 60 L190 60 L200 52 C190 85 175 100 140 104 L85 104 C70 100 62 90 60 75 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <path
        d="M192 70 C260 150 440 236 556 248"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeDasharray="2 3"
      />
      <g transform="translate(580 248)" stroke="var(--ink)" strokeWidth="3" fill="none">
        {/* Anchor lying on its side: ring, shank, stock, and the arms curving back from the crown. */}
        <circle cx="-28" cy="0" r="4" />
        <path d="M-24 0 L14 0 M-16 -8 L-16 8" />
        <path d="M0 -14 Q14 -12 14 0 Q14 12 0 14" />
      </g>
      <line
        x1="650"
        y1="92"
        x2="650"
        y2="246"
        stroke="var(--n-magenta)"
        strokeWidth="2"
        markerEnd="url(#anchor-depth)"
      />
      <line
        x1="700"
        y1="32"
        x2="600"
        y2="32"
        stroke="var(--ink)"
        strokeWidth="2"
        markerEnd="url(#anchor-wind)"
      />
      <g className="font-grotesk" fill="var(--ink)">
        <text x="535" y="37" fontSize="15">
          {m.wind}
        </text>
        <text x="642" y="175" fontSize="16" textAnchor="end">
          {m.depth}
        </text>
        <text x="40" y="160" fontSize="17">
          {m.chain}
        </text>
        <text x="40" y="180" fontSize="14">
          {m.rope}
        </text>
        <text x="110" y="284" fontSize="16">
          {m.bottom}
        </text>
      </g>
    </svg>
  );
}
