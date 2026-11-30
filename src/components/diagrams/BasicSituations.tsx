import { useMessages } from '../../i18n/context';
import { ArrowMarker } from './Arrow';
import { BoatTop } from './BoatTop';

/** The three basic situations between two power-driven vessels. Prototype lines 435 to 476. */
const svgClass = 'mt-4 h-auto w-full border border-ink';
const track = { fill: 'none', stroke: 'var(--n-magenta)', strokeWidth: 2.5, strokeDasharray: '7 5' } as const;

export function HeadOn() {
  const m = useMessages().collisions.basics.headOn;
  return (
    <svg viewBox="0 0 720 300" role="img" aria-label={m.ariaLabel} className={svgClass}>
      <defs>
        <ArrowMarker id="head-on-arrow" fill="var(--n-magenta)" />
      </defs>
      <rect width="720" height="300" fill="var(--n-sea)" />
      <BoatTop x={150} y={150} rotate={90} />
      <BoatTop x={570} y={150} rotate={-90} />
      <path
        d="M185 150 C260 150 300 185 360 190 C420 195 470 205 540 210"
        {...track}
        markerEnd="url(#head-on-arrow)"
      />
      <path
        d="M535 150 C460 150 420 115 360 110 C300 105 250 95 180 90"
        {...track}
        markerEnd="url(#head-on-arrow)"
      />
      <g className="font-grotesk" fontSize="17" fill="var(--ink)">
        <text x="110" y="200">
          {m.boatA}
        </text>
        <text x="545" y="200">
          {m.boatB}
        </text>
        <text x="360" y="270" textAnchor="middle">
          {m.note}
        </text>
      </g>
    </svg>
  );
}

export function Crossing() {
  const m = useMessages().collisions.basics.crossing;
  return (
    <svg viewBox="0 0 720 320" role="img" aria-label={m.ariaLabel} className={svgClass}>
      <defs>
        <ArrowMarker id="crossing-arrow" fill="var(--n-magenta)" />
        <ArrowMarker id="crossing-ink" fill="var(--ink)" size={7} />
      </defs>
      <rect width="720" height="320" fill="var(--n-sea)" />
      <BoatTop x={300} y={260} />
      <BoatTop x={560} y={110} rotate={-90} />
      <path
        d="M300 225 C320 195 420 185 520 172 C590 162 630 150 650 128"
        {...track}
        markerEnd="url(#crossing-arrow)"
      />
      <path
        d="M300 225 L300 60"
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="1.5"
        strokeDasharray="2 5"
      />
      <path
        d="M525 110 L180 110"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        markerEnd="url(#crossing-ink)"
      />
      <path d="M300 260 L540 120" stroke="var(--n-port)" strokeWidth="1.5" strokeDasharray="3 4" />
      <g className="font-grotesk" fontSize="17" fill="var(--ink)">
        <text x="250" y="305">
          {m.giveWay}
        </text>
        <text x="585" y="70">
          {m.standOn[0]}
        </text>
        <text x="585" y="88">
          {m.standOn[1]}
        </text>
        <text x="420" y="225" fill="var(--n-port)">
          {m.seesRed}
        </text>
      </g>
    </svg>
  );
}

export function Overtaking() {
  const m = useMessages().collisions.basics.overtaking;
  return (
    <svg viewBox="0 0 720 300" role="img" aria-label={m.ariaLabel} className={svgClass}>
      <defs>
        <ArrowMarker id="overtaking-arrow" fill="var(--n-magenta)" />
      </defs>
      <rect width="720" height="300" fill="var(--n-sea)" />
      {/* Sternlight sector: 67.5 degrees each side of dead astern, 22.5 abaft the beam. */}
      <path d="M470 150 L344 455 A330 330 0 0 1 344 -155 Z" fill="var(--n-hull)" opacity=".55" />
      <BoatTop x={470} y={150} rotate={90} />
      <BoatTop x={170} y={175} rotate={90} />
      <path
        d="M205 175 C300 170 330 200 420 205 C500 210 560 200 640 185"
        {...track}
        markerEnd="url(#overtaking-arrow)"
      />
      <g className="font-grotesk" fontSize="17" fill="var(--ink)">
        <text x="440" y="120">
          {m.overtaken}
        </text>
        <text x="110" y="225">
          {m.overtaking}
        </text>
        <text x="250" y="40">
          {m.sector}
        </text>
        <text x="360" y="280" textAnchor="middle">
          {m.note}
        </text>
      </g>
    </svg>
  );
}
