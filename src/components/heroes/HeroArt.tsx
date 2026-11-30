import type { JSX } from 'react';
import type { RouteId } from '../../routes';
import { Boat, CanBuoy, CompassRose, ConeBuoy, Lighthouse, polar, sectorPath, Soundings } from './parts';

/**
 * One chart style illustration per page, in the hero behind the title.
 * Decorative only (aria-hidden). Text in the art is language neutral:
 * numbers, units and the Adriatic wind names, which stay Croatian in every language.
 */

const COAST = 'M820 0 C860 80 900 120 1010 150 C1100 175 1150 220 1200 240 L1200 0 Z';
const COAST_LINE = 'M820 0 C860 80 900 120 1010 150 C1100 175 1150 220 1200 240';

/** The prototype's hero: coast, isobaths, soundings, a light and a compass rose. */
function Chart() {
  return (
    <>
      <path d={COAST} fill="var(--n-land)" />
      <path d={COAST_LINE} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <path
        d="M760 0 C800 110 860 170 990 200 C1090 222 1150 270 1200 300"
        fill="none"
        stroke="var(--n-sea-shallow)"
        strokeWidth="2"
      />
      <path
        d="M690 0 C730 140 800 220 960 255 C1070 280 1140 330 1200 360"
        fill="none"
        stroke="var(--n-sea-shallow)"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <path
        d="M600 0 C650 170 740 270 930 315 C1050 342 1130 390 1200 420"
        fill="none"
        stroke="var(--n-sea-shallow)"
        strokeWidth="1.5"
        strokeDasharray="2 6"
      />
      <Soundings
        items={[
          [980, 228, '5'],
          [905, 282, '10'],
          [860, 338, '20'],
          [1060, 310, '12'],
          [700, 330, '34'],
          [760, 250, '41'],
        ]}
      />
      <Lighthouse x={1040} y={110} />
      <CompassRose x={980} y={330} r={46} />
    </>
  );
}

/** Distance from shore: 50, 150 and 300 metre lines and a boat outside them. */
function ShoreZones() {
  const coast = (dx: number) => `M${1040 - dx} 0 C${1000 - dx} 120 ${1070 - dx} 230 ${1030 - dx} 420`;
  const zones: [number, string][] = [
    [45, '50 m'],
    [115, '150 m'],
    [200, '300 m'],
  ];
  return (
    <>
      <path d={`${coast(0)} L1200 420 L1200 0 Z`} fill="var(--n-land)" />
      <path d={coast(0)} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <path d={coast(18)} fill="none" stroke="var(--n-sea-shallow)" strokeWidth="6" />
      {zones.map(([dx, label]) => (
        <g key={label}>
          <path d={coast(dx)} fill="none" stroke="var(--n-magenta)" strokeWidth="1.5" strokeDasharray="8 6" />
          <text
            x={1040 - dx - 6}
            y="32"
            textAnchor="end"
            className="font-grotesk"
            fontSize="14"
            fill="var(--n-magenta)"
          >
            {label}
          </text>
        </g>
      ))}
      {[90, 140, 190, 240, 290].map((y) => (
        <circle
          key={y}
          cx={1000 + (y > 200 ? 30 : 0)}
          cy={y}
          r="4"
          fill="var(--buoy-yellow)"
          stroke="var(--ink)"
          strokeWidth=".8"
        />
      ))}
      <path
        d="M740 300 C760 260 770 230 780 200"
        fill="none"
        stroke="var(--ink-soft)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <Boat x={784} y={180} heading={15} scale={1.3} />
      <Soundings
        items={[
          [700, 120, '18'],
          [660, 380, '26'],
          [880, 390, '9'],
        ]}
      />
    </>
  );
}

/** Three power-driven vessels heading for the same point. */
function Crossing() {
  return (
    <>
      <circle
        cx="900"
        cy="210"
        r="34"
        fill="none"
        stroke="var(--n-port)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path d="M1170 210 L930 210" stroke="var(--n-starboard)" strokeWidth="2.5" strokeDasharray="9 6" />
      <path d="M900 400 L900 250" stroke="var(--n-magenta)" strokeWidth="2.5" strokeDasharray="9 6" />
      <path d="M700 380 L870 240" stroke="var(--n-magenta)" strokeWidth="2.5" strokeDasharray="9 6" />
      <Boat x={1170} y={210} heading={270} scale={1.4} />
      <Boat x={900} y={392} heading={0} scale={1.4} />
      <Boat x={704} y={376} heading={50} scale={1.4} />
      <Soundings
        items={[
          [1020, 120, '42'],
          [760, 150, '47'],
          [1100, 350, '39'],
        ]}
      />
      <CompassRose x={1120} y={70} r={36} opacity={0.5} />
    </>
  );
}

/** Light arcs around a vessel: masthead 225, sidelights 112.5 each, sternlight 135 degrees. */
function LightArcs() {
  const cx = 920;
  const cy = 220;
  return (
    <>
      <path
        d={sectorPath(cx, cy, 190, -112.5, 112.5)}
        fill="var(--light-white)"
        opacity=".28"
        stroke="var(--ink)"
        strokeWidth=".8"
      />
      <path d={sectorPath(cx, cy, 130, -112.5, 0)} fill="var(--n-port)" opacity=".45" />
      <path d={sectorPath(cx, cy, 130, 0, 112.5)} fill="var(--n-starboard)" opacity=".45" />
      <path
        d={sectorPath(cx, cy, 150, 112.5, 247.5)}
        fill="var(--light-white)"
        opacity=".45"
        stroke="var(--ink)"
        strokeWidth=".8"
      />
      <Boat x={cx} y={cy} scale={1.6} />
      {[40, 62, 84].map((r) => {
        const [x0, y0] = polar(700, 300, r, -60);
        const [x1, y1] = polar(700, 300, r, 60);
        return (
          <path
            key={r}
            d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.5"
            opacity=".5"
          />
        );
      })}
    </>
  );
}

/** Harbour entrance: lateral marks, a cardinal mark outside, the track in. */
function Harbour() {
  return (
    <>
      <path
        d="M760 0 L760 40 L930 40 L930 92 L760 120 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d="M1200 40 L1050 40 L1050 92 L1200 120 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <rect x="760" y="0" width="440" height="40" fill="var(--n-land)" />
      <CanBuoy x={900} y={300} />
      <CanBuoy x={925} y={215} />
      <CanBuoy x={945} y={140} />
      <ConeBuoy x={1080} y={300} />
      <ConeBuoy x={1055} y={215} />
      <ConeBuoy x={1035} y={140} />
      <path d="M990 410 L990 70" stroke="var(--n-magenta)" strokeWidth="2.5" strokeDasharray="9 6" />
      <Boat x={990} y={385} scale={1.3} />
      <g transform="translate(780 250)">
        <path d="M-10 6 L-7 -24 L7 -24 L10 6 Z" fill="var(--buoy-black)" stroke="var(--ink)" />
        <rect x="-8.5" y="-9" width="17" height="15" fill="var(--buoy-yellow)" />
        <path
          d="M0 -50 L7 -38 L-7 -38 Z M0 -36 L7 -26 L-7 -26 Z"
          fill="var(--buoy-black)"
          stroke="var(--ink)"
          strokeWidth=".5"
        />
      </g>
      <Soundings
        items={[
          [820, 380, '12'],
          [1140, 360, '9'],
          [820, 170, '7'],
        ]}
      />
    </>
  );
}

/** Latitude and longitude graticule with a graduated chart border. */
function Graticule() {
  const x0 = 660;
  const x1 = 1170;
  const y0 = 30;
  const y1 = 390;
  const ticks = (from: number, to: number, step: number) =>
    Array.from({ length: Math.floor((to - from) / step) }, (_, i) => from + i * step);
  return (
    <>
      <path
        d="M1000 390 C1010 330 1080 300 1170 310 L1170 390 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <path
        d="M760 120 C770 95 820 92 830 118 C840 140 790 150 760 120 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <g stroke="var(--ink)" fill="none" opacity=".75">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} strokeWidth="1.2" />
        <rect x={x0 - 10} y={y0 - 10} width={x1 - x0 + 20} height={y1 - y0 + 20} strokeWidth="1.2" />
        {[760, 870, 980, 1090].map((x) => (
          <line key={x} x1={x} y1={y0} x2={x} y2={y1} strokeWidth=".7" />
        ))}
        {[120, 210, 300].map((y) => (
          <line key={y} x1={x0} y1={y} x2={x1} y2={y} strokeWidth=".7" />
        ))}
      </g>
      <g fill="var(--ink)" opacity=".75">
        {ticks(x0, x1, 22).map((x, i) =>
          i % 2 ? null : <rect key={`t${x}`} x={x} y={y0 - 10} width="11" height="10" />,
        )}
        {ticks(y0, y1, 18).map((y, i) =>
          i % 2 ? null : <rect key={`l${y}`} x={x0 - 10} y={y} width="10" height="9" />,
        )}
      </g>
      <g className="font-grotesk" fontSize="12" fill="var(--ink-soft)">
        <text x="764" y="58">
          {"14°40'E"}
        </text>
        <text x="984" y="58">
          {"14°50'E"}
        </text>
        <text x="666" y="116">
          {"44°50'N"}
        </text>
        <text x="666" y="296">
          {"44°40'N"}
        </text>
      </g>
      <CompassRose x={930} y={240} r={58} />
      <Soundings
        items={[
          [1060, 150, '31'],
          [720, 360, '28'],
          [1100, 250, '17'],
        ]}
      />
    </>
  );
}

/** Position from two bearings: lighthouse and cape, lines crossing, parallel rule. */
function Bearings() {
  const fix: [number, number] = [860, 250];
  return (
    <>
      <path
        d="M980 0 C1000 60 1060 90 1130 80 C1170 75 1190 120 1200 140 L1200 0 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <path
        d="M1200 260 C1150 270 1120 300 1130 340 C1140 380 1180 400 1200 400 Z"
        fill="var(--n-land)"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <Lighthouse x={1080} y={86} flare={200} />
      <circle cx="1135" cy="320" r="4" fill="var(--ink)" />
      <line x1="1080" y1="86" x2={fix[0] - 40} y2={fix[1] + 30} stroke="var(--n-magenta)" strokeWidth="1.8" />
      <line
        x1="1135"
        y1="320"
        x2={fix[0] - 60}
        y2={fix[1] - 15}
        stroke="var(--n-magenta)"
        strokeWidth="1.8"
      />
      <circle cx={fix[0]} cy={fix[1]} r="8" fill="none" stroke="var(--ink)" strokeWidth="2" />
      <g transform="translate(830 120) rotate(-28)" opacity=".8">
        <rect x="-160" y="-14" width="320" height="22" fill="var(--n-hull)" stroke="var(--ink)" />
        <rect x="-160" y="26" width="320" height="22" fill="var(--n-hull)" stroke="var(--ink)" />
        <line x1="-90" y1="8" x2="-90" y2="26" stroke="var(--ink)" strokeWidth="2" />
        <line x1="90" y1="8" x2="90" y2="26" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <Soundings
        items={[
          [960, 230, '24'],
          [740, 340, '38'],
          [1020, 380, '15'],
        ]}
      />
    </>
  );
}

/** The eight Adriatic winds on a rose, waves and a lifebuoy. */
function Winds() {
  const cx = 960;
  const cy = 200;
  const winds: [string, number][] = [
    ['Tramontana', 0],
    ['Bura', 45],
    ['Levant', 90],
    ['Jugo', 135],
    ['Oštro', 180],
    ['Lebić', 225],
    ['Pulenat', 270],
    ['Maestral', 315],
  ];
  return (
    <>
      <circle cx={cx} cy={cy} r="120" fill="none" stroke="var(--ink)" strokeWidth="1" opacity=".5" />
      {winds.map(([name, deg]) => {
        const [x, y] = polar(cx, cy, 150, deg);
        const [xl, yl] = polar(cx, cy, 170, deg);
        return (
          <g key={name}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={name === 'Bura' || name === 'Jugo' ? 'var(--n-magenta)' : 'var(--ink)'}
              strokeWidth={name === 'Bura' || name === 'Jugo' ? 2.5 : 1}
              opacity=".8"
            />
            <text
              x={xl}
              y={yl + 4}
              textAnchor="middle"
              className="font-grotesk"
              fontSize="13"
              fill="var(--ink-soft)"
            >
              {name}
            </text>
          </g>
        );
      })}
      {[350, 380, 410].map((y, i) => (
        <path
          key={y}
          d={`M620 ${y} q 25 -12 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`}
          fill="none"
          stroke="var(--n-sea-shallow)"
          strokeWidth={3 - i * 0.7}
        />
      ))}
      <g transform="translate(740 120)">
        <circle r="30" fill="none" stroke="var(--buoy-white)" strokeWidth="14" />
        <circle r="30" fill="none" stroke="var(--buoy-red)" strokeWidth="14" strokeDasharray="23.56 23.56" />
        <circle r="37" fill="none" stroke="var(--ink)" strokeWidth=".8" />
        <circle r="23" fill="none" stroke="var(--ink)" strokeWidth=".8" />
      </g>
    </>
  );
}

/** Mediterranean mooring: stern to the quay, two stern lines, the mooring line forward, an anchor chain. */
function Mooring() {
  const boats = [840, 930, 1020, 1110];
  return (
    <>
      <rect x="700" y="0" width="500" height="60" fill="var(--n-land)" />
      <line x1="700" y1="60" x2="1200" y2="60" stroke="var(--ink)" strokeWidth="1.5" />
      {boats.map((x, i) => {
        const main = i === 1;
        return (
          <g key={x} opacity={main ? 1 : 0.55}>
            <Boat x={x} y={130} heading={180} scale={2} />
            <circle cx={x - 22} cy="52" r="3" fill="var(--ink)" />
            <circle cx={x + 22} cy="52" r="3" fill="var(--ink)" />
            <line x1={x - 22} y1="52" x2={x - 12} y2="90" stroke="var(--ink)" strokeWidth="1.2" />
            <line x1={x + 22} y1="52" x2={x + 12} y2="90" stroke="var(--ink)" strokeWidth="1.2" />
            {main && (
              <>
                <path
                  d={`M${x} 180 L${x} 360`}
                  stroke="var(--n-magenta)"
                  strokeWidth="2"
                  strokeDasharray="7 5"
                />
                <rect x={x - 9} y="360" width="18" height="12" fill="var(--ink)" opacity=".7" />
              </>
            )}
          </g>
        );
      })}
      <path
        d="M700 260 C740 300 760 330 800 340"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeDasharray="2 3"
        opacity=".6"
      />
      <g
        transform="translate(810 350) scale(.9)"
        stroke="var(--ink)"
        strokeWidth="2"
        fill="none"
        opacity=".75"
      >
        <line x1="0" y1="-18" x2="0" y2="16" />
        <line x1="-9" y1="-10" x2="9" y2="-10" />
        <path d="M-14 6 Q0 24 14 6" />
        <circle cx="0" cy="-22" r="4" />
      </g>
      <Soundings
        items={[
          [1100, 300, '6'],
          [960, 400, '8'],
          [740, 400, '11'],
        ]}
      />
    </>
  );
}

/** A compass card for the quiz. */
function Card() {
  const cx = 960;
  const cy = 210;
  return (
    <>
      <circle cx={cx} cy={cy} r="180" fill="var(--n-hull)" opacity=".5" stroke="var(--ink)" />
      {Array.from({ length: 72 }, (_, i) => {
        const deg = i * 5;
        const len = deg % 30 === 0 ? 22 : deg % 10 === 0 ? 14 : 7;
        const [x0, y0] = polar(cx, cy, 180, deg);
        const [x1, y1] = polar(cx, cy, 180 - len, deg);
        return (
          <line
            key={i}
            x1={x0}
            y1={y0}
            x2={x1}
            y2={y1}
            stroke="var(--ink)"
            strokeWidth={deg % 30 === 0 ? 1.6 : 0.8}
          />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30;
        const [x, y] = polar(cx, cy, 140, deg);
        return (
          <text
            key={deg}
            x={x}
            y={y + 5}
            textAnchor="middle"
            className="font-grotesk"
            fontSize="15"
            fill="var(--ink)"
          >
            {String(deg).padStart(3, '0')}
          </text>
        );
      })}
      <path
        d={`M${cx} ${cy - 110} L${cx + 16} ${cy} L${cx} ${cy + 110} L${cx - 16} ${cy} Z`}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <path d={`M${cx} ${cy - 110} L${cx + 16} ${cy} L${cx - 16} ${cy} Z`} fill="var(--n-port)" />
      <circle cx={cx} cy={cy} r="5" fill="var(--ink)" />
    </>
  );
}

const ART: Record<RouteId, () => JSX.Element> = {
  home: Chart,
  boatAndRules: ShoreZones,
  collisionAvoidance: Crossing,
  lightsAndSound: LightArcs,
  buoyage: Harbour,
  navigation: Graticule,
  chartWork: Bearings,
  weatherAndSafety: Winds,
  seamanship: Mooring,
  quiz: Card,
};

export function HeroArt({ route, className }: { route: RouteId; className?: string }) {
  const Art = ART[route];
  return (
    <svg
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMaxYMid meet"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <Art />
    </svg>
  );
}
