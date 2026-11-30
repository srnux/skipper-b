import { useMessages } from '../../i18n/context';

/** Latitude and longitude on the globe. Prototype lines 691 to 714. */
export function Globe() {
  const m = useMessages().navigation.globe;
  const block = (y: number, [title, a, b]: [string, string, string]) => (
    <g>
      <text x="420" y={y} fontWeight="600">
        {title}
      </text>
      <text x="420" y={y + 22}>
        {a}
      </text>
      <text x="420" y={y + 42}>
        {b}
      </text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 760 330"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="760" height="330" fill="var(--ground)" />
      <g transform="translate(180 165)" fill="none" stroke="var(--ink)">
        <circle r="130" fill="var(--n-sea)" strokeWidth="2" />
        <ellipse rx="130" ry="30" strokeWidth="2" />
        <ellipse rx="130" ry="30" transform="translate(0 -70) scale(.76)" strokeDasharray="4 4" />
        <ellipse rx="45" ry="130" strokeWidth="1.5" />
        <line x1="0" y1="-130" x2="0" y2="130" strokeWidth="1.5" />
        <circle cx="66" cy="-62" r="6" fill="var(--n-magenta)" stroke="none" />
        <path d="M0 0 L66 -62" stroke="var(--n-magenta)" strokeDasharray="3 3" />
      </g>
      <g className="font-grotesk" fontSize="15" fill="var(--ink)">
        <text x="316" y="170">
          {m.equator}
        </text>
        <text x="140" y="22">
          {m.pole}
        </text>
        <text x="40" y="318">
          {m.meridian}
        </text>
        <text x="255" y="95" fill="var(--n-magenta)">
          {m.position}
        </text>
      </g>
      <g fontSize="14" fill="var(--ink)">
        {block(60, m.latitude)}
        {block(150, m.longitude)}
        {block(240, m.notation)}
      </g>
    </svg>
  );
}
