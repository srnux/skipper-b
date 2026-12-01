import type { TopicId } from '../routes';
import type { ChartVariation } from '../lib/nav';

/**
 * The review quiz (prototype Q, lines 1511 to 1560). Questions, answers and
 * explanations live in the dictionaries. In every dictionary the first answer
 * is the right one, the quiz shuffles them. `topic` links each question to
 * the page that explains it, `asked` marks content from Luka's exam
 * (DOMAIN_RULES, Exam and licence).
 */
export interface QuizQuestion {
  id: string;
  topic: TopicId;
  asked?: true;
}

export const QUIZ = [
  { id: 'speed200m', topic: 'regulations' },
  { id: 'planing', topic: 'regulations' },
  { id: 'diver', topic: 'regulations' },
  { id: 'headOn', topic: 'collisions', asked: true },
  { id: 'redSidelight', topic: 'collisions', asked: true },
  { id: 'overtakingSail', topic: 'collisions' },
  { id: 'mastheadArc', topic: 'lights' },
  { id: 'twoRed', topic: 'lights' },
  { id: 'greenOverWhite', topic: 'lights' },
  { id: 'anchorShape', topic: 'lights' },
  { id: 'motorSailingShape', topic: 'lights' },
  { id: 'threeShort', topic: 'sound' },
  { id: 'fogUnderway', topic: 'sound' },
  { id: 'redMarks', topic: 'buoyage' },
  { id: 'northCardinal', topic: 'buoyage', asked: true },
  { id: 'isolatedDanger', topic: 'buoyage', asked: true },
  { id: 'specialMark', topic: 'buoyage' },
  { id: 'nauticalMile', topic: 'navigation' },
  { id: 'measureDistance', topic: 'navigation', asked: true },
  { id: 'distance12kn', topic: 'navigation' },
  { id: 'compassToTrue', topic: 'compass' },
  { id: 'deviation', topic: 'compass' },
  { id: 'bura', topic: 'weather' },
  { id: 'maestral', topic: 'weather' },
  { id: 'jugo', topic: 'weather' },
  { id: 'sinking', topic: 'safety' },
  { id: 'channel16', topic: 'safety' },
  { id: 'searchAndRescue', topic: 'safety' },
  { id: 'overboard', topic: 'safety' },
  { id: 'anchorChain', topic: 'seamanship' },
  { id: 'coolingWater', topic: 'engine' },
  { id: 'petrolVapour', topic: 'engine' },
  { id: 'lightRange', topic: 'chart' },
  { id: 'soundingTenths', topic: 'chart', asked: true },
  { id: 'chartDatum', topic: 'chart' },
  { id: 'obscuredSector', topic: 'chart' },
  { id: 'variationYear', topic: 'chart' },
  { id: 'trueToCompass', topic: 'chart' },
  { id: 'satelliteShift', topic: 'chart' },
  { id: 'bearingLine', topic: 'chart' },
  { id: 'airCushion', topic: 'lights', asked: true },
  { id: 'bottomSand', topic: 'chart' },
  { id: 'towing', topic: 'lights' },
  { id: 'towedLights', topic: 'lights' },
  { id: 'towShape', topic: 'lights' },
  { id: 'sailingLights', topic: 'lights' },
  { id: 'sameTack', topic: 'collisions' },
  { id: 'categoryB', topic: 'regulations' },
  { id: 'killCord', topic: 'regulations' },
] as const satisfies readonly QuizQuestion[];
export type QuizId = (typeof QUIZ)[number]['id'];

/**
 * The variation question computes its answers for the current year:
 * 1°10'E 1991 (3'E). Wrong answers: one year of change, no change, twice the change.
 */
export const QUIZ_VARIATION: ChartVariation = { minutes: 70, year: 1991, annualChangeMinutes: 3 };

/** Round sizes offered, 0 means every question. */
export const ROUND_SIZES = [10, 20, 0] as const;
export type RoundSize = (typeof ROUND_SIZES)[number];
