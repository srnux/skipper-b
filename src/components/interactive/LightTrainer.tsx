import { useEffect, useState, type JSX } from 'react';
import {
  DAY_VESSELS,
  NIGHT_VESSELS,
  aspectsFor,
  type Aspect,
  type DayVessel,
  type DayVesselId,
  type NightVessel,
  type NightVesselId,
  type SailVariant,
} from '../../data/lights';
import { useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { Glow, NIGHT, Shape } from '../diagrams/night';

/**
 * Lights and day shapes trainer (prototype types, dayTypes, drawScene,
 * drawDay, newRound, lines 1245 to 1350). Night: a random vessel from a
 * random aspect, four answers. Day: a vessel with its shapes.
 * The prerendered markup shows a fixed first round, a random one replaces
 * it after hydration, so server and client render the same tree.
 */

type Mode = 'night' | 'day' | 'mixed';
const MODE_KEY = 'skipper-trainer-mode';

type Round =
  | { kind: 'night'; vessel: NightVesselId; aspect: Aspect; sail: SailVariant; options: NightVesselId[] }
  | { kind: 'day'; vessel: DayVesselId; options: DayVesselId[] };

const FIRST: Round = {
  kind: 'night',
  vessel: 'powerUnder50',
  aspect: 'ahead',
  sail: 'none',
  options: ['powerUnder50', 'sailing', 'anchored', 'towingShort'],
};

const pick = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)] as T;
function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}
const optionsFor = <T,>(right: T, all: readonly T[]): T[] =>
  shuffle([right, ...shuffle(all.filter((x) => x !== right)).slice(0, 3)]);

function newRound(mode: Mode): Round {
  const day = mode === 'day' || (mode === 'mixed' && Math.random() < 0.5);
  if (day) {
    const v = pick(DAY_VESSELS);
    return {
      kind: 'day',
      vessel: v.id,
      options: optionsFor(
        v.id,
        DAY_VESSELS.map((d) => d.id),
      ),
    };
  }
  const v = pick(NIGHT_VESSELS) as NightVessel;
  const r = Math.random();
  const sail: SailVariant = v.sailing ? (r < 0.3 ? 'tricolour' : r < 0.55 ? 'redOverGreen' : 'none') : 'none';
  return {
    kind: 'night',
    vessel: v.id as NightVesselId,
    aspect: pick(aspectsFor(v)),
    sail,
    options: optionsFor(
      v.id as NightVesselId,
      NIGHT_VESSELS.map((n) => n.id),
    ),
  };
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 137) % 600,
  y: (i * 53) % 170,
  r: i % 3 ? 0.8 : 1.3,
}));

/**
 * The night scene. Seen from your own boat: a vessel showing you her port
 * side (red) is heading to your left, so her bow, her forward masthead light
 * and her sidelight are on the left. Showing starboard (green), all on the right.
 */
function NightScene({
  v,
  aspect,
  sail,
  label,
}: {
  v: NightVessel;
  aspect: Aspect;
  sail: SailVariant;
  label: string;
}) {
  const cx = 300;
  const top = 40;
  const dir = aspect === 'port' ? -1 : aspect === 'starboard' ? 1 : 0;
  const lights: JSX.Element[] = [];
  const add = (key: string, x: number, y: number, c: 'w' | 'r' | 'g' | 'y', r?: number, className?: string) =>
    lights.push(<Glow key={key} x={x} y={y} c={c} r={r} className={className} />);

  v.allRound.forEach((c, i) =>
    add(`a${i}`, cx, top + i * 28, c, undefined, v.flashing ? 'light-blink' : undefined),
  );
  let y = v.allRound.length ? top + v.allRound.length * 28 + 10 : 70;
  if (aspect !== 'astern' && v.mastheadVertical) {
    for (let i = 0; i < v.mastheadVertical; i++) add(`mv${i}`, cx + dir * 20, y + i * 22, 'w');
    y += (v.mastheadVertical - 1) * 22;
  }
  if (aspect !== 'astern' && v.masthead === 2) {
    // Forward light lower, towards the bow. Never shown from ahead (aspectsFor).
    add('m1', cx + dir * 55, y + 25, 'w');
    add('m2', cx - dir * 60, y, 'w');
  } else if (aspect !== 'astern' && v.masthead === 1) {
    add('m1', cx + dir * 20, y + 10, 'w');
  }
  const sy = y + 70;
  if (sail === 'tricolour') {
    if (aspect === 'ahead') {
      add('t1', cx + 9, 46, 'r', 4);
      add('t2', cx - 9, 46, 'g', 4);
    } else add('t1', cx, 46, aspect === 'port' ? 'r' : aspect === 'starboard' ? 'g' : 'w', 5);
  } else {
    if (sail === 'redOverGreen') {
      add('rg1', cx, 40, 'r');
      add('rg2', cx, 66, 'g');
    }
    if (v.sidelights) {
      if (aspect === 'ahead') {
        // Her port (red) on your right, her starboard (green) on your left.
        add('s1', cx + 26, sy, 'r');
        add('s2', cx - 26, sy, 'g');
      } else if (aspect === 'port') add('s1', cx - 40, sy, 'r');
      else if (aspect === 'starboard') add('s1', cx + 40, sy, 'g');
    }
    if (v.sternlight && aspect === 'astern') {
      add('st', cx, sy + 5, 'w');
      if (v.towing) add('tw', cx, sy - 17, 'y');
    }
  }
  return (
    <svg viewBox="0 0 600 260" role="img" aria-label={label} className="h-auto w-full border border-ink">
      <rect width="600" height="260" fill={NIGHT.deep} />
      <rect y="185" width="600" height="75" fill={NIGHT.sea} />
      <line x1="0" y1="185" x2="600" y2="185" stroke="#123049" />
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#bfd3e6" opacity=".5" />
      ))}
      {lights}
    </svg>
  );
}

function DayScene({ d, label }: { d: DayVessel; label: string }) {
  const ink = '#1d2b36';
  let hull: JSX.Element;
  if (d.hull === 'tow') {
    hull = (
      <g>
        <path d="M60 172 L220 172 L205 205 L75 205 Z" fill="#b71c1c" stroke={ink} strokeWidth="2" />
        <rect x="90" y="140" width="80" height="32" fill="#f4f4f0" stroke={ink} strokeWidth="2" />
        <line x1="130" y1="140" x2="130" y2="30" stroke={ink} strokeWidth="4" />
        <path d="M220 190 Q 330 215 420 192" stroke={ink} fill="none" strokeWidth="2" />
        <path d="M410 180 L570 180 L560 208 L420 208 Z" fill="#5a5f63" stroke={ink} strokeWidth="2" />
        <line x1="490" y1="180" x2="490" y2="95" stroke={ink} strokeWidth="4" />
        <g transform="translate(130 70) scale(1.5)">
          <Shape type="diamond" fill="#111111" />
        </g>
        <g transform="translate(490 120) scale(1.5)">
          <Shape type="diamond" fill="#111111" />
        </g>
      </g>
    );
  } else if (d.hull === 'sail') {
    hull = (
      <g>
        <path d="M205 178 L420 178 L400 205 L220 205 Z" fill="#f4f4f0" stroke={ink} strokeWidth="2" />
        <line x1="320" y1="178" x2="320" y2="28" stroke={ink} strokeWidth="4" />
        <line x1="320" y1="34" x2="210" y2="176" stroke={ink} strokeWidth="1.5" />
        {d.sailsSet ? (
          <>
            <path d="M324 36 L324 170 L410 170 Z" fill="#ffffff" stroke="#99aaaa" />
            <path d="M316 40 L316 170 L222 170 Z" fill="#ffffff" stroke="#99aaaa" />
          </>
        ) : (
          <>
            <path d="M324 150 L324 170 L340 170 Z" fill="#ffffff" stroke="#99aaaa" />
            <path d="M405 182 Q 430 186 455 182" stroke="#ffffff" fill="none" strokeWidth="2" opacity=".8" />
          </>
        )}
      </g>
    );
  } else {
    hull = (
      <g>
        <path d="M170 172 L440 172 L420 208 L195 208 Z" fill="#b71c1c" stroke={ink} strokeWidth="2" />
        <rect x="190" y="160" width="250" height="12" fill={ink} />
        <rect x="235" y="128" width="110" height="32" fill="#f4f4f0" stroke={ink} strokeWidth="2" />
        {[250, 272, 294, 316].map((x) => (
          <rect key={x} x={x} y="137" width="14" height="10" fill={ink} />
        ))}
        <line x1="300" y1="128" x2="300" y2="16" stroke={ink} strokeWidth="4" />
      </g>
    );
  }
  const mx = d.hull === 'sail' ? (d.forward ? 262 : 320) : 300;
  const y0 = d.forward ? 96 : d.hull === 'sail' ? 52 : ([56, 46, 36][d.shapes.length - 1] ?? 56);
  return (
    <svg viewBox="0 0 600 260" role="img" aria-label={label} className="h-auto w-full border border-ink">
      <rect width="600" height="185" fill="#b4daf0" />
      <rect y="185" width="600" height="75" fill="#2f6e93" />
      <path
        d="M0 200 Q 40 195 80 200 T 160 200 T 240 200 T 320 200 T 400 200 T 480 200 T 560 200 T 640 200"
        stroke="#5c93b3"
        fill="none"
      />
      {hull}
      {d.hull !== 'tow' &&
        d.shapes.map((t, i) => (
          <g key={i} transform={`translate(${mx} ${y0 + i * 32}) scale(1.5)`}>
            <Shape type={t} fill="#111111" />
          </g>
        ))}
    </svg>
  );
}

export function LightTrainer() {
  const m = useMessages().lights.trainer;
  const [mode, setMode] = useState<Mode>('mixed');
  const [round, setRound] = useState<Round>(FIRST);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, all: 0 });

  useEffect(() => {
    let stored: Mode = 'mixed';
    try {
      const v = window.localStorage.getItem(MODE_KEY);
      if (v === 'night' || v === 'day' || v === 'mixed') stored = v;
    } catch {
      // Blocked storage: default mode.
    }
    setMode(stored);
    setRound(newRound(stored));
  }, []);

  const next = (m2: Mode = mode) => {
    setRound(newRound(m2));
    setChosen(null);
  };

  const chooseMode = (m2: Mode) => {
    setMode(m2);
    try {
      window.localStorage.setItem(MODE_KEY, m2);
    } catch {
      // Not remembered.
    }
    next(m2);
  };

  const answer = (id: string) => {
    if (chosen) return;
    setChosen(id);
    setScore((s) => ({ ok: s.ok + (id === round.vessel ? 1 : 0), all: s.all + 1 }));
  };

  const nameOf = (id: string) =>
    round.kind === 'night' ? m.nightVessels[id as NightVesselId] : m.dayVessels[id as DayVesselId].name;

  let explanation = '';
  if (round.kind === 'day') explanation = m.dayVessels[round.vessel].explain;
  else {
    const v = NIGHT_VESSELS.find((n) => n.id === round.vessel) as NightVessel;
    const parts = [m.aspects[round.aspect]];
    if (v.flashing) parts.push(m.extra.hovercraft);
    if (round.sail === 'tricolour') parts.push(m.extra.tricolour);
    else if (round.sail === 'redOverGreen') parts.push(m.extra.redOverGreen);
    else if (v.towing && round.aspect === 'astern') parts.push(m.extra.towAstern);
    else if (v.towing) parts.push(fmt(m.extra.towMasthead, { n: v.mastheadVertical ?? 2 }));
    else if (v.sailing) parts.push(m.extra.sailNoMasthead);
    explanation = parts.join(' ');
  }

  return (
    <div className="mt-12 border border-ink p-6">
      <h3 className="font-grotesk text-2xl">{m.title}</h3>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={m.modesLabel} className="flex">
          {(['night', 'day', 'mixed'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={mode === k}
              onClick={() => chooseMode(k)}
              className="label -ml-px border border-ink px-3 py-1 transition-colors duration-150 first:ml-0 hover:bg-ink hover:text-ground aria-pressed:bg-ink aria-pressed:text-ground"
            >
              {m.modes[k]}
            </button>
          ))}
        </div>
        <p className="label text-muted" aria-live="polite">
          {fmt(m.score, score)}
        </p>
      </div>
      <p className="mt-4 font-medium">{round.kind === 'night' ? m.nightQuestion : m.dayQuestion}</p>
      <div className="mt-3">
        {round.kind === 'night' ? (
          <NightScene
            v={NIGHT_VESSELS.find((n) => n.id === round.vessel) as NightVessel}
            aspect={round.aspect}
            sail={round.sail}
            label={m.nightScene}
          />
        ) : (
          <DayScene d={DAY_VESSELS.find((d) => d.id === round.vessel) as DayVessel} label={m.dayScene} />
        )}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {round.options.map((id) => {
          const right = chosen !== null && id === round.vessel;
          const wrong = chosen === id && id !== round.vessel;
          return (
            <button
              key={id}
              type="button"
              onClick={() => answer(id)}
              aria-disabled={chosen !== null}
              className={`border px-4 py-3 text-left transition-colors duration-150 ${
                right
                  ? 'border-2 border-ink font-medium'
                  : wrong
                    ? 'border-ink line-through'
                    : 'border-ink hover:bg-ink hover:text-ground'
              }`}
            >
              {right && '✓ '}
              {wrong && '✗ '}
              {nameOf(id)}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[1.5em]">
        {chosen &&
          `${chosen === round.vessel ? m.right : fmt(m.wrong, { name: nameOf(round.vessel) })} ${explanation}`}
      </p>
      <button type="button" className="btn-outline mt-4" onClick={() => next()}>
        {m.next}
      </button>
    </div>
  );
}
