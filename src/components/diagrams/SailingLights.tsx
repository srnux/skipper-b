import { useMessages } from '../../i18n/context';
import { Glow, NIGHT } from './night';

/** Sailing vessel lights seen from ahead: four options. Prototype lines 565 to 588. */
export function SailingLights() {
  const m = useMessages().lights.sailing;
  const xs = [90, 270, 450, 630];
  return (
    <svg
      viewBox="0 0 720 280"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="280" fill={NIGHT.sky} />
      <g stroke={NIGHT.line} strokeWidth="2">
        {[180, 360, 540].map((x) => (
          <line key={x} x1={x} y1="10" x2={x} y2="270" />
        ))}
      </g>
      <g fill={NIGHT.hull} stroke={NIGHT.hullLine} strokeWidth="1.5">
        {xs.map((x) => (
          <g key={x}>
            <path d={`M${x - 30} 205 L${x + 30} 205 L${x + 22} 222 L${x - 22} 222 Z`} />
            <line x1={x} y1="205" x2={x} y2="45" />
          </g>
        ))}
      </g>
      {/* Seen from ahead: starboard green on the viewer's left, port red on the right. */}
      <Glow x={78} y={198} c="g" />
      <Glow x={102} y={198} c="r" />
      <Glow x={263} y={46} c="g" />
      <Glow x={277} y={46} c="r" />
      <Glow x={450} y={50} c="r" />
      <Glow x={450} y={72} c="g" />
      <Glow x={438} y={198} c="g" />
      <Glow x={462} y={198} c="r" />
      <Glow x={630} y={110} c="w" />
      <Glow x={618} y={198} c="g" />
      <Glow x={642} y={198} c="r" />
      <g className="font-grotesk" fontSize="12.5" fill={NIGHT.text} textAnchor="middle">
        {m.panels.map(([a, b], i) => (
          <g key={a}>
            <text x={xs[i]} y="246">
              {a}
            </text>
            <text x={xs[i]} y="263">
              {b}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
