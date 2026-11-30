import { useEffect, useState } from 'react';
import { BUOYS, type BuoyId } from '../../data/buoys';
import { useLang, useMessages } from '../../i18n/context';
import { formatLight } from '../../lib/formatLight';
import { BuoySvg } from '../diagrams/BuoySvg';
import { ExamBadge } from '../layout/ExamBadge';

/**
 * Flip cards for the ten IALA A marks. Prerendered (and without JavaScript)
 * each card shows the drawing and the description together. After hydration
 * the cards become flip buttons: front shows the mark, back the description.
 * With reduced motion the faces swap without the turn.
 */
export function BuoyCards() {
  const lang = useLang();
  const m = useMessages();
  const [enhanced, setEnhanced] = useState(false);
  const [flipped, setFlipped] = useState<ReadonlySet<BuoyId>>(new Set());

  useEffect(() => setEnhanced(true), []);

  const toggle = (id: BuoyId) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className={`buoy-cards ${enhanced ? 'is-enhanced' : ''}`}>
      {BUOYS.map((b) => {
        const t = m.buoyage.marks[b.id];
        const front = (
          <span className="flip-face flip-front">
            <BuoySvg buoy={b} className="h-40 w-auto" />
            <span className="mt-3 block font-grotesk text-lg font-medium">{t.name}</span>
            {b.asked && <ExamBadge />}
            {enhanced && <span className="mt-2 block text-sm text-muted">{m.ui.tapToFlip}</span>}
          </span>
        );
        const back = (
          <span className="flip-face flip-back">
            <span className="block font-grotesk text-lg font-medium">{t.name}</span>
            <span className="mt-2 block">{t.description}</span>
            <span className="mt-3 block text-sm">
              <span className="label block uppercase text-muted">
                {b.lights.kind === 'rule' ? m.buoyage.lightRule : m.buoyage.lightExample}
              </span>
              {b.lights.characters.map((c) => (
                <span key={c} className="block font-grotesk">
                  {formatLight(lang, c)}
                </span>
              ))}
            </span>
          </span>
        );
        return (
          <li key={b.id}>
            {enhanced ? (
              <button
                type="button"
                className="flip-card"
                aria-pressed={flipped.has(b.id)}
                onClick={() => toggle(b.id)}
              >
                <span className="flip-inner">
                  {front}
                  {back}
                </span>
              </button>
            ) : (
              <div className="flip-static">
                {front}
                {back}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
