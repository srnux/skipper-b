import { HTML_LANG } from './lang';
import { BUILT_LANGS, dictionaries, type BuiltLang } from './dictionaries';
import { routePath, SITE } from './paths';
import { structuredDataScript } from './structuredData';
import { ROUTES, routeById, type RouteId, type StudyRouteId } from '../routes';
import { themeScript } from '../lib/theme';

/**
 * The per page part of <head>, rendered from the same dictionaries as the body.
 * index.html holds only the two markers. The Vite plugin fills them in dev,
 * scripts/prerender.ts replaces the block for every language and route.
 */
export const HEAD_START = '<!--i18n-head-->';
export const HEAD_END = '<!--/i18n-head-->';

export { SITE };

const escapeHtml = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function pageTitle(lang: BuiltLang, route: RouteId): string {
  const m = dictionaries[lang];
  return route === 'home' ? m.routes.home.title : `${m.routes[route].title} | ${m.meta.siteName}`;
}

/** The study page whose share card a page uses: its own, the home card for the legal pages. */
export const cardRoute = (route: RouteId): StudyRouteId =>
  (ROUTES as readonly { id: RouteId }[]).some((r) => r.id === route) ? (route as StudyRouteId) : 'home';

/** Path of a page's share card (og:image), written by scripts/og/build.ts. */
export const cardPath = (lang: BuiltLang, route: RouteId): string =>
  `/og/${lang}/${routeById(cardRoute(route)).slug || 'home'}.png`;

export function renderHead(lang: BuiltLang, route: RouteId): string {
  const m = dictionaries[lang];
  const url = `${SITE}${routePath(lang, route)}`;
  const card = cardRoute(route);
  const description = m.routes[route].description;
  const alternates = BUILT_LANGS.map(
    (l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE}${routePath(l, route)}">`,
  );
  // x-default points at English, which exists only once it is built.
  const xDefault = (BUILT_LANGS as string[]).includes('en')
    ? [`<link rel="alternate" hreflang="x-default" href="${SITE}${routePath('en', route)}">`]
    : [];

  return [
    HEAD_START,
    `<title>${escapeHtml(pageTitle(lang, route))}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    ...xDefault,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(m.meta.siteName)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${escapeHtml(pageTitle(lang, route))}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:locale" content="${m.meta.ogLocale}">`,
    ...BUILT_LANGS.filter((l) => (l as string) !== lang).map(
      (l) => `<meta property="og:locale:alternate" content="${dictionaries[l].meta.ogLocale}">`,
    ),
    `<meta property="og:image" content="${SITE}${cardPath(lang, route)}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    // The card shows the site name and the title of the page it belongs to.
    `<meta property="og:image:alt" content="${escapeHtml(`${m.meta.siteName}: ${m.routes[card].title}`)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    structuredDataScript(lang, route, `${SITE}${cardPath(lang, route)}`),
    `<script>${themeScript}</script>`,
    HEAD_END,
  ].join('\n    ');
}
