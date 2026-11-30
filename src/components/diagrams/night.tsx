import type { DayShape, Light } from '../../data/lights';

/**
 * Light and shape drawing helpers. Night scenes are always dark, whatever
 * the page theme, so their colours are fixed: these are the colours of the
 * lights themselves.
 */
export const NIGHT = {
  sky: '#0b1a2a',
  sea: '#06182a',
  deep: '#030b14',
  line: '#2b465b',
  hull: '#1b2c3b',
  hullLine: '#33506a',
  text: '#e8f0f5',
  muted: '#9db3c3',
};
export const LIGHT_COLOUR: Record<Exclude<Light, 'rg'>, string> = {
  w: '#f7f3d2',
  r: '#ff4d4d',
  g: '#35d07a',
  y: '#ffc107',
};

/** A light with its glow. */
export function Glow({
  x,
  y,
  c,
  r = 6,
  className,
}: {
  x: number;
  y: number;
  c: Exclude<Light, 'rg'>;
  r?: number;
  className?: string;
}) {
  return (
    <g className={className}>
      <circle cx={x} cy={y} r={r * 3} fill={LIGHT_COLOUR[c]} opacity=".18" />
      <circle cx={x} cy={y} r={r} fill={LIGHT_COLOUR[c]} />
    </g>
  );
}

/** A day shape centred on x, y. Ported from shape() in the prototype. */
export function Shape({
  type,
  x = 0,
  y = 0,
  fill = 'var(--ink)',
}: {
  type: DayShape;
  x?: number;
  y?: number;
  fill?: string;
}) {
  switch (type) {
    case 'ball':
      return <circle cx={x} cy={y} r="9" fill={fill} />;
    case 'coneUp':
      return <path d={`M${x} ${y - 10} L${x + 10} ${y + 8} L${x - 10} ${y + 8} Z`} fill={fill} />;
    case 'coneDown':
      return <path d={`M${x} ${y + 10} L${x + 10} ${y - 8} L${x - 10} ${y - 8} Z`} fill={fill} />;
    case 'diamond':
      return <path d={`M${x} ${y - 12} L${x + 9} ${y} L${x} ${y + 12} L${x - 9} ${y} Z`} fill={fill} />;
    case 'cylinder':
      return <rect x={x - 8} y={y - 13} width="16" height="26" fill={fill} />;
    case 'hourglass':
      return (
        <path
          d={`M${x - 10} ${y - 14} L${x + 10} ${y - 14} L${x} ${y} Z M${x - 10} ${y + 14} L${x + 10} ${y + 14} L${x} ${y} Z`}
          fill={fill}
        />
      );
    case 'flagA':
      return (
        <g>
          <path
            d={`M${x - 12} ${y - 10} L${x} ${y - 10} L${x} ${y + 10} L${x - 12} ${y + 10} Z`}
            fill="#ffffff"
            stroke="#1d2b36"
          />
          <path
            d={`M${x} ${y - 10} L${x + 16} ${y - 10} L${x + 8} ${y} L${x + 16} ${y + 10} L${x} ${y + 10} Z`}
            fill="#1e4fa8"
          />
        </g>
      );
    case 'flagH':
      return (
        <g>
          <rect x={x - 12} y={y - 10} width="12" height="20" fill="#ffffff" stroke="#1d2b36" />
          <rect x={x} y={y - 10} width="12" height="20" fill="#d32f2f" />
        </g>
      );
  }
}
