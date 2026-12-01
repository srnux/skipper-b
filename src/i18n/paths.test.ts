import { describe, expect, it } from 'vitest';
import { langFromPath, outputFile, routeFromPath, routePath } from './paths';

describe('paths', () => {
  it.each([
    ['en', 'home', '/'],
    ['hr', 'home', '/hr/'],
    ['de', 'buoyage', '/de/buoyage/'],
    ['en', 'chartWork', '/chart-work/'],
  ] as const)('routePath(%s, %s) is %s', (lang, id, path) => {
    expect(routePath(lang, id)).toBe(path);
  });

  it.each([
    ['/', 'en', 'home'],
    ['/hr/', 'hr', 'home'],
    ['/hr', 'hr', 'home'],
    ['/hr/buoyage/', 'hr', 'buoyage'],
    ['/hr/buoyage/index.html', 'hr', 'buoyage'],
    ['/de/quiz/', 'de', 'quiz'],
    ['/buoyage/', 'en', 'buoyage'],
    ['/hr/nope/', 'hr', null],
    ['/hr/buoyage/extra/', 'hr', null],
  ] as const)('%s is %s / %s', (path, lang, route) => {
    expect(langFromPath(path)).toBe(lang);
    expect(routeFromPath(path)).toBe(route);
  });

  it('writes index.html files', () => {
    expect(outputFile('en', 'home')).toBe('index.html');
    expect(outputFile('hr', 'buoyage')).toBe('hr/buoyage/index.html');
  });
});

describe('language names', async () => {
  const { LANGUAGE_NAME } = await import('./lang');
  const { dictionaries } = await import('./dictionaries');
  it('match each dictionary', () => {
    for (const [l, m] of Object.entries(dictionaries))
      expect(LANGUAGE_NAME[l as keyof typeof LANGUAGE_NAME]).toBe(m.meta.languageName);
  });
});
