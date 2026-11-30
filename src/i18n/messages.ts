import type { RouteId, TopicId } from '../routes';
import type { BuoyId } from '../data/buoys';

/**
 * Every user visible string, one object per language. Plain strings only,
 * no JSX. "**bold**" is the only inline markup, rendered by <Rich>.
 * Placeholders like {done} are filled by fmt() in format.ts.
 * Editorial rules (no semicolons, no en or em dashes) are enforced by
 * editorial.test.ts over every string in every dictionary.
 */
export interface Messages {
  meta: {
    siteName: string;
    /** Used on the home page and as the fallback description. */
    siteDescription: string;
    ogLocale: string;
    /** The language's own name, for the language switch. */
    languageName: string;
  };
  ui: {
    skipToContent: string;
    mainNavigation: string;
    topicsMenu: string;
    closeMenu: string;
    switchLanguage: string;
    theme: { label: string; auto: string; light: string; dark: string };
    learned: { mark: string; done: string; progress: string };
    askedAtExam: string;
    notOfficial: string;
    reportError: string;
    reportErrorLink: string;
    comingSoonTitle: string;
    comingSoonText: string;
    previousPage: string;
    nextPage: string;
    allTopics: string;
    tapToFlip: string;
    notFoundTitle: string;
    notFoundText: string;
    backHome: string;
  };
  routes: Record<RouteId, { title: string; nav: string; description: string }>;
  topics: Record<TopicId, string>;
  home: {
    lead: string;
    exam: {
      intro: string;
      cards: { title: string; text: string }[];
      formatTitle: string;
      formatText: string;
      planTitle: string;
      plan: string[];
    };
    pagesTitle: string;
  };
  buoyage: {
    intro: string;
    harbour: {
      ariaLabel: string;
      harbour: string;
      port: string;
      starboard: string;
      caption: string;
    };
    cardinal: { title: string; items: string[] };
    cardsTitle: string;
    legend: string;
    lightRule: string;
    lightExample: string;
    marks: Record<BuoyId, { name: string; description: string }>;
  };
}
