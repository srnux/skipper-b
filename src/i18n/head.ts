import { HTML_LANG } from './lang';
import { BUILT_LANGS, dictionaries, type BuiltLang } from './dictionaries';
import { routePath } from './paths';
import type { RouteId } from '../routes';
import { themeScript } from '../lib/theme';

/**
 * The per page part of <head>, rendered from the same dictionaries as the body.
 * index.html holds only the two markers. The Vite plugin fills them in dev,
 * scripts/prerender.ts replaces the block for every language and route.
 */
export const HEAD_START = '<!--i18n-head-->';
export const HEAD_END = '<!--/i18n-head-->';

export const SITE = 'https://skipper.luka-engels.de';

const escapeHtml = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function pageTitle(lang: BuiltLang, route: RouteId): string {
  const m = dictionaries[lang];
  return route === 'home' ? m.routes.home.title : `${m.routes[route].title} | ${m.meta.siteName}`;
}

export function renderHead(lang: BuiltLang, route: RouteId): string {
  const m = dictionaries[lang];
  const url = `${SITE}${routePath(lang, route)}`;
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
    `<script>${themeScript}</script>`,
    HEAD_END,
  ].join('\n    ');
}
