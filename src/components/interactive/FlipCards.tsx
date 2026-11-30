import { useEffect, useState, type ReactNode } from 'react';
import { useMessages } from '../../i18n/context';
import { ExamBadge } from '../layout/ExamBadge';

export interface FlipCard {
  id: string;
  name: string;
  /** The picture on the front. */
  picture: ReactNode;
  /** The description on the back. */
  back: ReactNode;
  asked?: boolean;
}

/**
 * Flip cards. Prerendered (and without JavaScript) each card shows the
 * picture and the description together. After hydration the cards become
 * flip buttons: front shows the picture, back the description.
 * With reduced motion the faces swap without the turn (styles/index.css).
 */
export function FlipCards({ cards, height = 330 }: { cards: FlipCard[]; height?: number }) {
  const m = useMessages().ui;
  const [enhanced, setEnhanced] = useState(false);
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => setEnhanced(true), []);

  const toggle = (id: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className={`flip-cards ${enhanced ? 'is-enhanced' : ''}`}>
      {cards.map((c) => {
        const front = (
          <span className="flip-face flip-front">
            {c.picture}
            <span className="mt-3 block font-grotesk text-lg font-medium">{c.name}</span>
            {c.asked && <ExamBadge />}
            {enhanced && <span className="mt-2 block text-sm text-muted">{m.tapToFlip}</span>}
          </span>
        );
        const back = (
          <span className="flip-face flip-back">
            <span className="block font-grotesk text-lg font-medium">{c.name}</span>
            {c.back}
          </span>
        );
        return (
          <li key={c.id}>
            {enhanced ? (
              <button
                type="button"
                className="flip-card"
                style={{ height }}
                aria-pressed={flipped.has(c.id)}
                onClick={() => toggle(c.id)}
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
