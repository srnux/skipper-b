import type { JSX, ReactNode } from 'react';
import type { StudyRouteId } from '../../routes';
import { Boat, CompassRose, Lighthouse, polar, sectorPath, Soundings } from './parts';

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

/**
 * A rock marked by the four cardinal marks, each on the side where the safe
 * water is, plus an isolated danger mark and a safe water mark further out.
 * Different from the harbour entry diagram further down the buoyage page.
 */
type Cardinal = 'north' | 'east' | 'south' | 'west';
const CARDINAL_BANDS: Record<Cardinal, string[]> = {
  north: ['black', 'yellow'],
  south: ['yellow', 'black'],
  east: ['black', 'yellow', 'black'],
  west: ['yellow', 'black', 'yellow'],
};
// Cone points for the two topmark cones: true = point up.
const CARDINAL_CONES: Record<Cardinal, [boolean, boolean]> = {
  north: [true, true],
  south: [false, false],
  east: [true, false],
  west: [false, true],
};

function MiniBuoy({
  x,
  y,
  bands,
  stripes = false,
  children,
}: {
  x: number;
  y: number;
  bands: string[];
  stripes?: boolean;
  children?: ReactNode;
}) {
  // Body 22 wide, 30 high, standing on y.
  const h = 30 / bands.length;
  return (
    <g transform={`translate(${x} ${y})`}>
      {stripes
        ? [0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={-11 + i * 5.5}
              y={-30}
              width="5.6"
              height="30"
              fill={`var(--buoy-${bands[i % bands.length]})`}
            />
          ))
        : bands.map((b, i) => (
            <rect key={i} x={-11} y={-30 + i * h} width="22" height={h + 0.3} fill={`var(--buoy-${b})`} />
          ))}
      <rect x="-11" y="-30" width="22" height="30" fill="none" stroke="var(--ink)" strokeWidth="1" />
      <line x1="0" y1="-30" x2="0" y2="-38" stroke="var(--ink)" strokeWidth="1.5" />
      {children}
      <path d="M-18 5 q 9 -5 18 0 t 18 0" fill="none" stroke="var(--ink)" strokeWidth=".8" opacity=".5" />
    </g>
  );
}

function CardinalMark({ x, y, kind }: { x: number; y: number; kind: Cardinal }) {
  const cone = (cy: number, up: boolean) =>
    up ? `M0 ${cy - 7} L7 ${cy + 5} L-7 ${cy + 5} Z` : `M0 ${cy + 7} L7 ${cy - 5} L-7 ${cy - 5} Z`;
  const [a, b] = CARDINAL_CONES[kind];
  return (
    <MiniBuoy x={x} y={y} bands={CARDINAL_BANDS[kind]}>
      <path
        d={`${cone(-60, a)} ${cone(-45, b)}`}
        fill="var(--buoy-black)"
        stroke="var(--ink)"
        strokeWidth=".5"
      />
    </MiniBuoy>
  );
}

function Cardinals() {
  const cx = 940;
  const cy = 215;
  return (
    <>
      <path
        d={`M${cx - 70} ${cy - 10} C${cx - 60} ${cy - 55} ${cx + 30} ${cy - 60} ${cx + 65} ${cy - 25} C${cx + 95} ${cy + 5} ${cx + 50} ${cy + 55} ${cx} ${cy + 50} C${cx - 45} ${cy + 47} ${cx - 78} ${cy + 25} ${cx - 70} ${cy - 10} Z`}
        fill="var(--n-sea-shallow)"
        stroke="var(--ink)"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <g stroke="var(--ink)" strokeWidth="1.5" fill="none">
        <path d={`M${cx - 8} ${cy - 4} l8 8 m0 -8 l-8 8`} />
        <path d={`M${cx + 14} ${cy + 10} l8 8 m0 -8 l-8 8`} />
      </g>
      <Soundings
        items={[
          [cx - 30, cy + 20, '2'],
          [cx + 30, cy - 18, '1'],
          [cx - 40, cy - 25, '3'],
        ]}
      />
      <CardinalMark x={cx} y={cy - 95} kind="north" />
      <CardinalMark x={cx + 160} y={cy + 20} kind="east" />
      <CardinalMark x={cx} y={cy + 150} kind="south" />
      <CardinalMark x={cx - 165} y={cy + 20} kind="west" />
      <MiniBuoy x={1130} y={380} bands={['black', 'red', 'black']}>
        <circle cx="0" cy="-58" r="5.5" fill="var(--buoy-black)" stroke="var(--ink)" strokeWidth=".5" />
        <circle cx="0" cy="-45" r="5.5" fill="var(--buoy-black)" stroke="var(--ink)" strokeWidth=".5" />
      </MiniBuoy>
      <MiniBuoy x={1120} y={90} bands={['red', 'white']} stripes>
        <circle cx="0" cy="-45" r="6.5" fill="var(--buoy-red)" stroke="var(--ink)" strokeWidth=".5" />
      </MiniBuoy>
      <Soundings
        items={[
          [700, 120, '18'],
          [1060, 300, '14'],
          [760, 390, '21'],
          [1170, 200, '25'],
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

/**
 * A quiz in progress: an answer sheet with a picture question and options
 * A to D, the right one ticked, a wrong one crossed, more sheets behind,
 * the score and a row of answered questions. Letters and numbers only, so
 * it reads the same in every language.
 */
function QuizSheet() {
  const x0 = 770;
  const y0 = 48;
  const w = 290;
  const options: { letter: string; state: 'right' | 'wrong' | 'none' }[] = [
    { letter: 'A', state: 'none' },
    { letter: 'B', state: 'right' },
    { letter: 'C', state: 'wrong' },
    { letter: 'D', state: 'none' },
  ];
  // Seven answered (the seventh is the wrong one on the sheet), three to go.
  const answered: (boolean | null)[] = [true, true, true, false, true, true, false, null, null, null];
  return (
    <>
      {/* Sheets behind. */}
      <rect
        x={x0}
        y={y0}
        width={w}
        height="330"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        opacity=".45"
        transform={`rotate(9 ${x0 + w / 2} 210)`}
      />
      <rect
        x={x0}
        y={y0}
        width={w}
        height="330"
        fill="var(--n-hull)"
        stroke="var(--ink)"
        opacity=".7"
        transform={`rotate(-5 ${x0 + w / 2} 210)`}
      />
      {/* Front sheet. */}
      <rect x={x0} y={y0} width={w} height="330" fill="var(--n-hull)" stroke="var(--ink)" strokeWidth="1.5" />
      <text x={x0 + 16} y={y0 + 24} className="font-grotesk" fontSize="14" fill="var(--ink-soft)">
        7 / 10
      </text>
      <rect
        x={x0 + 70}
        y={y0 + 34}
        width="150"
        height="78"
        fill="var(--n-sea)"
        stroke="var(--ink)"
        strokeWidth=".8"
      />
      <g transform={`translate(${x0 + 145} ${y0 + 104}) scale(.85)`}>
        <CardinalMark x={0} y={0} kind="north" />
      </g>
      <line
        x1={x0 + 20}
        y1={y0 + 132}
        x2={x0 + w - 20}
        y2={y0 + 132}
        stroke="var(--ink-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1={x0 + 20}
        y1={y0 + 146}
        x2={x0 + w - 90}
        y2={y0 + 146}
        stroke="var(--ink-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {options.map((o, i) => {
        const y = y0 + 168 + i * 38;
        const fill =
          o.state === 'right' ? 'var(--n-starboard)' : o.state === 'wrong' ? 'var(--n-port)' : 'none';
        return (
          <g key={o.letter}>
            <rect
              x={x0 + 20}
              y={y}
              width="26"
              height="26"
              fill={fill}
              stroke="var(--ink)"
              strokeWidth="1.2"
            />
            <text
              x={x0 + 33}
              y={y + 18}
              textAnchor="middle"
              className="font-grotesk"
              fontSize="15"
              fontWeight="500"
              fill={o.state === 'none' ? 'var(--ink)' : '#ffffff'}
            >
              {o.letter}
            </text>
            <line
              x1={x0 + 60}
              y1={y + 13}
              x2={x0 + 60 + [150, 120, 165, 100][i]!}
              y2={y + 13}
              stroke="var(--ink-muted)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {o.state === 'right' && (
              <path
                d={`M${x0 + 238} ${y + 13} l8 9 l18 -20`}
                fill="none"
                stroke="var(--n-starboard)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {o.state === 'wrong' && (
              <path
                d={`M${x0 + 240} ${y + 4} l18 18 m0 -18 l-18 18`}
                fill="none"
                stroke="var(--n-port)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      {/* Pencil. */}
      <g transform={`translate(${x0 + 250} ${y0 + 300}) rotate(-35)`}>
        <rect x="0" y="-6" width="120" height="12" fill="var(--n-yellow)" stroke="var(--ink)" />
        <path d="M0 -6 L-18 0 L0 6 Z" fill="var(--n-land)" stroke="var(--ink)" />
        <path d="M-12 -2 L-18 0 L-12 2 Z" fill="var(--ink)" />
        <rect x="112" y="-6" width="14" height="12" fill="var(--n-port)" stroke="var(--ink)" />
      </g>
      {/* Score. */}
      <g transform="translate(1125 110)">
        <circle r="52" fill="var(--n-sea-shallow)" stroke="var(--ink)" strokeWidth="1.5" />
        <text
          y="10"
          textAnchor="middle"
          className="font-grotesk"
          fontSize="30"
          fontWeight="500"
          fill="var(--ink)"
        >
          5/7
        </text>
      </g>
      {/* Answered so far. */}
      {answered.map((ok, i) => (
        <rect
          key={i}
          x={1087 + (i % 5) * 16}
          y={188 + Math.floor(i / 5) * 16}
          width="12"
          height="12"
          fill={ok === null ? 'none' : ok ? 'var(--n-starboard)' : 'var(--n-port)'}
          stroke="var(--ink)"
          strokeWidth=".6"
        />
      ))}
    </>
  );
}

const ART: Record<StudyRouteId, () => JSX.Element> = {
  home: Chart,
  boatAndRules: ShoreZones,
  collisionAvoidance: Crossing,
  lightsAndSound: LightArcs,
  buoyage: Cardinals,
  navigation: Graticule,
  chartWork: Bearings,
  weatherAndSafety: Winds,
  seamanship: Mooring,
  quiz: QuizSheet,
};

/**
 * The art of a page. "full" is the hero (1200 by 420, pinned right).
 * "thumbnail" shows only the drawn right half (x 600 to 1200), used on the
 * home page cards, filling its box.
 */
export function HeroArt({
  route,
  className,
  variant = 'full',
}: {
  route: StudyRouteId;
  className?: string;
  variant?: 'full' | 'thumbnail';
}) {
  const Art = ART[route];
  const thumb = variant === 'thumbnail';
  return (
    <svg
      viewBox={thumb ? '600 0 600 420' : '0 0 1200 420'}
      preserveAspectRatio={thumb ? 'xMidYMid slice' : 'xMaxYMid meet'}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <Art />
    </svg>
  );
}
