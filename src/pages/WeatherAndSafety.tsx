import { BEAUFORT, RADIO_CALLS } from '../data/weather';
import { useMessages } from '../i18n/context';
import { fmt } from '../i18n/format';
import type { Messages } from '../i18n/messages';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { KeyBox } from '../components/layout/KeyBox';
import { PrevNext } from '../components/layout/PrevNext';
import { Bullets, Intro, SubHeading } from '../components/layout/Prose';
import { Rich } from '../components/layout/Rich';
import { SimpleTable } from '../components/layout/SimpleTable';
import { WindRose } from '../components/interactive/WindRose';
import { ManOverboard } from '../components/diagrams/ManOverboard';

/** Topics 12 and 13 of the prototype: weather and Adriatic winds, safety and distress (lines 972 to 1067). */
export function WeatherAndSafety() {
  const m = useMessages();
  const w = m.weather;
  const s = m.safety;
  return (
    <>
      <PageHeading route="weatherAndSafety">
        <p className="prose-body mt-6">{m.routes.weatherAndSafety.description}</p>
      </PageHeading>

      <TopicSection topic="weather" tone="ground">
        <Intro text={w.intro} />
        <WindRose />
        <SubHeading>{w.compare.title}</SubHeading>
        <SimpleTable headers={w.compare.headers} rows={w.compare.rows} />
        <SubHeading>{w.beaufort.title}</SubHeading>
        <SimpleTable
          headers={w.beaufort.headers}
          rows={BEAUFORT.map((b) => [
            forces(w.beaufort, b.force),
            w.beaufort.rows[b.id].name,
            knots(w.beaufort, b.id, b.knots),
            w.beaufort.rows[b.id].sea,
          ])}
        />
        <CardGrid cards={w.cards} columns={3} />
      </TopicSection>

      <TopicSection topic="safety" tone="inverse">
        <Intro text={s.intro} />
        <div className="my-8 grid gap-6 md:grid-cols-3">
          {RADIO_CALLS.map((id) => (
            <div key={id} className="border border-ink p-6">
              <h3 className="font-grotesk text-2xl font-medium">{s.calls[id].title}</h3>
              <p className="mt-2 text-soft">{s.calls[id].text}</p>
            </div>
          ))}
        </div>
        <KeyBox title={s.numbers.title}>
          <Bullets items={s.numbers.items} />
        </KeyBox>

        <SubHeading>{s.mayday.title}</SubHeading>
        <Steps items={s.mayday.steps} />

        <SubHeading>{s.overboard.title}</SubHeading>
        <Figure caption={s.overboard.ariaLabel}>
          <ManOverboard />
        </Figure>
        <Steps items={s.overboard.steps} />
        <CardGrid cards={s.cards} />

        <SubHeading>{s.signals.title}</SubHeading>
        <p className="prose-body mt-4">{s.signals.intro}</p>
        <div className="mt-3">
          <Bullets items={s.signals.items} />
        </div>
      </TopicSection>

      <PrevNext route="weatherAndSafety" tone="ground" />
    </>
  );
}

type BeaufortText = Messages['weather']['beaufort'];

/** Forces: "0", "1 i 2", "10 do 12". */
function forces(m: BeaufortText, [a, b]: readonly number[]): string {
  if (b === undefined) return String(a);
  return fmt(b - (a ?? 0) === 1 ? m.pair : m.range, { a: a ?? 0, b });
}

/** Knots: "manje od 1", "1 do 6", "48 i više". */
function knots(m: BeaufortText, id: string, [a, b]: readonly number[]): string {
  if (id === 'f0') return fmt(m.lessThan, { n: b ?? 1 });
  if (b === undefined) return fmt(m.orMore, { n: a ?? 0 });
  return fmt(m.range, { a: a ?? 0, b });
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="prose-body mt-4 list-decimal space-y-2 pl-6">
      {items.map((x) => (
        <li key={x}>
          <Rich text={x} />
        </li>
      ))}
    </ol>
  );
}
