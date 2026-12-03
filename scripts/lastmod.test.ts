import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUILT_LANGS } from '../src/i18n/dictionaries';
import { ALL_ROUTES } from '../src/routes';
import { contentFiles, hasFullHistory, lastCommitDate } from './lastmod';

const ROOT = resolve(import.meta.dirname, '..');

describe('sitemap lastmod', () => {
  it.each(BUILT_LANGS.flatMap((lang) => ALL_ROUTES.map((r) => [lang, r.id] as const)))(
    '%s %s: every content file exists',
    (lang, route) => {
      for (const file of contentFiles(lang, route)) expect(existsSync(resolve(ROOT, file)), file).toBe(true);
    },
  );

  it('dates a page from its own language file', () => {
    expect(contentFiles('de', 'buoyage')).toContain('src/i18n/de/buoyage.ts');
    expect(contentFiles('de', 'buoyage')).not.toContain('src/i18n/hr/buoyage.ts');
  });

  it.runIf(hasFullHistory(ROOT))('reads a commit date from git', () => {
    expect(lastCommitDate(ROOT, contentFiles('hr', 'buoyage'))).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(lastCommitDate(ROOT, ['no/such/file.ts'])).toBeNull();
  });
});
