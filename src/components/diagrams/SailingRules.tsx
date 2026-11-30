import { useMessages } from '../../i18n/context';
import { ArrowMarker } from './Arrow';

/** Two sailing vessels: different tacks and same tack. Prototype lines 503 to 526. */
function SailBoat({ x, y, rotate, sailSide }: { x: number; y: number; rotate: number; sailSide: 1 | -1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M0 -26 C10 -14 11 6 9 22 L-9 22 C-11 6 -10 -14 0 -26 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <circle cx="0" cy="-8" r="2.5" fill="var(--ink)" />
      {/* Main sail: on the leeward side. */}
      <path
        d={`M0 -8 Q ${14 * sailSide} 2 ${16 * sailSide} 18`}
        fill="none"
        stroke="var(--n-magenta)"
        strokeWidth="3"
      />
    </g>
  );
}

export function SailingRules() {
  const m = useMessages().collisions.sailing;
  return (
    <svg
      viewBox="0 0 720 330"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <defs>
        <ArrowMarker id="sailing-wind" fill="var(--ink)" size={7} />
      </defs>
      <rect width="720" height="330" fill="var(--n-sea)" />
      <line x1="360" y1="10" x2="360" y2="320" stroke="var(--ink)" strokeWidth="1" opacity=".4" />
      <g stroke="var(--ink)" strokeWidth="2">
        <line x1="180" y1="30" x2="180" y2="72" markerEnd="url(#sailing-wind)" />
        <line x1="540" y1="30" x2="540" y2="72" markerEnd="url(#sailing-wind)" />
      </g>
      <g className="font-grotesk" fontSize="15" fill="var(--ink)">
        <text x="190" y="50">
          {m.wind}
        </text>
        <text x="550" y="50">
          {m.wind}
        </text>
      </g>
      <SailBoat x={90} y={170} rotate={90} sailSide={1} />
      <SailBoat x={275} y={205} rotate={-90} sailSide={-1} />
      <path d="M120 170 L215 190" stroke="var(--ink-muted)" strokeDasharray="4 4" />
      <path d="M245 205 L150 185" stroke="var(--ink-muted)" strokeDasharray="4 4" />
      <g className="font-grotesk" fontSize="16" fill="var(--ink)">
        <text x="20" y="100" fontWeight="500" fill="var(--n-port)">
          {m.portTack[0]}
        </text>
        <text x="20" y="118">
          {m.portTack[1]}
        </text>
        <text x="190" y="250" fontWeight="500" fill="var(--n-starboard)">
          {m.starboardTack[0]}
        </text>
        <text x="190" y="268">
          {m.starboardTack[1]}
        </text>
        <text x="20" y="310" fontSize="18" fontWeight="500">
          {m.differentTacks}
        </text>
      </g>
      <SailBoat x={460} y={130} rotate={90} sailSide={1} />
      <SailBoat x={520} y={220} rotate={80} sailSide={1} />
      <g className="font-grotesk" fontSize="16" fill="var(--ink)">
        <text x="495" y="108" fontWeight="500" fill="var(--n-port)">
          {m.windward[0]}
        </text>
        <text x="495" y="126">
          {m.windward[1]}
        </text>
        <text x="550" y="250" fontWeight="500" fill="var(--n-starboard)">
          {m.leeward[0]}
        </text>
        <text x="550" y="268">
          {m.leeward[1]}
        </text>
        <text x="380" y="310" fontSize="18" fontWeight="500">
          {m.sameTack}
        </text>
      </g>
    </svg>
  );
}
