import { HTML_LANG } from './lang';
import { dictionaries, type BuiltLang } from './dictionaries';
import { routePath, SITE } from './paths';
import { ROUTES, type RouteId } from '../routes';

/**
 * schema.org JSON-LD for the head of every page: the site, the page and, below
 * the home page, a breadcrumb. Study pages are free learning resources.
 * Server only, like head.ts. Everything here comes from the dictionaries.
 */

const isStudyRoute = (route: RouteId) => (ROUTES as readonly { id: RouteId }[]).some((r) => r.id === route);

export function structuredData(lang: BuiltLang, route: RouteId, image: string): object {
  const m = dictionaries[lang];
  const home = `${SITE}${routePath(lang, 'home')}`;
  const url = `${SITE}${routePath(lang, route)}`;
  const inLanguage = HTML_LANG[lang];
  const author = { '@id': `${SITE}/#author` };
  const website = { '@id': `${home}#website` };
  const breadcrumb = route === 'home' ? undefined : { '@id': `${url}#breadcrumb` };
  const study = isStudyRoute(route);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': author['@id'],
        name: 'Luka Engels',
        url: 'https://luka-engels.de',
      },
      {
        '@type': 'WebSite',
        '@id': website['@id'],
        url: home,
        name: m.meta.siteName,
        description: m.meta.siteDescription,
        inLanguage,
        author,
        publisher: author,
      },
      {
        '@type': study && route !== 'home' ? ['WebPage', 'LearningResource'] : 'WebPage',
        '@id': url,
        url,
        name: m.routes[route].title,
        description: m.routes[route].description,
        inLanguage,
        isPartOf: website,
        author,
        image,
        ...(breadcrumb && { breadcrumb }),
        ...(study && route !== 'home'
          ? {
              isAccessibleForFree: true,
              learningResourceType: route === 'quiz' ? 'Quiz' : 'Lesson',
              educationalLevel: 'Beginner',
            }
          : {}),
      },
      ...(breadcrumb
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': breadcrumb['@id'],
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: m.meta.siteName, item: home },
                { '@type': 'ListItem', position: 2, name: m.routes[route].title, item: url },
              ],
            },
          ]
        : []),
    ],
  };
}

/** The script tag. `<` is escaped so no text can close the script early. */
export const structuredDataScript = (lang: BuiltLang, route: RouteId, image: string): string =>
  `<script type="application/ld+json">${JSON.stringify(structuredData(lang, route, image)).replace(/</g, '\\u003c')}</script>`;
