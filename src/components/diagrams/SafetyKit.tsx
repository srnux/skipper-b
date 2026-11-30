import type { ReactNode } from 'react';
import { useMessages } from '../../i18n/context';

/**
 * Basic safety equipment. Prototype lines 407 to 417.
 * Object colours (orange life jacket, red extinguisher) are what the real
 * items look like, so they are fixed and do not follow the theme.
 */
const ORANGE = '#f57c00';
const RED = '#e53935';
const DARK_RED = '#c62828';
const FLARE_RED = '#d32f2f';
const AMBER = '#ffb300';
const GREEN = '#2e7d32';

function Item({ x, label, children }: { x: number; label: [string, string]; children: ReactNode }) {
  return (
    <g transform={`translate(${x} 80)`}>
      {children}
      <text y="62">{label[0]}</text>
      <text y="78">{label[1]}</text>
    </g>
  );
}

export function SafetyKit() {
  const m = useMessages().boatAndRules.equipment.kit;
  return (
    <svg
      viewBox="0 0 720 210"
      role="img"
      aria-label={m.ariaLabel}
      className="h-auto w-full border border-ink"
    >
      <rect width="720" height="210" fill="var(--ground)" />
      <g className="font-grotesk" fontSize="14" fill="var(--ink)" textAnchor="middle">
        <Item x={60} label={m.lifejacket}>
          <path
            d="M-24 -40 L-8 -40 L0 -28 L8 -40 L24 -40 L28 30 L-28 30 Z"
            fill={ORANGE}
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
          <line x1="-20" y1="0" x2="20" y2="0" stroke="#ffffff" strokeWidth="4" />
        </Item>
        <Item x={155} label={m.lifebuoy}>
          <circle r="32" fill={RED} />
          <circle r="15" fill="var(--ground)" />
          <g stroke="#ffffff" strokeWidth="8">
            <line x1="0" y1="-32" x2="0" y2="-16" />
            <line x1="0" y1="32" x2="0" y2="16" />
            <line x1="-32" y1="0" x2="-16" y2="0" />
            <line x1="32" y1="0" x2="16" y2="0" />
          </g>
        </Item>
        <Item x={245} label={m.extinguisher}>
          <rect x="-13" y="-30" width="26" height="62" rx="8" fill={DARK_RED} />
          <rect x="-6" y="-42" width="12" height="12" fill="var(--ink)" />
          <path d="M6 -38 L22 -46" stroke="var(--ink)" strokeWidth="3" />
        </Item>
        <Item x={330} label={m.anchor}>
          <g fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round">
            <line x1="0" y1="-36" x2="0" y2="28" />
            <line x1="-14" y1="-24" x2="14" y2="-24" />
            <path d="M-26 10 C-22 30 22 30 26 10" />
            <circle cx="0" cy="-40" r="5" />
          </g>
        </Item>
        <Item x={415} label={m.oars}>
          <g stroke="var(--ink)" strokeWidth="4">
            <line x1="-16" y1="-36" x2="10" y2="26" />
            <line x1="16" y1="-36" x2="-10" y2="26" />
          </g>
          <ellipse cx="11" cy="28" rx="6" ry="12" fill="var(--ink-muted)" transform="rotate(-22 11 28)" />
          <ellipse cx="-11" cy="28" rx="6" ry="12" fill="var(--ink-muted)" transform="rotate(22 -11 28)" />
        </Item>
        <Item x={500} label={m.flares}>
          <rect x="-18" y="-30" width="10" height="50" fill={FLARE_RED} />
          <rect x="-4" y="-30" width="10" height="50" fill={FLARE_RED} />
          <rect x="10" y="-30" width="10" height="50" fill={ORANGE} />
          <circle cx="-13" cy="-36" r="5" fill={AMBER} />
          <circle cx="1" cy="-36" r="5" fill={AMBER} />
        </Item>
        <Item x={585} label={m.firstAid}>
          <rect x="-26" y="-20" width="52" height="40" rx="4" fill={GREEN} />
          <g stroke="#ffffff" strokeWidth="6">
            <line x1="0" y1="-11" x2="0" y2="11" />
            <line x1="-11" y1="0" x2="11" y2="0" />
          </g>
        </Item>
        <Item x={665} label={m.torch}>
          <rect x="-10" y="-14" width="34" height="22" rx="4" fill="var(--ink)" />
          <path d="M-10 -18 L-30 -26 L-30 12 L-10 4 Z" fill="var(--n-yellow)" />
        </Item>
      </g>
    </svg>
  );
}
