import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { RouteId } from './routes';
import { dictionaries, type BuiltLang } from './i18n/dictionaries';

export { renderHead, HEAD_START, HEAD_END, pageTitle, SITE } from './i18n/head';
export { HTML_LANG } from './i18n/lang';
export { BUILT_LANGS, dictionaries } from './i18n/dictionaries';
export { ALL_ROUTES as ROUTES } from './routes';
export { outputFile, routePath } from './i18n/paths';

export function render(lang: BuiltLang, route: RouteId | null): string {
  return renderToString(<App lang={lang} route={route} messages={dictionaries[lang]} />);
}
