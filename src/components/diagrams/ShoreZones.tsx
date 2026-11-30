import { useMessages } from '../../i18n/context';
import { Bullets } from '../layout/Prose';

/**
 * Distance from shore and speed limits (DOMAIN_RULES.md, Regulations).
 * Prototype lines 349 to 377. The zone widths are not to scale.
 */
export function ShoreZones() {
  const m = useMessages().boatAndRules.regulations.zones;
  return (
    <>
      <svg
        viewBox="0 0 720 300"
        role="img"
        aria-label={m.ariaLabel}
        className="h-auto w-full border border-ink"
      >
        <rect width="720" height="300" fill="var(--n-sea)" />
        <rect x="0" width="50" height="300" fill="var(--n-land)" />
        <path d="M50 0 L50 300" stroke="var(--ink)" strokeWidth="2" />
        <rect x="50" width="90" height="300" fill="var(--n-port)" opacity=".22" />
        <rect x="140" width="150" height="300" fill="var(--n-yellow)" opacity=".28" />
        <rect x="290" width="200" height="300" fill="var(--n-yellow)" opacity=".14" />
        <rect x="490" width="230" height="300" fill="var(--n-starboard)" opacity=".14" />
        <g stroke="var(--ink)" strokeDasharray="5 5">
          <line x1="140" y1="0" x2="140" y2="300" />
          <line x1="290" y1="0" x2="290" y2="300" />
          <line x1="490" y1="0" x2="490" y2="300" />
        </g>
        <g className="font-grotesk" fill="var(--ink)" textAnchor="middle">
          <text x="30" y="160" fontSize="18" transform="rotate(-90 30 160)">
            {m.shore}
          </text>
          <text x="95" y="40" fontSize="16">
            {m.zone50[0]}
          </text>
          <text x="95" y="60" fontSize="14">
            {m.zone50[1]}
          </text>
          <text x="215" y="40" fontSize="16">
            {m.zone150}
          </text>
          <text x="390" y="40" fontSize="16">
            {m.zone300}
          </text>
          <text x="605" y="40" fontSize="16">
            {m.beyond}
          </text>
          {m.noPowerBoats.map((line, i) => (
            <text key={line} x="95" y={110 + i * 17} fontSize="13">
              {line}
            </text>
          ))}
          <text x="215" y="130" fontSize="34" fontWeight="500">
            5
          </text>
          <text x="215" y="152" fontSize="14">
            {m.knotsMax}
          </text>
          <text x="390" y="130" fontSize="34" fontWeight="500">
            8
          </text>
          <text x="390" y="152" fontSize="14">
            {m.knotsMax}
          </text>
          <text x="605" y="130" fontSize="22" fontWeight="500">
            {m.planing}
          </text>
          <text x="605" y="152" fontSize="14">
            {m.planingNote}
          </text>
        </g>
        <g transform="translate(600 225)">
          <circle r="44" fill="none" stroke="var(--n-port)" strokeWidth="2" strokeDasharray="4 4" />
          <circle r="7" fill="var(--n-port)" />
          <rect x="-2" y="-28" width="4" height="22" fill="var(--ink)" />
          <path d="M2 -28 L18 -22 L2 -16 Z" fill="var(--n-port)" />
        </g>
        <text x="605" y="288" className="font-grotesk" fontSize="13" textAnchor="middle" fill="var(--ink)">
          {m.diver}
        </text>
      </svg>
      <div className="border border-t-0 border-ink px-5 py-4 text-sm">
        <Bullets items={[m.beaches, m.vessels]} />
      </div>
    </>
  );
}
