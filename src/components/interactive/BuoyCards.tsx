import { BUOYS } from '../../data/buoys';
import { useLang, useMessages } from '../../i18n/context';
import { formatLight } from '../../lib/formatLight';
import { BuoySvg } from '../diagrams/BuoySvg';
import { FlipCards } from './FlipCards';

/** Flip cards for the ten IALA A marks. */
export function BuoyCards() {
  const lang = useLang();
  const m = useMessages().buoyage;
  return (
    <FlipCards
      cards={BUOYS.map((b) => ({
        id: b.id,
        name: m.marks[b.id].name,
        asked: b.asked,
        picture: <BuoySvg buoy={b} className="h-40 w-auto" />,
        back: (
          <>
            <span className="mt-2 block">{m.marks[b.id].description}</span>
            <span className="mt-3 block text-sm">
              <span className="label block uppercase text-muted">
                {b.lights.kind === 'rule' ? m.lightRule : m.lightExample}
              </span>
              {b.lights.characters.map((c) => (
                <span key={c} className="block font-grotesk">
                  {formatLight(lang, c)}
                </span>
              ))}
            </span>
          </>
        ),
      }))}
    />
  );
}
