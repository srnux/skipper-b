import { Fragment } from 'react';
import { HTML_LANG, LANGS, LANGUAGE_NAME } from '../../i18n/lang';
import { useLang, useMessages, useRoute } from '../../i18n/context';
import { routePath } from '../../i18n/paths';

/** Real links to the same page in every language. */
export function LanguageSwitch() {
  const lang = useLang();
  const route = useRoute() ?? 'home';
  const m = useMessages().ui;
  return (
    <nav aria-label={m.switchLanguage} className="label">
      {LANGS.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && ' / '}
          <a
            href={routePath(l, route)}
            hrefLang={HTML_LANG[l]}
            lang={HTML_LANG[l]}
            title={LANGUAGE_NAME[l]}
            aria-current={l === lang ? 'true' : undefined}
            className={l === lang ? 'font-medium underline' : 'hover:underline'}
          >
            {l.toUpperCase()}
          </a>
        </Fragment>
      ))}
    </nav>
  );
}
