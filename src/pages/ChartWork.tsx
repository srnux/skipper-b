import type { ReactNode } from 'react';
import { CROPS, SYMBOL_CROPS, type SymbolCropId } from '../data/charts';
import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { CardGrid } from '../components/layout/CardGrid';
import { ExamBadge } from '../components/layout/ExamBadge';
import { Figure } from '../components/layout/Figure';
import { KeyBox } from '../components/layout/KeyBox';
import { PrevNext } from '../components/layout/PrevNext';
import { Rich } from '../components/layout/Rich';
import { SimpleTable } from '../components/layout/SimpleTable';
import { ChartCrop } from '../components/chart/ChartCrop';
import { LightCharacters } from '../components/chart/LightCharacters';
import { VariationKey, WorkedExample } from '../components/chart/ChartSums';
import { CoursePlotting } from '../components/diagrams/CoursePlotting';
import { BearingsFix } from '../components/diagrams/BearingsFix';

/** Topic 11 of the prototype: working with a nautical chart (lines 785 to 970). The workbench follows in step 5. */
export function ChartWork() {
  const m = useMessages().chart;
  return (
    <>
      <PageHeading route="chartWork">
        <p className="prose-body mt-6">{m.intro}</p>
      </PageHeading>

      <TopicSection topic="chart" tone="ground">
        <CardGrid cards={m.cards} columns={3} />

        <Heading>{m.header.title}</Heading>
        <Anatomy
          crop={<ChartCrop crop={CROPS.titleBlock} alt={m.header.titleAlt} />}
          paragraphs={m.header.titleText}
        />
        <Anatomy
          crop={<ChartCrop crop={CROPS.compassRose} alt={m.header.roseAlt} className="max-w-xs" />}
          paragraphs={m.header.roseText}
        />
        <VariationKey />

        <Heading exam>{m.depths.title}</Heading>
        <Anatomy
          crop={<ChartCrop crop={CROPS.soundings} alt={m.depths.soundingsAlt} />}
          paragraphs={m.depths.soundingsText}
        />
        <Anatomy
          crop={<ChartCrop crop={CROPS.shoal} alt={m.depths.shoalAlt} className="max-w-xs" />}
          paragraphs={m.depths.shoalText}
        />

        <Heading>{m.symbols.title}</Heading>
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
          {SYMBOL_ORDER.map((id) => (
            <div key={id} className={`border border-ink ${WIDE.has(id) ? 'md:col-span-2' : ''}`}>
              <ChartCrop
                crop={SYMBOL_CROPS[id]}
                alt={m.symbols.items[id].alt}
                className="border-0 border-b"
              />
              <p className="p-4 text-soft">
                <Rich text={m.symbols.items[id].text} />
              </p>
            </div>
          ))}
        </div>

        <Heading>{m.lightsOnChart.title}</Heading>
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-start">
          <ChartCrop crop={CROPS.lighthouse} alt={m.lightsOnChart.alt} />
          <div>
            <p className="prose-body">{m.lightsOnChart.intro}</p>
            <p className="my-3 font-grotesk text-3xl font-medium">{m.lightsOnChart.example}</p>
            <ul className="flex flex-wrap gap-2">
              {m.lightsOnChart.parts.map((p) => (
                <li key={p} className="border border-ink px-2 py-1 text-sm">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-soft">{m.lightsOnChart.fog}</p>
          </div>
        </div>

        <h3 className="mt-12 text-2xl">{m.rhythm.title}</h3>
        <p className="prose-body mt-3">{m.rhythm.intro}</p>
        <LightCharacters />
        <SimpleTable headers={m.notation.headers} rows={m.notation.rows} />

        <Heading exam>{m.plotting.title}</Heading>
        <Figure caption={m.plotting.ariaLabel}>
          <CoursePlotting />
        </Figure>
        <Steps items={m.plotting.steps} />
        <WorkedExample />

        <Heading exam>{m.position.title}</Heading>
        <CardGrid cards={m.position.cards} columns={3} />

        <Heading>{m.bearings.title}</Heading>
        <Figure caption={m.bearings.ariaLabel}>
          <BearingsFix />
        </Figure>
        <Steps items={m.bearings.steps} />
        <CardGrid cards={m.bearings.cards} />

        <KeyBox title={m.workbench.title}>{m.workbench.text}</KeyBox>
      </TopicSection>

      <PrevNext route="chartWork" tone="inverse" />
    </>
  );
}

/** Wide crops span both columns, the tall and small ones share a row. */
const SYMBOL_ORDER: SymbolCropId[] = [
  'harbourEntry',
  'cable',
  'newDanger',
  'sectorLight',
  'fishFarm',
  'restricted',
];
const WIDE = new Set<SymbolCropId>(['harbourEntry', 'restricted']);

/** Section heading: this page has one topic, so its parts are h2. */
function Heading({ children, exam = false }: { children: string; exam?: boolean }) {
  return (
    <h2 className="mt-16 text-3xl">
      {children}
      {exam && <ExamBadge />}
    </h2>
  );
}

/** A chart crop next to its explanation, the prototype's ".anat". */
function Anatomy({ crop, paragraphs }: { crop: ReactNode; paragraphs: string[] }) {
  return (
    <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-start">
      <div>{crop}</div>
      <div className="space-y-3">
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </div>
    </div>
  );
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="prose-body list-decimal space-y-2 pl-6">
      {items.map((s) => (
        <li key={s}>
          <Rich text={s} />
        </li>
      ))}
    </ol>
  );
}
