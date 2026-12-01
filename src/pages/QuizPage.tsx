import { useMessages } from '../i18n/context';
import { PageHeading } from '../components/layout/PageHeading';
import { TopicSection } from '../components/layout/TopicSection';
import { PrevNext } from '../components/layout/PrevNext';
import { Intro } from '../components/layout/Prose';
import { Quiz } from '../components/interactive/Quiz';

/** Topic 16 of the prototype: the review quiz (lines 1131 to 1136, 1510 to 1580). */
export function QuizPage() {
  const m = useMessages();
  return (
    <>
      <PageHeading route="quiz">
        <p className="prose-body mt-6">{m.routes.quiz.description}</p>
      </PageHeading>
      <TopicSection topic="quiz" tone="ground">
        <Intro text={m.quiz.intro} />
        <Quiz />
      </TopicSection>
      <PrevNext route="quiz" tone="inverse" />
    </>
  );
}
