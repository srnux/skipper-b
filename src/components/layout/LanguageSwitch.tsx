import { Fragment } from 'react';
import { HTML_LANG } from '../../i18n/lang';
import { BUILT_LANGS, dictionaries } from '../../i18n/dictionaries';
import { useLang, useMessages, useRoute } from '../../i18n/context';
import { routePath } from '../../i18n/paths';

/** Real links to the same page in every built language. Hidden while only one is built. */
export function LanguageSwitch() {
  const lang = useLang();
  const route = useRoute() ?? 'home';
  const m = useMessages().ui;
  if (BUILT_LANGS.length < 2) return null;
  return (
    <nav aria-label={m.switchLanguage} className="label">
      {BUILT_LANGS.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && ' / '}
          <a
            href={routePath(l, route)}
            hrefLang={HTML_LANG[l]}
            lang={HTML_LANG[l]}
            title={dictionaries[l].meta.languageName}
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
