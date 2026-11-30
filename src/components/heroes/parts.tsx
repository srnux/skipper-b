/**
 * Building blocks for the page hero art. Everything is drawn in a
 * 1200 x 420 viewBox, art kept on the right so the title on the left stays
 * readable. Colours are the nautical tokens, so the art follows the theme.
 */

const round = (n: number) => Math.round(n * 10) / 10;

/**
 * Point at distance r from cx,cy in compass direction deg (0 = up, clockwise).
 * Rounded to a tenth, so the server and every browser print the same attribute.
 */
export const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [round(cx + r * Math.sin(a)), round(cy - r * Math.cos(a))];
};

const f = (n: number) => n.toFixed(1);

/** A filled sector from compass direction a0 to a1 (clockwise). */
export function sectorPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${cx} ${cy} L${f(x0)} ${f(y0)} A${r} ${r} 0 ${large} 1 ${f(x1)} ${f(y1)} Z`;
}

/** Chart soundings: small italic depth figures. */
export function Soundings({ items }: { items: [number, number, string][] }) {
  return (
    <g className="font-grotesk" fontSize="13" fontStyle="italic" fill="var(--ink-soft)" opacity=".75">
      {items.map(([x, y, t]) => (
        <text key={`${x}-${y}`} x={x} y={y}>
          {t}
        </text>
      ))}
    </g>
  );
}

/** A boat seen from above, bow towards heading. */
export function Boat({
  x,
  y,
  heading = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  heading?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${heading}) scale(${scale})`}>
      <path
        d="M0 -26 C10 -14 11 6 9 22 L-9 22 C-11 6 -10 -14 0 -26 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <circle cx="-6" cy="-7" r="2.5" fill="var(--n-port)" />
      <circle cx="6" cy="-7" r="2.5" fill="var(--n-starboard)" />
    </g>
  );
}

/** A compass rose: rings, ticks every 10 degrees, north arrow. */
export function CompassRose({
  x,
  y,
  r,
  opacity = 0.7,
}: {
  x: number;
  y: number;
  r: number;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="var(--ink)" fill="none" strokeWidth="1" opacity={opacity}>
      <circle r={r} />
      <circle r={r * 0.82} strokeDasharray="1 4" />
      {Array.from({ length: 36 }, (_, i) => {
        const [x0, y0] = polar(0, 0, r, i * 10);
        const [x1, y1] = polar(0, 0, r * (i % 9 === 0 ? 0.8 : 0.92), i * 10);
        return <line key={i} x1={f(x0)} y1={f(y0)} x2={f(x1)} y2={f(y1)} />;
      })}
      <path
        d={`M0 ${-r * 1.25} L${r * 0.12} ${-r * 0.2} L0 0 L${-r * 0.12} ${-r * 0.2} Z`}
        fill="var(--ink)"
      />
      <path d={`M0 ${r * 0.7} L${r * 0.08} 0 L${-r * 0.08} 0 Z`} />
      <path
        d={`M${r * 0.7} 0 L0 ${r * 0.08} L0 ${-r * 0.08} Z M${-r * 0.7} 0 L0 ${r * 0.08} L0 ${-r * 0.08} Z`}
      />
    </g>
  );
}

/** A lighthouse: chart star with its magenta flare. */
export function Lighthouse({ x, y, flare = 40 }: { x: number; y: number; flare?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={sectorPath(0, 0, 54, flare, flare + 32)} fill="var(--n-magenta)" opacity=".35" />
      <circle r="5" fill="var(--n-magenta)" />
    </g>
  );
}

/** Simple buoy symbols for the art (not the detailed teaching drawing). */
export function CanBuoy({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 8} y={y - 20} width="16" height="25" fill="var(--buoy-red)" stroke="var(--ink)" />
      <rect x={x - 5} y={y - 31} width="10" height="9" fill="var(--buoy-red)" />
    </g>
  );
}
export function ConeBuoy({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 9} ${y + 5} L${x - 6} ${y - 20} L${x + 6} ${y - 20} L${x + 9} ${y + 5} Z`}
        fill="var(--buoy-green)"
        stroke="var(--ink)"
      />
      <path d={`M${x} ${y - 34} L${x + 6} ${y - 23} L${x - 6} ${y - 23} Z`} fill="var(--buoy-green)" />
    </g>
  );
}
