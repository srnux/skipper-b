/**
 * The page list. Every route is prerendered once per built language.
 * Slugs are the same in every language, the language is the path prefix.
 * Topics are the 16 units of the prototype, grouped onto pages. Progress
 * ("mark as learned") is stored per topic, so a page with three topics
 * counts as done when all three are.
 */
export const TOPICS = [
  'exam',
  'boat',
  'regulations',
  'equipment',
  'collisions',
  'lights',
  'sound',
  'buoyage',
  'navigation',
  'compass',
  'chart',
  'weather',
  'safety',
  'seamanship',
  'engine',
  'quiz',
] as const;
export type TopicId = (typeof TOPICS)[number];

export const ROUTES = [
  { id: 'home', slug: '', topics: ['exam'] },
  { id: 'boatAndRules', slug: 'boat-and-rules', topics: ['boat', 'regulations', 'equipment'] },
  { id: 'collisionAvoidance', slug: 'collision-avoidance', topics: ['collisions'] },
  { id: 'lightsAndSound', slug: 'lights-and-sound', topics: ['lights', 'sound'] },
  { id: 'buoyage', slug: 'buoyage', topics: ['buoyage'] },
  { id: 'navigation', slug: 'navigation', topics: ['navigation', 'compass'] },
  { id: 'chartWork', slug: 'chart-work', topics: ['chart'] },
  { id: 'weatherAndSafety', slug: 'weather-and-safety', topics: ['weather', 'safety'] },
  { id: 'seamanship', slug: 'seamanship', topics: ['seamanship', 'engine'] },
  { id: 'quiz', slug: 'quiz', topics: ['quiz'] },
] as const satisfies readonly { id: string; slug: string; topics: readonly TopicId[] }[];

/** Imprint and privacy: real pages in every language, outside the study navigation. */
export const LEGAL_ROUTES = [
  { id: 'imprint', slug: 'imprint', topics: [] },
  { id: 'privacy', slug: 'privacy', topics: [] },
] as const satisfies readonly { id: string; slug: string; topics: readonly TopicId[] }[];

/** Every prerendered page. ROUTES alone are the study pages (menu, cards, previous and next). */
export const ALL_ROUTES = [...ROUTES, ...LEGAL_ROUTES];

export type StudyRouteId = (typeof ROUTES)[number]['id'];
export type Route = (typeof ALL_ROUTES)[number];
export type RouteId = Route['id'];

export const routeById = (id: RouteId): Route => ALL_ROUTES.find((r) => r.id === id) as Route;
