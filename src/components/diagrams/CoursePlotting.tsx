import { useMessages } from '../../i18n/context';
import { norm360 } from '../../lib/nav';

/**
 * Transferring a course line to the compass rose with a parallel rule
 * (prototype lines 868 to 884). The course label is computed from the
 * drawn line, so picture and number always agree.
 */
const A = { x: 90, y: 230 };
const B = { x: 330, y: 310 };
const ROSE = { x: 565, y: 200, r: 105 };
/** The parallel rule, halfway between the course line and the rose. */
const RULER = { x: 265, y: 205 };

export function CoursePlotting() {
  const m = useMessages().chart.plotting;
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const course = Math.round(norm360((Math.atan2(dx, -dy) * 180) / Math.PI));
  const len = Math.hypot(dx, dy);
  const end = { x: ROSE.x + (dx / len) * ROSE.r, y: ROSE.y + (dy / len) * ROSE.r };
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const r1 = (n: number) => Math.round(n * 10) / 10;
  return (
    <svg
      viewBox="0 0 720 340"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="340" fill="var(--n-sea)" />
      <path
        d="M0 0 L250 0 C230 50 170 70 120 110 C80 140 30 130 0 150 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
      />
      <g transform={`translate(${ROSE.x} ${ROSE.y})`} stroke="var(--n-magenta)" fill="none">
        <circle r={ROSE.r} strokeWidth="1.5" />
        <circle r={ROSE.r - 16} strokeDasharray="1 5" />
        <line x1="0" y1={-ROSE.r - 8} x2="0" y2={ROSE.r + 8} />
        <line x1={-ROSE.r - 8} y1="0" x2={ROSE.r + 8} y2="0" />
        <g className="font-grotesk" fontSize="14" fill="var(--n-magenta)" stroke="none" textAnchor="middle">
          <text y={-ROSE.r - 12}>000°</text>
          <text x={ROSE.r + 32} y="5">
            090°
          </text>
          <text y={ROSE.r + 26}>180°</text>
          <text x={-ROSE.r - 32} y="5">
            270°
          </text>
        </g>
      </g>
      <g transform={`translate(${RULER.x} ${RULER.y}) rotate(${r1(angle)})`}>
        <rect
          x="-150"
          y="-10"
          width="300"
          height="20"
          fill="var(--n-yellow)"
          opacity="0.75"
          stroke="var(--ink)"
        />
        <rect
          x="-150"
          y="22"
          width="300"
          height="20"
          fill="var(--n-yellow)"
          opacity="0.75"
          stroke="var(--ink)"
        />
      </g>
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="var(--ink)" strokeWidth="2.5" />
      <line
        x1={ROSE.x}
        y1={ROSE.y}
        x2={r1(end.x)}
        y2={r1(end.y)}
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeDasharray="7 5"
      />
      <circle cx={A.x} cy={A.y} r="6" fill="var(--ink)" />
      <circle cx={B.x} cy={B.y} r="6" fill="var(--ink)" />
      <g className="font-grotesk" fill="var(--ink)">
        <text x={A.x - 50} y={A.y - 14} fontSize="17">
          {m.start}
        </text>
        <text x={B.x - 30} y={B.y + 24} fontSize="17">
          {m.end}
        </text>
        <text x={r1(end.x) + 6} y={r1(end.y) + 22} fontSize="18" fontWeight="700">
          {String(course).padStart(3, '0')}°
        </text>
        <text x="290" y="30" fontSize="14">
          {m.ruler[0]}
        </text>
        <text x="290" y="48" fontSize="14">
          {m.ruler[1]}
        </text>
      </g>
    </svg>
  );
}
