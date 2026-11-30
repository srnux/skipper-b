import { useMessages } from '../../i18n/context';
import { TopicList } from './TopicList';

export const ISSUES_URL = 'https://github.com/srnux/skipper-b/issues/new';

export function Footer() {
  const m = useMessages();
  return (
    <footer className="band tone-dark band-pad border-t border-rule-subtle">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div>
          <p className="font-grotesk text-xl">{m.meta.siteName}</p>
          <p className="mt-4 text-soft">{m.ui.notOfficial}</p>
          <p className="mt-4 text-soft">
            {m.ui.reportError}{' '}
            <a href={ISSUES_URL} className="underline hover:no-underline" rel="noopener">
              {m.ui.reportErrorLink}
            </a>
          </p>
        </div>
        <nav aria-label={m.ui.allTopics}>
          <p className="label mb-2 uppercase text-muted">{m.ui.allTopics}</p>
          <TopicList className="font-grotesk" />
        </nav>
      </div>
    </footer>
  );
}
