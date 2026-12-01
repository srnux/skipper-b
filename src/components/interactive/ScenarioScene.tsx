import type { Ref } from 'react';
import type { Scenario, ScenarioBoat, VesselKind } from '../../data/scenarios';
import { standOnBoat } from '../../data/scenarios';
import type { Messages } from '../../i18n/messages';
import { ArrowMarker } from '../diagrams/Arrow';

/**
 * The drawing of one collision scenario: background, planned courses,
 * the tracks shown so far and the boats. Pure markup, the player moves the
 * boats by writing their transform attributes directly.
 */
const HULL: Record<VesselKind, string> = {
  power: 'var(--ink)',
  sailing: '#1e5bb8',
  fishing: '#7b4b2a',
  notUnderCommand: '#5b5b5b',
  large: '#333333',
};

export type Texts = Messages['collisions']['examples'];

function Background({ kind, t }: { kind: Scenario['background']; t: Texts }) {
  const label = { className: 'font-grotesk', fontSize: 16 } as const;
  if (kind === 'port') {
    return (
      <g>
        <rect width="720" height="185" fill="var(--n-sea-shallow)" opacity=".45" />
        <rect width="720" height="34" fill="var(--n-land)" />
        <text x="40" y="24" {...label} fill="var(--ink)">
          {t.port.shore}
        </text>
        <text x="40" y="120" {...label} fill="var(--ink-muted)">
          {t.port.basin}
        </text>
        <text x="40" y="250" {...label} fill="var(--ink-muted)">
          {t.port.sea}
        </text>
        <rect x="0" y="170" width="328" height="22" fill="var(--n-land)" stroke="var(--ink)" />
        <rect x="392" y="170" width="328" height="22" fill="var(--n-land)" stroke="var(--ink)" />
        <text x="130" y="186" className="font-grotesk" fontSize="14" fill="var(--ink)">
          {t.port.breakwater}
        </text>
        <text x="540" y="186" className="font-grotesk" fontSize="14" fill="var(--ink)">
          {t.port.breakwater}
        </text>
        <circle cx="322" cy="181" r="7" fill="var(--buoy-red)" />
        <circle cx="398" cy="181" r="7" fill="var(--buoy-green)" />
      </g>
    );
  }
  if (kind === 'channel') {
    return (
      <g>
        <rect x="0" y="0" width="40" height="420" fill="var(--n-land)" />
        <rect x="680" y="0" width="40" height="420" fill="var(--n-land)" />
        <rect x="250" width="220" height="420" fill="var(--n-sea-shallow)" opacity=".6" />
        <text
          x="360"
          y="20"
          textAnchor="middle"
          className="font-grotesk"
          fontSize="15"
          fill="var(--ink-muted)"
        >
          {t.channel}
        </text>
        {[60, 200, 340].map((y) => (
          <g key={y}>
            <rect x="262" y={y} width="12" height="18" fill="var(--buoy-red)" />
            <path d={`M452 ${y + 18} L458 ${y} L464 ${y + 18} Z`} fill="var(--buoy-green)" />
          </g>
        ))}
      </g>
    );
  }
  return null;
}

/** Where a track starts from the boat's own position, as one path for the animation. */
export const motionPath = (b: ScenarioBoat): string => `M${b.x} ${b.y} ${b.track.replace(/^M/, 'L')}`;

export function trackStyle(s: Scenario, i: number) {
  const b = s.boats[i] as ScenarioBoat;
  if (b.breaksRules) return { color: 'var(--n-port)', marker: 'sc-red' };
  if (i === standOnBoat(s)) return { color: 'var(--n-starboard)', marker: 'sc-green' };
  return { color: 'var(--n-magenta)', marker: 'sc-magenta' };
}

export function BoatShape({ b, t }: { b: ScenarioBoat; t: Texts }) {
  const large = b.kind === 'large';
  const fill = HULL[b.kind];
  return (
    <>
      <circle r={large ? 60 : 42} fill="transparent" />
      <circle className="sc-focus" r={large ? 64 : 46} fill="none" stroke="transparent" strokeWidth="3" />
      <g className="sc-rot" transform={`rotate(${b.heading})`}>
        <g transform={large ? 'scale(1.7)' : undefined}>
          <path
            d="M0 -36 C14 -20 16 8 13 30 L-13 30 C-16 8 -14 -20 0 -36 Z"
            fill={fill}
            stroke="var(--n-sea)"
            strokeWidth="1.5"
          />
          {b.kind === 'sailing' && <path d="M-2 -24 L-2 22 L-26 18 Z" fill="#ffffff" stroke="#1e5bb8" />}
          {b.kind === 'fishing' && (
            <g fill="none" stroke="#7b4b2a" strokeDasharray="3 4">
              <path d="M0 32 L-40 110 M0 32 L40 110" />
              <path d="M-40 110 Q0 125 40 110" />
            </g>
          )}
        </g>
      </g>
      <circle r="15" fill="#ffffff" stroke={fill} strokeWidth="2" />
      <text
        y="6"
        textAnchor="middle"
        className="font-grotesk"
        fontWeight="500"
        fontSize="18"
        fill="#10283d"
        aria-hidden="true"
      >
        {b.label}
      </text>
      {b.kind === 'notUnderCommand' && (
        <>
          <circle cx="26" cy="-30" r="6" fill="#111111" />
          <circle cx="26" cy="-16" r="6" fill="#111111" />
        </>
      )}
      <text
        x={large ? 75 : 0}
        y={large ? 0 : b.y > 300 ? -46 : 52}
        textAnchor="middle"
        className="font-grotesk"
        fontSize="15"
        fill="var(--ink-muted)"
        aria-hidden="true"
      >
        {t.kinds[b.kind]}
      </text>
    </>
  );
}

export function ScenarioScene({
  scenario,
  t,
  title,
  shownTracks,
  trackLabels,
  boatProps,
  motionRefs,
}: {
  scenario: Scenario;
  t: Texts;
  title: string;
  shownTracks: readonly number[];
  trackLabels: Partial<Record<'A' | 'B' | 'C', string>> | undefined;
  /** Extra props per boat group (click, keyboard, refs), from the player. */
  boatProps?: (i: number) => Record<string, unknown> & { ref?: Ref<SVGGElement> };
  motionRefs?: (i: number) => Ref<SVGPathElement>;
}) {
  return (
    <svg viewBox="0 0 720 420" role="group" aria-label={title} className="h-auto w-full border border-ink">
      <defs>
        <ArrowMarker id="sc-green" fill="var(--n-starboard)" />
        <ArrowMarker id="sc-red" fill="var(--n-port)" />
        <ArrowMarker id="sc-magenta" fill="var(--n-magenta)" />
      </defs>
      <rect width="720" height="420" fill="var(--n-sea)" />
      <Background kind={scenario.background} t={t} />
      {scenario.boats.map((b) => (
        <path
          key={`plan-${b.label}`}
          d={b.plan}
          stroke="var(--ink-muted)"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
        />
      ))}
      {shownTracks.map((i) => {
        const b = scenario.boats[i] as ScenarioBoat;
        const style = trackStyle(scenario, i);
        const label = trackLabels?.[b.label];
        return (
          <g key={`track-${b.label}`}>
            <path
              d={b.track}
              stroke={style.color}
              strokeWidth="3"
              opacity=".6"
              fill="none"
              strokeDasharray={b.waits || b.breaksRules ? '8 5' : undefined}
              markerEnd={`url(#${style.marker})`}
            />
            {label && b.labelAt && (
              <text
                x={b.labelAt[0]}
                y={b.labelAt[1]}
                className="font-grotesk"
                fontSize="16"
                fill={style.color}
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
      {scenario.boats.map((b, i) => (
        <g key={`boat-${b.label}`} transform={`translate(${b.x} ${b.y})`} {...boatProps?.(i)}>
          <BoatShape b={b} t={t} />
        </g>
      ))}
      {/* Invisible motion paths, read with getPointAtLength. */}
      <g fill="none" stroke="none" aria-hidden="true">
        {motionRefs &&
          scenario.boats.map((b, i) => (
            <path key={`motion-${b.label}`} ref={motionRefs(i)} d={motionPath(b)} />
          ))}
      </g>
    </svg>
  );
}
