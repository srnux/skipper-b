import { useMessages } from '../../i18n/context';
import { Glow, NIGHT, Shape } from './night';

/** Towing: tug and tow from the side and from astern at night, diamonds by day. Prototype lines 591 to 622. */
export function TowingLights() {
  const m = useMessages().lights.towing;
  const lines = (x: number, y: number, items: readonly string[], fill?: string) =>
    items.map((t, i) => (
      <text key={t} x={x} y={y + i * 16} fill={fill}>
        {t}
      </text>
    ));
  return (
    <svg
      viewBox="0 0 720 300"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="480" height="300" fill={NIGHT.sky} />
      <rect x="480" width="240" height="300" fill="#cfe7f5" />
      <rect x="480" y="200" width="240" height="100" fill="#2f6e93" />
      <line x1="240" y1="10" x2="240" y2="290" stroke={NIGHT.line} strokeWidth="2" />
      <g fill={NIGHT.hull} stroke={NIGHT.hullLine} strokeWidth="1.5">
        <path d="M30 190 L100 190 L92 208 L40 208 Z" />
        <rect x="45" y="172" width="34" height="18" />
        <line x1="58" y1="172" x2="58" y2="70" />
        <path d="M150 192 L225 192 L218 208 L157 208 Z" />
        <path d="M330 175 L390 175 L384 192 L336 192 Z" />
        <line x1="360" y1="175" x2="360" y2="95" />
        <path d="M300 208 L420 208 L410 240 L310 240 Z" />
      </g>
      <path d="M100 200 Q 125 215 150 200" stroke="#5f7d93" fill="none" strokeWidth="2" />
      <Glow x={58} y={78} c="w" />
      <Glow x={58} y={100} c="w" />
      <Glow x={36} y={180} c="g" />
      <Glow x={155} y={184} c="g" />
      <Glow x={360} y={150} c="y" r={5} />
      <Glow x={360} y={166} c="w" r={5} />
      <Glow x={360} y={226} c="w" r={7} />
      <g className="font-grotesk" fontSize="13" fill={NIGHT.text}>
        {lines(84, 82, m.masthead)}
        {lines(10, 236, m.tug)}
        {lines(150, 236, m.towed)}
        <text x="250" y="40">
          {m.astern}
        </text>
        <text x="376" y="140" fill="#ffc107">
          {m.yellow[0]}
        </text>
        {lines(376, 156, m.yellow.slice(1))}
        {lines(250, 270, m.closer)}
      </g>
      <g>
        <path d="M500 195 L560 195 L553 212 L507 212 Z" fill="#b71c1c" stroke="#1d2b36" />
        <rect x="512" y="178" width="30" height="17" fill="#f4f4f0" stroke="#1d2b36" />
        <line x1="528" y1="178" x2="528" y2="100" stroke="#1d2b36" strokeWidth="3" />
        <Shape type="diamond" x={528} y={124} fill="#111111" />
        <path d="M560 203 Q 600 222 640 203" stroke="#1d2b36" fill="none" strokeWidth="2" />
        <path d="M640 195 L708 195 L702 214 L646 214 Z" fill="#555555" stroke="#1d2b36" />
        <line x1="674" y1="195" x2="674" y2="150" stroke="#1d2b36" strokeWidth="3" />
        <Shape type="diamond" x={674} y={166} fill="#111111" />
      </g>
      <g className="font-grotesk" fontSize="13" fill="#10283d">
        {lines(492, 40, m.daytime)}
      </g>
    </svg>
  );
}
