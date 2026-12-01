import { Rich } from './Rich';

/** Short fact cards in a grid, hairline borders, the prototype's ".cols .card". */
export function CardGrid({
  cards,
  columns = 2,
  level = 'h4',
}: {
  cards: { title: string; text: string }[];
  columns?: 2 | 3 | 4;
  /** Heading level of the card titles, "p" where cards are a summary, not sections. */
  level?: 'h3' | 'h4' | 'p';
}) {
  const Title = level;
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[columns];
  return (
    <div className={`my-8 grid gap-6 ${cols}`}>
      {cards.map((c) => (
        <div key={c.title} className="border border-ink p-6">
          <Title className="font-grotesk text-xl font-medium">{c.title}</Title>
          <p className="mt-2 text-soft">
            <Rich text={c.text} />
          </p>
        </div>
      ))}
    </div>
  );
}
