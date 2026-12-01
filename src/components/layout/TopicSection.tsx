import type { ReactNode } from 'react';
import { routeById, type TopicId } from '../../routes';
import { useMessages, useRoute } from '../../i18n/context';
import { Band } from './Band';
import { LearnedButton } from './LearnedButton';

/**
 * One topic of the prototype. On a page with several topics each gets its own
 * heading. On a single topic page the page title already names it.
 */
export function TopicSection({
  topic,
  tone,
  children,
  showTitle = false,
}: {
  topic: TopicId;
  tone: 'ground' | 'inverse';
  children: ReactNode;
  /** Show the topic heading even on a single topic page (the home page). */
  showTitle?: boolean;
}) {
  const m = useMessages();
  const route = useRoute();
  const several = showTitle || (route !== null && routeById(route).topics.length > 1);
  return (
    <Band tone={tone} id={topic} labelledBy={several ? `${topic}-title` : undefined}>
      {several && (
        <h2 id={`${topic}-title`} className="mb-8 text-4xl">
          {m.topics[topic]}
        </h2>
      )}
      {children}
      <LearnedButton topic={topic} />
    </Band>
  );
}
