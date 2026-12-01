import type { Messages } from '../messages';
import { legal } from './legal';
import { boatAndRules } from './boatAndRules';
import { buoyage } from './buoyage';
import { chart } from './chartWork';
import { collisions } from './collisions';
import { lights, sound } from './lightsAndSound';
import { compass, navigation } from './navigation';
import { safety, weather } from './weatherAndSafety';
import { engine, seamanship } from './seamanship';
import { quiz } from './quiz';
import { chartFile } from './chartFile';

export const en: Messages = {
  meta: {
    // REVIEW(en): "Boat Skipper B" for Voditelj brodice B, the official English name of the licence is not settled.
    siteName: 'Boat Skipper B',
    siteDescription:
      'Free preparation for the Croatian category B boat skipper exam: regulations, collision avoidance, lights, buoyage, navigation and a quiz, with drawings and interactive exercises.',
    ogLocale: 'en_GB',
    languageName: 'English',
  },
  ui: {
    skipToContent: 'Skip to content',
    mainNavigation: 'Main navigation',
    topicsMenu: 'Topics',
    closeMenu: 'Close',
    switchLanguage: 'Language',
    theme: { label: 'Theme', auto: 'Auto', light: 'Light', dark: 'Dark' },
    learned: { mark: 'Mark as learned', done: 'Learned', progress: '{done} of {total} topics learned' },
    askedAtExam: 'Asked at the exam',
    notOfficial:
      'This is not official exam material. Check the rules in the current regulations and with the harbour master’s office before your exam.',
    reportError: 'Found a mistake?',
    reportErrorLink: 'Report it on GitHub',
    previousPage: 'Previous',
    nextPage: 'Next',
    allTopics: 'All topics',
    tapToFlip: 'Tap for description',
    notFoundTitle: 'Page not found',
    notFoundText: 'This address does not exist. The topic may have moved.',
    backHome: 'To the home page',
  },
  routes: {
    home: {
      title: 'Boat skipper, category B',
      nav: 'Home',
      description:
        'Free preparation for the Croatian category B boat skipper exam, with drawings, interactive exercises and a quiz.',
    },
    boatAndRules: {
      title: 'Boat, regulations and equipment',
      nav: 'Boat and regulations',
      description:
        'Parts of a boat, distance from the shore, speed limits, documents and mandatory equipment.',
    },
    collisionAvoidance: {
      title: 'Collision avoidance',
      nav: 'Collision avoidance',
      description:
        'Right of way rules, the order of priority, sailing vessels and interactive encounter scenarios.',
    },
    lightsAndSound: {
      title: 'Lights, day shapes and sound signals',
      nav: 'Lights and sound',
      description: 'Vessel lights and day shapes, a lights trainer and sound signals with playback.',
    },
    buoyage: {
      title: 'Buoyage (IALA A)',
      nav: 'Buoyage',
      description:
        'Lateral, cardinal and other marks of the IALA A system (International Association of Marine Aids to Navigation and Lighthouse Authorities, region A) with cards, topmarks and lights.',
    },
    navigation: {
      title: 'Navigation and compass',
      nav: 'Navigation and compass',
      description:
        'Latitude and longitude, the nautical mile, speed, time and distance, variation, deviation and course calculation.',
    },
    chartWork: {
      title: 'Chart work',
      nav: 'Chart work',
      description:
        'Reading the chart, light characters, plotting a course, a position from two bearings and chart exercises.',
    },
    weatherAndSafety: {
      title: 'Weather and safety',
      nav: 'Weather and safety',
      description: 'Adriatic winds, the Beaufort scale, distress calls and man overboard.',
    },
    seamanship: {
      title: 'Manoeuvring, mooring, anchoring and engine',
      nav: 'Manoeuvring and engine',
      // REVIEW(en): "stern-to mooring" for vez krmom, glossary marks it uncertain.
      description: 'Stern-to mooring, anchoring, knots, the engine and maintenance.',
    },
    quiz: {
      title: 'Revision quiz',
      nav: 'Quiz',
      description: 'Revision questions on every topic, with an explanation after each answer.',
    },
    imprint: {
      title: 'Legal notice',
      nav: 'Legal notice',
      description: 'Legal notice of this free study site: operator, contact and liability.',
    },
    privacy: {
      title: 'Privacy policy',
      nav: 'Privacy',
      description:
        'Privacy policy: no tracking, no cookies, hosting on GitHub Pages and what your browser stores.',
    },
  },
  topics: {
    exam: 'The exam and a study plan',
    boat: 'The boat and its parts',
    regulations: 'Regulations and distance from the shore',
    equipment: 'Documents and equipment',
    collisions: 'Collision avoidance',
    lights: 'Lights and day shapes',
    sound: 'Sound signals',
    buoyage: 'Buoyage (IALA A)',
    navigation: 'Charts and navigation',
    compass: 'Compass and course',
    chart: 'Chart work',
    weather: 'Weather and Adriatic winds',
    safety: 'Safety and distress calls',
    seamanship: 'Manoeuvring, mooring and anchoring',
    engine: 'Engine and maintenance',
    quiz: 'Revision quiz',
  },
  home: {
    lead: 'Every exam topic in one place, with drawings, interactive exercises and a quiz. Mark a topic as learned once you have mastered it. Your progress is saved only in your browser.',
    exam: {
      intro:
        'What the category B licence covers, what the exam looks like and how to spread your study over the last five days.',
      cards: [
        {
          title: 'What you may skipper',
          text: 'Boats and yachts for personal use up to a gross tonnage of 30, with no engine power limit. Gross tonnage measures the internal volume of a vessel, not its weight.',
        },
        {
          title: 'Who examines you',
          // REVIEW(en): "harbour master’s office" for lučka kapetanija, glossary marks it uncertain.
          text: 'The examination board of the harbour master’s office: a chair and two members. The questions cover regulations, collision avoidance, lights, buoyage, navigation, meteorology and safety.',
        },
        {
          title: 'What to bring',
          text: 'Your identity card, proof that you paid the fee and, if they ask for it, a medical certificate. Confirm the list with the harbour master’s office where you take the exam.',
        },
      ],
      formatTitle: 'Check the exam format',
      formatText:
        'The ministry has announced a new regulation with a computer-based part of the exam and mandatory practical training for category B. In November 2026 the exam was still oral, in front of three examiners. Before your exam, ask the harbour master’s office or your school which format applies to your exam date.',
      planTitle: 'A five day plan',
      plan: [
        '**Day one:** parts of the boat, rules on distance from the shore, equipment and documents.',
        '**Day two:** collision avoidance rules and lights. Work through the lights trainer until you score 10 out of 10.',
        '**Day three:** buoyage (lateral, cardinal and other marks) with the cards, then sound signals.',
        '**Day four:** the chart, the nautical mile, the compass and course calculation, meteorology and Adriatic winds.',
        '**Day five:** safety, distress calls, man overboard, anchoring. Do the whole quiz twice.',
      ],
    },
    pagesTitle: 'All topics',
  },
  boatAndRules,
  collisions,
  lights,
  sound,
  navigation,
  compass,
  buoyage,
  chart,
  weather,
  safety,
  seamanship,
  engine,
  quiz,
  chartFile,
  legal,
};
