import './styles/index.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { langFromPath, routeFromPath } from './i18n/paths';
import { DEFAULT_LANG, isLang, type Lang } from './i18n/lang';
import type { Messages } from './i18n/messages';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

// The page is chosen by the URL, exactly as the prerender chose it, so the
// hydrated tree matches the server markup. The 404 page carries its language
// in a data attribute because its URL is whatever the visitor typed.
const path = window.location.pathname;
const fromPath = langFromPath(path);
const lang: Lang =
  root.dataset.lang && isLang(root.dataset.lang)
    ? root.dataset.lang
    : isLang(fromPath)
      ? fromPath
      : DEFAULT_LANG;
const route = root.dataset.route === '404' ? null : routeFromPath(path);

// One chunk per language: a page loads only its own dictionary.
const load: Record<Lang, () => Promise<Messages>> = {
  en: () => import('./i18n/en').then((d) => d.en),
  de: () => import('./i18n/de').then((d) => d.de),
  hr: () => import('./i18n/hr').then((d) => d.hr),
};

void load[lang]().then((messages) => {
  const app = <App lang={lang} route={route} messages={messages} />;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
