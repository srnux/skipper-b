import { useMessages } from '../../i18n/context';

/** A simplified chart excerpt: soundings, isobaths, rock, wreck, lighthouse. Prototype lines 725 to 741. */
export function ChartExcerpt() {
  const m = useMessages().navigation.chart;
  return (
    <svg
      viewBox="0 0 720 300"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="300" fill="var(--ground)" />
      <rect x="40" y="10" width="640" height="260" fill="var(--n-sea)" stroke="var(--ink)" />
      <path
        d="M40 10 L330 10 C310 60 250 80 200 120 C150 160 80 150 40 180 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d="M40 210 C120 180 200 190 250 150 C300 110 350 60 380 10"
        fill="none"
        stroke="var(--n-sea-shallow)"
        strokeWidth="2"
      />
      <path
        d="M520 150 C540 120 600 120 610 150 C620 180 560 195 520 150 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d="M500 150 C520 100 620 100 630 150 C640 200 540 215 500 150 Z"
        fill="none"
        stroke="var(--n-sea-shallow)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <g className="font-grotesk" fontStyle="italic" fontSize="15" fill="var(--ink)">
        <text x="230" y="195">
          12
        </text>
        <text x="330" y="160">
          27
        </text>
        <text x="420" y="230">
          38
        </text>
        <text x="450" y="90">
          31
        </text>
        <text x="150" y="240">
          18
        </text>
        <text x="640" y="230">
          45
        </text>
      </g>
      <g transform="translate(400 120)" stroke="var(--ink)" strokeWidth="2">
        <line x1="-7" y1="0" x2="7" y2="0" />
        <line x1="0" y1="-7" x2="0" y2="7" />
        <line x1="-5" y1="-5" x2="5" y2="5" />
        <line x1="-5" y1="5" x2="5" y2="-5" />
      </g>
      <g transform="translate(300 230)" stroke="var(--ink)" strokeWidth="2" fill="none">
        <line x1="-14" y1="0" x2="14" y2="0" />
        <line x1="-6" y1="-6" x2="-6" y2="6" />
        <line x1="6" y1="-6" x2="6" y2="6" />
        <line x1="0" y1="-8" x2="0" y2="8" />
      </g>
      <g transform="translate(565 140)">
        <path d="M0 0 L46 -40 A62 62 0 0 1 60 -10 Z" fill="var(--n-magenta)" opacity=".4" />
        <circle r="6" fill="var(--n-magenta)" />
      </g>
      <g className="font-grotesk" fontSize="15" fill="var(--ink)">
        <text x="412" y="116">
          {m.rock}
        </text>
        <text x="318" y="250">
          {m.wreck}
        </text>
        <text x="575" y="103" fill="var(--n-magenta)">
          {m.lighthouse}
        </text>
        <text x="70" y="226">
          {m.isobath}
        </text>
        <text x="160" y="258">
          {m.depths}
        </text>
      </g>
      <text x="40" y="292" fontSize="13" fill="var(--ink-muted)">
        {m.note}
      </text>
    </svg>
  );
}
