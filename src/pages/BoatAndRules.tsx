import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { KeyBox } from '../components/layout/KeyBox';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { Bullets, Intro, SubHeading } from '../components/layout/Prose';
import { PrevNext } from '../components/layout/PrevNext';
import { BoatSideView, BoatTopView } from '../components/diagrams/BoatParts';
import { ShoreZones } from '../components/diagrams/ShoreZones';
import { SafetyKit } from '../components/diagrams/SafetyKit';

/** Topics 2 to 4 of the prototype: the boat, regulations and distance from shore, documents and equipment (lines 294 to 423). */
export function BoatAndRules() {
  const m = useMessages();
  const { boat, regulations, equipment } = m.boatAndRules;
  return (
    <>
      <PageHeading route="boatAndRules">
        <p className="prose-body mt-6">{m.routes.boatAndRules.description}</p>
      </PageHeading>

      <TopicSection topic="boat" tone="ground">
        <Intro text={boat.intro} />
        <Figure caption={boat.top.caption}>
          <BoatTopView />
        </Figure>
        <Figure caption={boat.side.caption}>
          <BoatSideView />
        </Figure>
        <CardGrid cards={boat.cards} level="h3" />
      </TopicSection>

      <TopicSection topic="regulations" tone="inverse">
        <Intro text={regulations.intro} />
        <Figure caption={regulations.zones.caption}>
          <ShoreZones />
        </Figure>
        <KeyBox title={regulations.key.title}>
          <Bullets items={regulations.key.items} />
        </KeyBox>
        <SubHeading>{regulations.dutiesTitle}</SubHeading>
        <CardGrid cards={regulations.duties} />
      </TopicSection>

      <TopicSection topic="equipment" tone="ground">
        <Intro text={equipment.intro} />
        <SubHeading>{equipment.documentsTitle}</SubHeading>
        <CardGrid cards={equipment.documents} />
        <SubHeading>{equipment.safetyTitle}</SubHeading>
        <Figure caption={equipment.kit.caption}>
          <SafetyKit />
        </Figure>
        <KeyBox title={equipment.key.title}>{equipment.key.text}</KeyBox>
      </TopicSection>

      <PrevNext route="boatAndRules" tone="inverse" />
    </>
  );
}
