import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { RouteId } from './routes';
import type { BuiltLang } from './i18n/dictionaries';

export { renderHead, HEAD_START, HEAD_END, pageTitle } from './i18n/head';
export { HTML_LANG } from './i18n/lang';
export { BUILT_LANGS, dictionaries } from './i18n/dictionaries';
export { ROUTES } from './routes';
export { outputFile, routePath } from './i18n/paths';

export function render(lang: BuiltLang, route: RouteId | null): string {
  return renderToString(<App lang={lang} route={route} />);
}
