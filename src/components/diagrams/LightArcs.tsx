import { ARCS } from '../../data/lights';
import { useMessages } from '../../i18n/context';
import { polar, sectorPath } from '../heroes/parts';
import { LIGHT_COLOUR, NIGHT } from './night';

/** Light sectors of a power-driven vessel from above, computed from ARCS. Prototype lines 1190 to 1199. */
export function LightArcs() {
  const m = useMessages().lights.arcs;
  const cx = 360;
  const cy = 200;
  const half = ARCS.masthead / 2;
  const label = (deg: number, r: number, text: string, fill: string) => {
    const [x, y] = polar(cx, cy, r, deg);
    return (
      <text x={x} y={y} textAnchor="middle" fill={fill}>
        {text}
      </text>
    );
  };
  return (
    <svg
      viewBox="0 0 720 380"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="380" fill={NIGHT.sky} />
      <path
        d={sectorPath(cx, cy, 165, -half, half)}
        fill={LIGHT_COLOUR.w}
        opacity=".18"
        stroke={LIGHT_COLOUR.w}
        strokeWidth="1.5"
      />
      <path d={sectorPath(cx, cy, 115, 0, ARCS.sidelight)} fill={LIGHT_COLOUR.g} opacity=".45" />
      <path d={sectorPath(cx, cy, 115, -ARCS.sidelight, 0)} fill={LIGHT_COLOUR.r} opacity=".45" />
      <path d={sectorPath(cx, cy, 115, half, half + ARCS.sternlight)} fill={LIGHT_COLOUR.w} opacity=".4" />
      <path
        d={`M${cx} ${cy - 30} C${cx + 12} ${cy - 16} ${cx + 12} ${cy + 8} ${cx + 10} ${cy + 28} L${cx - 10} ${cy + 28} C${cx - 12} ${cy + 8} ${cx - 12} ${cy - 16} ${cx} ${cy - 30} Z`}
        fill="#dde6ec"
        stroke="#ffffff"
      />
      <g className="font-grotesk" fontSize="17">
        {label(0, 178, m.masthead, LIGHT_COLOUR.w)}
        {label(60, 140, m.starboard, '#7be6a9')}
        {label(-60, 140, m.port, '#ff9c9c')}
        {label(180, 140, m.stern, LIGHT_COLOUR.w)}
        <text x="20" y="366" fill={NIGHT.muted} fontSize="15">
          {m.note}
        </text>
      </g>
    </svg>
  );
}
