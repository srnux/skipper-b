import { LIGHT_CARDS } from '../../data/lights';
import { useMessages } from '../../i18n/context';
import { LightIcon } from '../diagrams/LightIcon';
import { FlipCards } from './FlipCards';

/** The fifteen light and day shape cards. Prototype lightData. */
export function LightCards() {
  const m = useMessages().lights.cards;
  return (
    <FlipCards
      height={300}
      cards={LIGHT_CARDS.map((c) => ({
        id: c.id,
        name: m[c.id].name,
        asked: c.id === 'hovercraft',
        picture: <LightIcon night={c.night} day={c.day} />,
        back: <span className="mt-2 block">{m[c.id].text}</span>,
      }))}
    />
  );
}
