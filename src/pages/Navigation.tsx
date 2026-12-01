import { useLang, useMessages } from '../i18n/context';
import { routePath } from '../i18n/paths';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { KeyBox } from '../components/layout/KeyBox';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { Bullets, Intro, SubHeading } from '../components/layout/Prose';
import { PrevNext } from '../components/layout/PrevNext';
import { Globe } from '../components/diagrams/Globe';
import { ChartExcerpt } from '../components/diagrams/ChartExcerpt';
import { SpeedCalculator } from '../components/interactive/SpeedCalculator';
import { CourseConversion } from '../components/interactive/CourseConversion';

/** Topics 9 and 10 of the prototype: chart and navigation basics, compass and course (lines 687 to 783, 1414 to 1486). */
export function Navigation() {
  const m = useMessages();
  const lang = useLang();
  const n = m.navigation;
  const k = m.compass;
  return (
    <>
      <PageHeading route="navigation">
        <p className="prose-body mt-6">{m.routes.navigation.description}</p>
      </PageHeading>

      <TopicSection topic="navigation" tone="ground">
        <Intro text={n.intro} />
        <div className="my-10">
          <Globe />
        </div>
        <CardGrid cards={n.cards} level="h3" />
        <div className="my-10">
          <ChartExcerpt />
        </div>
        <SubHeading>{n.calculator.title}</SubHeading>
        <Figure caption={n.calculator.caption}>
          <SpeedCalculator />
        </Figure>
        <p>
          <a href={routePath(lang, 'chartWork')} className="underline hover:no-underline">
            {n.chartWorkLink} {'→'}
          </a>
        </p>
        <KeyBox title={n.publications.title}>{n.publications.text}</KeyBox>
      </TopicSection>

      <TopicSection topic="compass" tone="inverse">
        <Intro text={k.intro} />
        <div className="my-8">
          <CourseConversion />
        </div>
        <KeyBox title={k.formula.title}>
          <Bullets items={k.formula.items} />
          <p className="mt-3">{k.formula.note}</p>
        </KeyBox>
      </TopicSection>

      <PrevNext route="navigation" tone="ground" />
    </>
  );
}
