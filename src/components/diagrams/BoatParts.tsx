import { useMessages } from '../../i18n/context';

const svgClass = 'h-auto w-full border border-ink';

/** Boat from above: bow, stern, port and starboard sides. Prototype lines 297 to 315. */
export function BoatTopView() {
  const m = useMessages().boatAndRules.boat.top;
  const arrow = 'boat-top-arrow';
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label={m.ariaLabel} className={svgClass}>
      <defs>
        <marker
          id={arrow}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)" />
        </marker>
      </defs>
      <rect width="760" height="300" fill="var(--n-sea)" />
      <path
        d="M120 150 C120 100 160 95 230 92 L470 92 C560 95 620 120 650 150 C620 180 560 205 470 208 L230 208 C160 205 120 200 120 150 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <rect
        x="300"
        y="118"
        width="120"
        height="64"
        fill="var(--rule-subtle)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <line x1="120" y1="150" x2="650" y2="150" stroke="var(--ink-muted)" strokeDasharray="4 5" />
      <path d="M120 92 L120 208" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="560" cy="112" r="7" fill="var(--n-port)" />
      <circle cx="560" cy="188" r="7" fill="var(--n-starboard)" />
      <g className="font-grotesk" fontSize="20" fill="var(--ink)">
        <text x="656" y="140">
          {m.bow}
        </text>
        <text x="20" y="145">
          {m.stern}
        </text>
        <text x="300" y="60" fill="var(--n-port)" fontWeight="500">
          {m.port}
        </text>
        <text x="300" y="250" fill="var(--n-starboard)" fontWeight="500">
          {m.starboard}
        </text>
        <text x="318" y="140" fontSize="16">
          {m.cockpit}
        </text>
        <text x="440" y="143" fontSize="14" fill="var(--ink-muted)">
          {m.centreline}
        </text>
      </g>
      <path d="M690 270 L740 270" stroke="var(--ink)" strokeWidth="2" markerEnd={`url(#${arrow})`} />
      <text x="680" y="275" textAnchor="end" className="font-grotesk" fontSize="14" fill="var(--ink-muted)">
        {m.direction}
      </text>
    </svg>
  );
}

/** Boat from the side: hull, draught, freeboard, keel, rudder, propeller. Prototype lines 318 to 337. */
export function BoatSideView() {
  const m = useMessages().boatAndRules.boat.side;
  return (
    <svg viewBox="0 0 790 300" role="img" aria-label={m.ariaLabel} className={svgClass}>
      <rect width="790" height="300" fill="var(--ground)" />
      <rect y="170" width="790" height="130" fill="var(--n-sea)" />
      <line x1="0" y1="170" x2="790" y2="170" stroke="var(--n-sea-shallow)" strokeWidth="3" />
      <path
        d="M110 110 L600 110 L660 100 C640 160 610 200 540 210 L170 210 C140 205 120 190 110 150 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <path d="M170 210 L540 210 L520 222 L190 222 Z" fill="var(--ink)" />
      <rect
        x="300"
        y="72"
        width="150"
        height="38"
        fill="var(--rule-subtle)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d="M140 205 L140 245 L118 245 L118 212"
        fill="var(--ink-muted)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <g transform="translate(170 232)">
        <ellipse rx="6" ry="16" fill="var(--ink)" />
        <line x1="6" y1="0" x2="40" y2="-12" stroke="var(--ink)" strokeWidth="3" />
      </g>
      <line x1="680" y1="100" x2="680" y2="170" stroke="var(--n-magenta)" strokeWidth="2" />
      <line x1="680" y1="170" x2="680" y2="222" stroke="var(--n-port)" strokeWidth="2" />
      <g className="font-grotesk" fontSize="18" fill="var(--ink)">
        <text x="560" y="95">
          {m.deck}
        </text>
        <text x="350" y="64">
          {m.cabin}
        </text>
        <text x="340" y="160">
          {m.hull}
        </text>
        <text x="300" y="245">
          {m.keel}
        </text>
        <text x="20" y="275">
          {m.rudder}
        </text>
        <text x="185" y="275">
          {m.propeller}
        </text>
        <text x="688" y="140" fill="var(--n-magenta)">
          {m.freeboard}
        </text>
        <text x="688" y="202" fill="var(--n-port)">
          {m.draught}
        </text>
        <text x="14" y="164" fontSize="15" fill="var(--ink-muted)">
          {m.waterline}
        </text>
      </g>
    </svg>
  );
}
