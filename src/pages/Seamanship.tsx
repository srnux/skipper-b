import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { KeyBox } from '../components/layout/KeyBox';
import { PrevNext } from '../components/layout/PrevNext';
import { Intro, SubHeading } from '../components/layout/Prose';
import { Rich } from '../components/layout/Rich';
import { Anchoring } from '../components/diagrams/Anchoring';

/** Topics 14 and 15 of the prototype: manoeuvring, mooring and anchoring, engine (lines 1069 to 1130). */
export function Seamanship() {
  const m = useMessages();
  const s = m.seamanship;
  return (
    <>
      <PageHeading route="seamanship">
        <p className="prose-body mt-6">{m.routes.seamanship.description}</p>
      </PageHeading>

      <TopicSection topic="seamanship" tone="ground">
        <Intro text={s.intro} />
        <CardGrid cards={s.cards} level="h3" />

        <SubHeading>{s.anchoring.title}</SubHeading>
        <Figure caption={s.anchoring.ariaLabel}>
          <Anchoring />
        </Figure>
        <Steps items={s.anchoring.steps} />

        <KeyBox title={s.mooring.title}>
          <p>{s.mooring.intro}</p>
          <Steps items={s.mooring.steps} />
          <p className="mt-3">{s.mooring.warning}</p>
        </KeyBox>

        <SubHeading>{s.knots.title}</SubHeading>
        <CardGrid cards={s.knots.cards} columns={3} />
      </TopicSection>

      <TopicSection topic="engine" tone="inverse">
        <Intro text={m.engine.intro} />
        <CardGrid cards={m.engine.cards} columns={3} level="h3" />
      </TopicSection>

      <PrevNext route="seamanship" tone="ground" />
    </>
  );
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
