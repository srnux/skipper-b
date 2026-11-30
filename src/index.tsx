import './styles/index.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { langFromPath, routeFromPath } from './i18n/paths';
import { BUILT_LANGS, isBuiltLang } from './i18n/dictionaries';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

// The page is chosen by the URL, exactly as the prerender chose it, so the
// hydrated tree matches the server markup. The 404 page carries its language
// in a data attribute because its URL is whatever the visitor typed.
const path = window.location.pathname;
const fromPath = langFromPath(path);
const lang =
  root.dataset.lang && isBuiltLang(root.dataset.lang)
    ? root.dataset.lang
    : isBuiltLang(fromPath)
      ? fromPath
      : (BUILT_LANGS[0] as (typeof BUILT_LANGS)[number]);
const route = root.dataset.route === '404' ? null : routeFromPath(path);

const app = <App lang={lang} route={route} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
