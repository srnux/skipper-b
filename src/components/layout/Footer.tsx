import { useLang, useMessages } from '../../i18n/context';
import { routePath } from '../../i18n/paths';
import { TopicList } from './TopicList';

export const ISSUES_URL = 'https://github.com/srnux/skipper-b/issues/new';

export function Footer() {
  const m = useMessages();
  const lang = useLang();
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
          <p className="mt-8 flex gap-6 text-sm">
            <a href={routePath(lang, 'imprint')} className="underline hover:no-underline">
              {m.routes.imprint.nav}
            </a>
            <a href={routePath(lang, 'privacy')} className="underline hover:no-underline">
              {m.routes.privacy.nav}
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
