/** A small boat seen from above, bow up, with port (red) and starboard (green) lights. Centred on 0,0. */
export function BoatTop({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M0 -26 C10 -14 11 6 9 22 L-9 22 C-11 6 -10 -14 0 -26 Z"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <circle cx="-7" cy="-6" r="3" fill="var(--n-port)" />
      <circle cx="7" cy="-6" r="3" fill="var(--n-starboard)" />
    </g>
  );
}
