import type { LightSequence } from '../../lib/lightSequence';
import { LIGHT_HEX, STRIP_DARK } from './lightColours';

/**
 * One light character as a strip of light and dark (prototype strip()):
 * two periods, or a fixed window for lights that do not repeat, with the
 * period marked underneath.
 */
export function LightStrip({ seq, periodLabel }: { seq: LightSequence; periodLabel: string }) {
  const span = seq.periodic ? Math.min(seq.period * 2, 20) : 6;
  const W = 200;
  const k = W / span;
  // Lit stretches in seconds, neighbours of the same colour merged (a fixed light is one bar).
  const lit: { from: number; to: number; fill: string }[] = [];
  for (let t = 0; t < span;) {
    for (const s of seq.segments) {
      if (t >= span) break;
      const to = Math.min(t + s.seconds, span);
      if (s.on && s.colour) {
        const fill = LIGHT_HEX[s.colour];
        const last = lit[lit.length - 1];
        if (last && last.to === t && last.fill === fill) last.to = to;
        else lit.push({ from: t, to, fill });
      }
      t += s.seconds;
    }
  }
  const rects = lit.map((l) => ({
    x: 8 + l.from * k,
    w: Math.max((l.to - l.from) * k - 0.6, 1.2),
    fill: l.fill,
  }));
  const end = 8 + seq.period * k;
  const r = (n: number) => Math.round(n * 100) / 100;
  return (
    <svg viewBox="0 0 250 40" className="h-auto w-60" aria-hidden="true">
      <rect x="8" y="4" width={W} height="20" fill={STRIP_DARK} />
      {rects.map((x, i) => (
        <rect key={i} x={r(x.x)} y="7" width={r(x.w)} height="14" fill={x.fill} />
      ))}
      {seq.periodic && (
        <g stroke="currentColor" strokeWidth="1.5">
          <line x1="8" y1="31" x2={r(end)} y2="31" />
          <line x1="8" y1="27" x2="8" y2="35" />
          <line x1={r(end)} y1="27" x2={r(end)} y2="35" />
          <text x={r(end + 4)} y="38" fontSize="12" fill="currentColor" stroke="none">
            {periodLabel}
          </text>
        </g>
      )}
    </svg>
  );
}
