import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { KeyBox } from '../components/layout/KeyBox';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { ExamBadge } from '../components/layout/ExamBadge';
import { Intro, SubHeading } from '../components/layout/Prose';
import { PriorityTable } from '../components/layout/PriorityTable';
import { PrevNext } from '../components/layout/PrevNext';
import { Tabs } from '../components/interactive/Tabs';
import { ScenarioPlayer } from '../components/interactive/ScenarioPlayer';
import { ScenarioSolutions } from '../components/interactive/ScenarioSolutions';
import { Crossing, HeadOn, Overtaking } from '../components/diagrams/BasicSituations';
import { SailingRules } from '../components/diagrams/SailingRules';

/** Topic 5 of the prototype: collision avoidance (lines 425 to 537 and 1804 to 1940). */
export function CollisionAvoidance() {
  const m = useMessages();
  const c = m.collisions;
  return (
    <>
      <PageHeading route="collisionAvoidance">
        <p className="prose-body mt-6">{c.intro}</p>
      </PageHeading>

      <TopicSection topic="collisions" tone="ground">
        <h2 className="text-3xl">{c.basics.title}</h2>
        <Tabs
          label={c.basics.title}
          tabs={[
            { title: c.basics.headOn.tab, content: <HeadOn /> },
            { title: c.basics.crossing.tab, content: <Crossing /> },
            { title: c.basics.overtaking.tab, content: <Overtaking /> },
          ]}
        />
        <KeyBox title={c.redGreen.title}>{c.redGreen.text}</KeyBox>

        <SubHeading>{c.priority.title}</SubHeading>
        <p className="prose-body mt-4">{c.priority.intro}</p>
        <PriorityTable />

        <h3 className="mt-12 text-2xl md:text-3xl">
          {c.examples.title}
          <ExamBadge />
        </h3>
        <p className="mt-2 text-sm text-muted">{c.examples.askedNote}</p>
        <div className="mt-4">
          <Intro text={c.examples.intro} />
        </div>
        <ScenarioPlayer />
        <ScenarioSolutions />

        <SubHeading>{c.sailing.title}</SubHeading>
        <Figure caption={c.sailing.caption}>
          <SailingRules />
        </Figure>
        <CardGrid cards={c.sailing.cards} level="h3" />
      </TopicSection>

      <PrevNext route="collisionAvoidance" tone="inverse" />
    </>
  );
}
