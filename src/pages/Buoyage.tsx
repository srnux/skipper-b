import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { KeyBox } from '../components/layout/KeyBox';
import { ExamBadge } from '../components/layout/ExamBadge';
import { PrevNext } from '../components/layout/PrevNext';
import { HarbourEntry } from '../components/diagrams/HarbourEntry';
import { BuoyCards } from '../components/interactive/BuoyCards';

/** Topic 8 of the prototype: buoyage IALA A (prototype lines 658 to 685 and 1368 to 1413). */
export function Buoyage() {
  const m = useMessages().buoyage;
  return (
    <>
      <PageHeading route="buoyage">
        <p className="prose-body mt-6 text-soft">{m.intro}</p>
      </PageHeading>
      <TopicSection topic="buoyage" tone="ground">
        <HarbourEntry />
        <KeyBox
          title={
            <>
              {m.cardinal.title}
              <ExamBadge />
            </>
          }
        >
          <ul className="list-disc space-y-2 pl-5">
            {m.cardinal.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </KeyBox>
        <h2 className="mt-12 text-3xl">{m.cardsTitle}</h2>
        <p className="mt-4 max-w-prose text-sm text-muted">{m.legend}</p>
        <BuoyCards />
      </TopicSection>
      <PrevNext route="buoyage" tone="inverse" />
    </>
  );
}
