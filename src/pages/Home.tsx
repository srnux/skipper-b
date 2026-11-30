import { ROUTES, TOPICS } from '../routes';
import { useLang, useMessages } from '../i18n/context';
import { routePath } from '../i18n/paths';
import { fmt } from '../i18n/format';
import { useLearned } from '../lib/progress';
import { Band } from '../components/layout/Band';
import { Hero } from '../components/layout/Hero';
import { KeyBox } from '../components/layout/KeyBox';
import { Rich } from '../components/layout/Rich';
import { TopicSection } from '../components/layout/TopicSection';

/** Home: topic 1 (exam and study plan), progress and the page list. */
export function Home() {
  const m = useMessages();
  const lang = useLang();
  const learned = useLearned();
  const h = m.home;
  return (
    <>
      <Hero route="home">
        <h1 className="text-4xl leading-tight md:text-6xl">{m.routes.home.title}</h1>
        <p className="prose-body mt-6 text-soft">{h.lead}</p>
        <div className="mt-8 max-w-md">
          <p className="label text-muted">
            {fmt(m.ui.learned.progress, { done: learned.length, total: TOPICS.length })}
          </p>
          <div className="mt-2 h-2 border border-ink" aria-hidden="true">
            <div className="h-full bg-ink" style={{ width: `${(learned.length / TOPICS.length) * 100}%` }} />
          </div>
        </div>
      </Hero>
      <TopicSection topic="exam" tone="ground">
        <p className="prose-body">{h.exam.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {h.exam.cards.map((c) => (
            <div key={c.title} className="border border-ink p-6">
              <h3 className="font-grotesk text-xl font-medium">{c.title}</h3>
              <p className="mt-2 text-soft">{c.text}</p>
            </div>
          ))}
        </div>
        <KeyBox title={h.exam.formatTitle}>{h.exam.formatText}</KeyBox>
        <h3 className="mt-10 text-2xl">{h.exam.planTitle}</h3>
        <ol className="mt-4 list-decimal space-y-2 pl-6 prose-body">
          {h.exam.plan.map((p) => (
            <li key={p}>
              <Rich text={p} />
            </li>
          ))}
        </ol>
      </TopicSection>
      <Band tone="inverse">
        <h2 className="text-4xl">{h.pagesTitle}</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {ROUTES.filter((r) => r.id !== 'home').map((r) => (
            <li key={r.id}>
              <a
                href={routePath(lang, r.id)}
                className="group block h-full border border-ink p-6 transition-colors duration-150 hover:bg-ink hover:text-ground"
              >
                <span className="block font-grotesk text-xl font-medium">{m.routes[r.id].title}</span>
                <span className="mt-2 block text-soft group-hover:text-ground">
                  {m.routes[r.id].description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
