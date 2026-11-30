import type { Buoy, BuoyColour, Topmark } from '../../data/buoys';

/**
 * A buoy drawn from its data: body bands or stripes, topmark and light.
 * Ported from buoy() in the prototype. Bands are computed as polygons
 * instead of a clipPath, so no element ids are needed and the markup is the
 * same on the server and the client.
 */
const FILL: Record<BuoyColour, string> = {
  red: 'var(--buoy-red)',
  green: 'var(--buoy-green)',
  yellow: 'var(--buoy-yellow)',
  black: 'var(--buoy-black)',
  white: 'var(--buoy-white)',
  blue: 'var(--buoy-blue)',
};
const LIGHT: Record<BuoyColour, string> = {
  red: 'var(--light-red)',
  green: 'var(--light-green)',
  yellow: 'var(--light-yellow)',
  black: 'var(--light-white)',
  white: 'var(--light-white)',
  blue: 'var(--light-blue)',
};

// Body: a trapezoid, narrow at the top.
const YT = 95;
const YB = 190;
const TOP = [60, 100] as const;
const BOTTOM = [50, 110] as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const leftAt = (y: number) => lerp(TOP[0], BOTTOM[0], (y - YT) / (YB - YT));
const rightAt = (y: number) => lerp(TOP[1], BOTTOM[1], (y - YT) / (YB - YT));
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

function bodyPolygons(bands: BuoyColour[], stripes: boolean): { points: string; fill: string }[] {
  if (stripes) {
    const n = 6;
    return Array.from({ length: n }, (_, i) => {
      const u0 = i / n;
      const u1 = (i + 1) / n;
      return {
        fill: FILL[bands[i % bands.length] as BuoyColour],
        points: pts([
          [lerp(TOP[0], TOP[1], u0), YT],
          [lerp(TOP[0], TOP[1], u1), YT],
          [lerp(BOTTOM[0], BOTTOM[1], u1), YB],
          [lerp(BOTTOM[0], BOTTOM[1], u0), YB],
        ]),
      };
    });
  }
  const h = (YB - YT) / bands.length;
  return bands.map((c, i) => {
    const y0 = YT + i * h;
    const y1 = y0 + h;
    return {
      fill: FILL[c],
      points: pts([
        [leftAt(y0), y0],
        [rightAt(y0), y0],
        [rightAt(y1), y1],
        [leftAt(y1), y1],
      ]),
    };
  });
}

function Cone({ cy, up, fill }: { cy: number; up: boolean; fill: string }) {
  const d = up
    ? `M80 ${cy - 13} L94 ${cy + 9} L66 ${cy + 9} Z`
    : `M80 ${cy + 13} L94 ${cy - 9} L66 ${cy - 9} Z`;
  return <path d={d} fill={fill} />;
}

function TopmarkShape({ topmark, fill }: { topmark: Topmark; fill: string }) {
  switch (topmark) {
    case 'can':
      return <rect x="68" y="34" width="24" height="26" fill={fill} />;
    case 'cone':
      return <Cone cy={48} up fill={fill} />;
    case 'north':
      return (
        <>
          <Cone cy={34} up fill={fill} />
          <Cone cy={64} up fill={fill} />
        </>
      );
    case 'south':
      return (
        <>
          <Cone cy={34} up={false} fill={fill} />
          <Cone cy={64} up={false} fill={fill} />
        </>
      );
    case 'east':
      return (
        <>
          <Cone cy={36} up fill={fill} />
          <Cone cy={62} up={false} fill={fill} />
        </>
      );
    case 'west':
      return (
        <>
          <Cone cy={36} up={false} fill={fill} />
          <Cone cy={62} up fill={fill} />
        </>
      );
    case 'twoBalls':
      return (
        <>
          <circle cx="80" cy="36" r="11" fill={fill} />
          <circle cx="80" cy="64" r="11" fill={fill} />
        </>
      );
    case 'ball':
      return <circle cx="80" cy="50" r="13" fill={fill} />;
    case 'x':
      return <path d="M68 38 L92 62 M92 38 L68 62" stroke={fill} strokeWidth="7" />;
    case 'cross':
      return <path d="M80 34 L80 66 M64 50 L96 50" stroke={fill} strokeWidth="7" />;
  }
}

function Lamp({ colours }: { colours: BuoyColour[] }) {
  const [a, b] = colours as [BuoyColour, BuoyColour | undefined];
  if (!b) {
    return (
      <>
        <circle cx="80" cy="18" r="9" fill={LIGHT[a]} opacity=".35" />
        <circle cx="80" cy="18" r="4.5" fill={LIGHT[a]} />
      </>
    );
  }
  // Alternating light: one lamp, two colours.
  return (
    <>
      <path d="M80 9 A9 9 0 0 0 80 27 Z" fill={LIGHT[a]} opacity=".35" />
      <path d="M80 9 A9 9 0 0 1 80 27 Z" fill={LIGHT[b]} opacity=".35" />
      <path d="M80 13.5 A4.5 4.5 0 0 0 80 22.5 Z" fill={LIGHT[a]} />
      <path d="M80 13.5 A4.5 4.5 0 0 1 80 22.5 Z" fill={LIGHT[b]} />
    </>
  );
}

export function BuoySvg({ buoy, className }: { buoy: Buoy; className?: string }) {
  const outline = pts([
    [TOP[0], YT],
    [TOP[1], YT],
    [BOTTOM[1], YB],
    [BOTTOM[0], YB],
  ]);
  return (
    <svg viewBox="0 0 160 230" className={className} aria-hidden="true" focusable="false">
      <rect width="160" height="230" fill="var(--n-sea)" />
      {bodyPolygons(buoy.bands, buoy.stripes).map((p, i) => (
        <polygon key={i} points={p.points} fill={p.fill} />
      ))}
      <polygon points={outline} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="40" y={YB} width="80" height="12" fill="#555555" />
      <path
        d={`M20 ${YB + 18} Q 45 ${YB + 10} 80 ${YB + 18} T 140 ${YB + 18}`}
        stroke="#ffffff"
        fill="none"
        opacity=".6"
      />
      <line x1="80" y1={YT} x2="80" y2="30" stroke="var(--ink)" strokeWidth="3" />
      <TopmarkShape topmark={buoy.topmark} fill={FILL[buoy.topmarkColour]} />
      <Lamp colours={buoy.lightColours} />
    </svg>
  );
}
