/**
 * <lastmod> for the sitemap: the date of the last commit that changed a page's
 * content in one language, from its page component, its dictionary file in
 * that language and its language neutral data. Shared layout and diagrams are
 * left out on purpose: a restyle is not new content.
 *
 * Needs the full history (CI checks out with fetch-depth 0). In a shallow
 * clone or without git it gives null and the sitemap leaves lastmod out,
 * rather than claiming every page changed today.
 */
import { execFileSync } from 'node:child_process';
import type { Lang } from '../src/i18n/lang';
import type { RouteId } from '../src/routes';

const CONTENT: Record<RouteId, { page: string; dictionary: string; data?: string[] }> = {
  home: { page: 'Home', dictionary: 'index' },
  boatAndRules: { page: 'BoatAndRules', dictionary: 'boatAndRules', data: ['regulations'] },
  collisionAvoidance: { page: 'CollisionAvoidance', dictionary: 'collisions', data: ['scenarios'] },
  lightsAndSound: { page: 'LightsAndSound', dictionary: 'lightsAndSound', data: ['lights'] },
  buoyage: { page: 'Buoyage', dictionary: 'buoyage', data: ['buoys'] },
  navigation: { page: 'Navigation', dictionary: 'navigation' },
  chartWork: { page: 'ChartWork', dictionary: 'chartWork', data: ['charts'] },
  weatherAndSafety: { page: 'WeatherAndSafety', dictionary: 'weatherAndSafety', data: ['weather'] },
  seamanship: { page: 'Seamanship', dictionary: 'seamanship' },
  quiz: { page: 'QuizPage', dictionary: 'quiz', data: ['quiz'] },
  imprint: { page: 'LegalPage', dictionary: 'legal' },
  privacy: { page: 'LegalPage', dictionary: 'legal' },
};

/** Repository paths that hold a page's content in one language. */
export function contentFiles(lang: Lang, route: RouteId): string[] {
  const c = CONTENT[route];
  return [
    `src/pages/${c.page}.tsx`,
    `src/i18n/${lang}/${c.dictionary}.ts`,
    ...(c.data ?? []).map((d) => `src/data/${d}.ts`),
  ];
}

const git = (cwd: string, args: string[]): string | null => {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
};

/** Whether this checkout has the history lastmod needs. */
export const hasFullHistory = (cwd: string): boolean =>
  git(cwd, ['rev-parse', '--is-shallow-repository']) === 'false';

/** YYYY-MM-DD of the last commit touching any of the files, or null. */
export function lastCommitDate(cwd: string, files: string[]): string | null {
  const date = git(cwd, ['log', '-1', '--format=%cs', '--', ...files]);
  return date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}
