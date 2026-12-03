import { describe, expect, it } from 'vitest';
import { ALL_ROUTES } from '../routes';
import { BUILT_LANGS } from './dictionaries';
import { routePath, SITE } from './paths';
import { structuredData, structuredDataScript } from './structuredData';

type Node = Record<string, unknown> & { '@type': string | string[]; '@id'?: string };
const graph = (...args: Parameters<typeof structuredData>) =>
  (structuredData(...args) as { '@graph': Node[] })['@graph'];
const ofType = (nodes: Node[], type: string) =>
  nodes.filter((n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']]).includes(type));

const IMAGE = `${SITE}/og/en/home.png`;

describe('structured data', () => {
  it.each(BUILT_LANGS.flatMap((lang) => ALL_ROUTES.map((r) => [lang, r.id] as const)))(
    '%s %s: one site and one page, the page at its canonical URL, every reference resolved',
    (lang, route) => {
      const nodes = graph(lang, route, IMAGE);
      expect(ofType(nodes, 'WebSite')).toHaveLength(1);
      const [page] = ofType(nodes, 'WebPage');
      expect(page?.['@id']).toBe(`${SITE}${routePath(lang, route)}`);
      expect(page?.image).toBe(IMAGE);
      const ids = new Set(nodes.map((n) => n['@id']));
      const refs = JSON.stringify(nodes).match(/\{"@id":"[^"]+"\}/g) ?? [];
      for (const ref of refs) expect(ids).toContain(JSON.parse(ref)['@id']);
    },
  );

  it('marks study pages as free lessons and the quiz as a quiz, not home or legal pages', () => {
    expect(ofType(graph('hr', 'buoyage', IMAGE), 'LearningResource')[0]).toMatchObject({
      isAccessibleForFree: true,
      learningResourceType: 'Lesson',
      inLanguage: 'hr-HR',
    });
    expect(ofType(graph('de', 'quiz', IMAGE), 'LearningResource')[0]?.learningResourceType).toBe('Quiz');
    expect(ofType(graph('en', 'home', IMAGE), 'LearningResource')).toHaveLength(0);
    expect(ofType(graph('en', 'imprint', IMAGE), 'LearningResource')).toHaveLength(0);
  });

  it('has a two step breadcrumb below the home page and none on it', () => {
    expect(ofType(graph('en', 'home', IMAGE), 'BreadcrumbList')).toHaveLength(0);
    const [crumbs] = ofType(graph('de', 'chartWork', IMAGE), 'BreadcrumbList');
    expect(crumbs?.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Bootsführer Kategorie B', item: `${SITE}/de/` },
      expect.objectContaining({ position: 2, item: `${SITE}/de/chart-work/` }),
    ]);
  });

  it('cannot close its script tag early', () => {
    const tag = structuredDataScript('en', 'home', 'https://x/</script><b>');
    expect(tag.match(/<\/script>/g)).toHaveLength(1);
    expect(tag).toContain('\\u003c/script>');
  });
});
