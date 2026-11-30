import { FOG_SIGNALS, SOUND_SIGNALS } from '../data/lights';
import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { KeyBox } from '../components/layout/KeyBox';
import { CardGrid } from '../components/layout/CardGrid';
import { Figure } from '../components/layout/Figure';
import { ExamBadge } from '../components/layout/ExamBadge';
import { Rich } from '../components/layout/Rich';
import { Bullets, Intro, SubHeading } from '../components/layout/Prose';
import { SimpleTable } from '../components/layout/SimpleTable';
import { PrevNext } from '../components/layout/PrevNext';
import { LightArcs } from '../components/diagrams/LightArcs';
import { SailingLights } from '../components/diagrams/SailingLights';
import { TowingLights } from '../components/diagrams/TowingLights';
import { LightCards } from '../components/interactive/LightCards';
import { LightTrainer } from '../components/interactive/LightTrainer';
import { SoundTable } from '../components/interactive/SoundTable';

/** Topics 6 and 7 of the prototype: lights and day shapes, sound signals (lines 539 to 656, 1189 to 1366). */
export function LightsAndSound() {
  const m = useMessages();
  const l = m.lights;
  const s = m.sound;
  return (
    <>
      <PageHeading route="lightsAndSound">
        <p className="prose-body mt-6">{m.routes.lightsAndSound.description}</p>
      </PageHeading>

      <TopicSection topic="lights" tone="ground">
        <Intro text={l.intro} />
        <Figure caption={l.arcs.caption}>
          <LightArcs />
        </Figure>
        <SimpleTable
          headers={l.table.headers}
          rows={l.table.rows.map((r) => [r.light, r.colourArc, r.range])}
        />

        <SubHeading>{l.cardsTitle}</SubHeading>
        <p className="mt-4 max-w-prose text-sm text-muted">{l.cardsNote}</p>
        <LightCards />

        <KeyBox
          title={
            <>
              {l.hovercraft.title}
              <ExamBadge />
            </>
          }
        >
          <Rich text={l.hovercraft.text} />
        </KeyBox>
        <KeyBox title={l.small.title}>
          <Bullets items={l.small.items} />
        </KeyBox>

        <SubHeading>{l.sailing.title}</SubHeading>
        <Figure caption={l.sailing.caption}>
          <SailingLights />
        </Figure>

        <SubHeading>{l.towing.title}</SubHeading>
        <Figure caption={l.towing.caption}>
          <TowingLights />
        </Figure>
        <CardGrid cards={l.towing.cards} columns={3} />

        <LightTrainer />
      </TopicSection>

      <TopicSection topic="sound" tone="inverse">
        <Intro text={s.intro} />
        <p className="mt-2 text-sm text-muted">{s.playNote}</p>
        <SoundTable
          headers={s.headers}
          rows={SOUND_SIGNALS.map((x) => ({ id: x.id, code: x.code, meaning: s.signals[x.id] }))}
        />
        <SubHeading>{s.fogTitle}</SubHeading>
        <SoundTable
          headers={s.fogHeaders}
          rows={FOG_SIGNALS.map((x) => ({ id: x.id, code: x.code, meaning: s.fog[x.id] }))}
        />
        <KeyBox title={s.small.title}>{s.small.text}</KeyBox>
      </TopicSection>

      <PrevNext route="lightsAndSound" tone="ground" />
    </>
  );
}
