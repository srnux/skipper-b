import { DEFAULT_LANG, isLang, type Lang } from './lang';
import { ALL_ROUTES, routeById, type RouteId } from '../routes';

/** The site's origin, for canonical URLs, hreflang, the sitemap and structured data. */
export const SITE = 'https://skipper.luka-engels.de';

/**
 * English at the root, every other language under /<lang>/.
 * The same slug in every language, so switching language keeps the page.
 */
export const langPrefix = (lang: Lang): string => (lang === DEFAULT_LANG ? '' : `/${lang}`);

export function routePath(lang: Lang, id: RouteId): string {
  const { slug } = routeById(id);
  return `${langPrefix(lang)}/${slug ? `${slug}/` : ''}`;
}

const segments = (pathname: string): string[] => pathname.split('/').filter(Boolean);

export function langFromPath(pathname: string): Lang {
  const first = segments(pathname)[0];
  return first && first !== DEFAULT_LANG && isLang(first) ? first : DEFAULT_LANG;
}

/** The route for a path, or null when nothing matches (a 404). */
export function routeFromPath(pathname: string): RouteId | null {
  const parts = segments(pathname.replace(/index\.html$/, ''));
  if (parts[0] && parts[0] !== DEFAULT_LANG && isLang(parts[0])) parts.shift();
  if (parts.length > 1) return null;
  const slug = parts[0] ?? '';
  return ALL_ROUTES.find((r) => r.slug === slug)?.id ?? null;
}

/** Path of the output file for a route, relative to dist/. */
export const outputFile = (lang: Lang, id: RouteId): string => `${routePath(lang, id).slice(1)}index.html`;
