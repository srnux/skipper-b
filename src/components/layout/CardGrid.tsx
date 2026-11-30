import { Rich } from './Rich';

/** Short fact cards in a grid, hairline borders, the prototype's ".cols .card". */
export function CardGrid({
  cards,
  columns = 2,
}: {
  cards: { title: string; text: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[columns];
  return (
    <div className={`my-8 grid gap-6 ${cols}`}>
      {cards.map((c) => (
        <div key={c.title} className="border border-ink p-6">
          <h4 className="font-grotesk text-xl font-medium">{c.title}</h4>
          <p className="mt-2 text-soft">
            <Rich text={c.text} />
          </p>
        </div>
      ))}
    </div>
  );
}
