import type { RouteId, TopicId } from '../routes';
import type { BuoyId } from '../data/buoys';
import type { PriorityId, ScenarioId, VesselKind } from '../data/scenarios';
import type { ChartId, ChartObjectKind, RhythmExampleId, SymbolCropId } from '../data/charts';
import type { LightColour, Rhythm } from '../lib/lightChar';
import type { BeaufortId, RadioCallId, WindId } from '../data/weather';
import type { QuizId } from '../data/quiz';
import type { DayVesselId, FogId, LightCardId, NightVesselId, SoundId } from '../data/lights';

/**
 * Every user visible string, one object per language. Plain strings only,
 * no JSX. "**bold**" is the only inline markup, rendered by <Rich>.
 * Placeholders like {done} are filled by fmt() in format.ts.
 * Editorial rules (no semicolons, no en or em dashes) are enforced by
 * editorial.test.ts over every string in every dictionary.
 */
export interface Card {
  title: string;
  text: string;
}

/** The chart workbench (prototype #wb, lines 945 to 970 and 1676 to 1810). */
export interface Workbench {
  title: string;
  intro: string;
  keyboard: string;
  noScript: string;
  fullscreen: string;
  closeFullscreen: string;
  zoomIn: string;
  zoomOut: string;
  fit: string;
  loading: string;
  loadError: string;
  liveCursor: string;
  chooseChart: string;
  chooseTool: string;
  viewer: string;
  info: string;
  modes: { pos: string; course: string; plot: string; brg: string; dr: string };
  marks: { position: string; start: string; dr: string; you: string; exact: string };
  clear: string;
  cleared: string;
  pos: { prompt: string; result: string };
  course: {
    deviation: string;
    speed: string;
    promptA: string;
    promptB: string;
    result: string;
    resultCompass: string;
    resultTime: string;
    endpoints: string;
  };
  plot: {
    latDeg: string;
    latMin: string;
    lonDeg: string;
    lonMin: string;
    go: string;
    prompt: string;
    missing: string;
    outside: string;
    result: string;
  };
  brg: {
    bearing1: string;
    bearing2: string;
    deviation: string;
    compass: string;
    go: string;
    prompt: string;
    second: string;
    ready: string;
    needObjects: string;
    needBearings: string;
    trueBearings: string;
    parallel: string;
    behind: string;
    result: string;
  };
  dr: {
    course: string;
    speed: string;
    time: string;
    go: string;
    prompt: string;
    start: string;
    needStart: string;
    needValues: string;
    result: string;
  };
  tasks: {
    title: string;
    intro: string;
    types: { read: string; plot: string; course: string; light: string; variation: string; compass: string };
    check: string;
    next: string;
    end: string;
    correct: string;
    wrong: string;
    degrees: string;
    minutes: string;
    read: { prompt: string; latDeg: string; latMin: string; lonDeg: string; lonMin: string; result: string };
    plot: { prompt: string; result: string };
    course: { prompt: string; course: string; distance: string; result: string };
    light: { prompt: string; result: string };
    variation: { prompt: string; result: string };
    compass: { prompt: string; answer: string; east: string; west: string; result: string };
  };
}

/** A section of a legal page. Links with href "route:imprint" point to a page of the site. */
export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  links?: { label: string; href: string }[];
}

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
  boatAndRules: {
    boat: {
      intro: string;
      top: {
        ariaLabel: string;
        bow: string;
        stern: string;
        port: string;
        starboard: string;
        cockpit: string;
        centreline: string;
        direction: string;
        caption: string;
      };
      side: {
        ariaLabel: string;
        deck: string;
        cabin: string;
        hull: string;
        keel: string;
        rudder: string;
        propeller: string;
        freeboard: string;
        draught: string;
        waterline: string;
        caption: string;
      };
      cards: Card[];
    };
    regulations: {
      intro: string;
      zones: {
        ariaLabel: string;
        shore: string;
        zone50: [string, string];
        zone150: string;
        zone300: string;
        beyond: string;
        noPowerBoats: string[];
        knotsMax: string;
        planing: string;
        planingNote: string;
        diver: string;
        beaches: string;
        vessels: string;
        caption: string;
      };
      key: { title: string; items: string[] };
      dutiesTitle: string;
      duties: Card[];
    };
    equipment: {
      intro: string;
      documentsTitle: string;
      documents: Card[];
      safetyTitle: string;
      kit: {
        ariaLabel: string;
        lifejacket: [string, string];
        lifebuoy: [string, string];
        extinguisher: [string, string];
        anchor: [string, string];
        oars: [string, string];
        flares: [string, string];
        firstAid: [string, string];
        torch: [string, string];
        caption: string;
      };
      key: { title: string; text: string };
    };
  };
  collisions: {
    intro: string;
    basics: {
      title: string;
      headOn: { tab: string; ariaLabel: string; boatA: string; boatB: string; note: string };
      crossing: {
        tab: string;
        ariaLabel: string;
        giveWay: string;
        standOn: [string, string];
        seesRed: string;
      };
      overtaking: {
        tab: string;
        ariaLabel: string;
        overtaken: string;
        overtaking: string;
        sector: string;
        note: string;
      };
    };
    redGreen: { title: string; text: string };
    priority: {
      title: string;
      intro: string;
      headers: [string, string, string];
      rows: Record<PriorityId, { vessel: string; example: string }>;
    };
    examples: {
      title: string;
      askedNote: string;
      intro: string;
      legend: string;
      chooseScenario: string;
      textbook: string;
      firstPrompt: string;
      nextPrompt: string;
      allPassed: string;
      notYet: string;
      defaultHint: string;
      restart: string;
      showSolution: string;
      boat: string;
      doneClean: string;
      /** Plural forms by Intl.PluralRules category, {n} is the count. */
      doneWithErrors: { one: string; few: string; other: string };
      allSolutions: string;
      kinds: Record<VesselKind, string>;
      channel: string;
      port: { shore: string; basin: string; sea: string; breakwater: string };
      scenarios: Record<
        ScenarioId,
        {
          title: string;
          question: string;
          hint?: string;
          /** One reason per step of the passing order. */
          why: string[];
          answerTitle: string;
          answer: string[];
          /** Track labels by boat label, for boats with labelAt. */
          trackLabels?: Partial<Record<'A' | 'B' | 'C', string>>;
        }
      >;
    };
    sailing: {
      title: string;
      ariaLabel: string;
      wind: string;
      differentTacks: string;
      sameTack: string;
      portTack: [string, string];
      starboardTack: [string, string];
      windward: [string, string];
      leeward: [string, string];
      caption: string;
      cards: Card[];
    };
  };
  lights: {
    intro: string;
    arcs: {
      ariaLabel: string;
      masthead: string;
      starboard: string;
      port: string;
      stern: string;
      note: string;
      caption: string;
    };
    table: {
      headers: [string, string, string];
      rows: { light: string; colourArc: string; range: string }[];
    };
    cardsTitle: string;
    cardsNote: string;
    night: string;
    day: string;
    cards: Record<LightCardId, { name: string; text: string }>;
    hovercraft: { title: string; text: string };
    small: { title: string; items: string[] };
    sailing: { title: string; ariaLabel: string; panels: [string, string][]; caption: string };
    towing: {
      title: string;
      ariaLabel: string;
      masthead: [string, string, string];
      tug: [string, string, string];
      towed: [string, string, string];
      astern: string;
      yellow: [string, string, string];
      closer: [string, string];
      daytime: [string, string, string, string];
      caption: string;
      cards: Card[];
    };
    trainer: {
      title: string;
      modesLabel: string;
      modes: { night: string; day: string; mixed: string };
      score: string;
      nightQuestion: string;
      dayQuestion: string;
      next: string;
      right: string;
      wrong: string;
      nightScene: string;
      dayScene: string;
      aspects: Record<'ahead' | 'port' | 'starboard' | 'astern' | 'allRound', string>;
      extra: {
        hovercraft: string;
        tricolour: string;
        redOverGreen: string;
        towAstern: string;
        towMasthead: string;
        sailNoMasthead: string;
      };
      nightVessels: Record<NightVesselId, string>;
      dayVessels: Record<DayVesselId, { name: string; explain: string }>;
    };
  };
  sound: {
    intro: string;
    playNote: string;
    headers: [string, string, string];
    play: string;
    bell: string;
    short: string;
    long: string;
    signals: Record<SoundId, string>;
    fogTitle: string;
    fogHeaders: [string, string, string];
    fog: Record<FogId, string>;
    small: { title: string; text: string };
  };
  navigation: {
    intro: string;
    globe: {
      ariaLabel: string;
      equator: string;
      pole: string;
      meridian: string;
      position: string;
      latitude: [string, string, string];
      longitude: [string, string, string];
      notation: [string, string, string];
    };
    cards: Card[];
    chart: {
      ariaLabel: string;
      rock: string;
      wreck: string;
      lighthouse: string;
      isobath: string;
      depths: string;
      note: string;
    };
    calculator: {
      title: string;
      speed: string;
      time: string;
      distance: string;
      solveFor: string;
      options: { d: string; t: string; v: string };
      calculating: string;
      enterTwo: string;
      resultDistance: string;
      resultTime: string;
      resultSpeed: string;
      stepsDistance: string[];
      stepsTime: string[];
      stepsTimeSplit: string;
      stepsTimeRound: string;
      stepsTimeQuick: string;
      stepsSpeed: string[];
      hours: { one: string; few: string; other: string };
      minutes: { one: string; few: string; other: string };
      duration: string;
      durationMinutes: string;
      caption: string;
    };
    chartWorkLink: string;
    publications: { title: string; text: string };
  };
  compass: {
    intro: string;
    direction: string;
    directions: { k2p: string; p2k: string };
    inputCompass: string;
    inputTrue: string;
    deviation: string;
    variation: string;
    givenK2p: string;
    stepsK2p: [string, string, string];
    resultK2p: string;
    givenP2k: string;
    stepsP2k: [string, string, string];
    resultP2k: string;
    wrapAdd: string;
    wrapSub: string;
    east: string;
    west: string;
    hint: string;
    drawing: {
      ariaLabel: string;
      trueNorth: string;
      magneticNorth: string;
      compassNorth: string;
      course: string;
      variation: string;
      deviation: string;
    };
    captionScaled: string;
    captionExact: string;
    formula: { title: string; items: string[]; note: string };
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
  chart: {
    intro: string;
    cards: Card[];
    charts: Record<ChartId, { short: string; full: string }>;
    objects: Record<ChartObjectKind, string>;
    /** "{place}, {object}" for a breakwater light of a named harbour. */
    objectWithPlace: string;
    /** A position, "{lat} sjeverno, {lon} istočno". */
    latLon: string;
    header: {
      title: string;
      titleAlt: string;
      titleText: string[];
      roseAlt: string;
      roseText: string[];
    };
    variationKey: { title: string; text: string; years: { one: string; few: string; other: string } };
    depths: {
      title: string;
      soundingsAlt: string;
      soundingsText: string[];
      shoalAlt: string;
      shoalText: string[];
    };
    symbols: { title: string; items: Record<SymbolCropId, { alt: string; text: string }> };
    lightsOnChart: {
      title: string;
      alt: string;
      intro: string;
      example: string;
      parts: string[];
      fog: string;
    };
    rhythm: {
      title: string;
      intro: string;
      headers: [string, string, string, string];
      play: string;
      rows: Record<RhythmExampleId, { description: string; where: string }>;
    };
    notation: { headers: [string, string, string]; rows: [string, string, string][] };
    lamp: {
      title: string;
      select: string;
      fromCharts: string;
      fromTable: string;
      start: string;
      periodLabel: string;
      staticNote: string;
      colours: Record<LightColour, string>;
      sectored: string;
      alternating: string;
      rhythms: Record<Rhythm, string>;
      group: string;
      plusLongFlash: string;
      period: string;
      height: string;
      range: string;
      rangeSectored: string;
      seconds: { one: string; few: string; other: string };
      metres: { one: string; few: string; other: string };
      miles: { one: string; few: string; other: string };
    };
    plotting: {
      title: string;
      ariaLabel: string;
      start: string;
      end: string;
      ruler: [string, string];
      steps: string[];
      exampleTitle: string;
      example: string;
      deviationNote: string;
    };
    position: { title: string; cards: Card[] };
    bearings: {
      title: string;
      ariaLabel: string;
      lighthouse: string;
      position: string;
      bearing: string;
      steps: string[];
      cards: Card[];
    };
    workbench: Workbench;
  };
  weather: {
    intro: string;
    rose: {
      ariaLabel: string;
      north: string;
      /** "{name}, puše sa {direction}". */
      button: string;
      blowsFrom: string;
      directions: Record<WindId, string>;
      descriptions: Record<WindId, string>;
      caption: string;
    };
    compare: { title: string; headers: [string, string, string]; rows: [string, string, string][] };
    beaufort: {
      title: string;
      headers: [string, string, string, string];
      rows: Record<BeaufortId, { name: string; sea: string }>;
      /** Number ranges: "{a} i {b}" for two forces, "{a} do {b}" for more. */
      pair: string;
      range: string;
      lessThan: string;
      orMore: string;
    };
    cards: Card[];
  };
  safety: {
    intro: string;
    calls: Record<RadioCallId, Card>;
    numbers: { title: string; items: string[] };
    mayday: { title: string; steps: string[] };
    overboard: {
      title: string;
      ariaLabel: string;
      wind: string;
      person: string;
      turn: string;
      approach: [string, string];
      steps: string[];
    };
    cards: Card[];
    signals: { title: string; intro: string; items: string[] };
  };
  seamanship: {
    intro: string;
    cards: Card[];
    anchoring: {
      title: string;
      ariaLabel: string;
      depth: string;
      chain: string;
      rope: string;
      bottom: string;
      wind: string;
      steps: string[];
    };
    mooring: { title: string; intro: string; steps: string[]; warning: string };
    knots: { title: string; cards: Card[] };
  };
  engine: { intro: string; cards: Card[] };
  quiz: {
    intro: string;
    roundSize: string;
    sizes: { ten: string; twenty: string; all: string };
    newRound: string;
    /** "Točno {ok} od {answered}, odgovoreno {answered} od {total}". */
    score: string;
    result: string;
    resultNotes: { great: string; good: string; again: string };
    showAnswer: string;
    rightAnswer: string;
    correct: string;
    wrong: string;
    more: string;
    staticNote: string;
    years: { one: string; few: string; other: string };
    /** The first answer is the right one, the quiz shuffles them. */
    questions: Record<
      QuizId,
      { question: string; answers: [string, string, string, string]; explanation: string }
    >;
  };
  /** Labels printed on the generated practice charts (scripts/charts). */
  chartFile: {
    titles: Record<ChartId, string>;
    subtitles: Record<ChartId, string>;
    scale: string;
    shallow: string;
    milesScale: string;
    notForNavigation: string;
    datums: string;
    /** "{v} istočno", "{v} sjeverno" under the scales. */
    east: string;
    north: string;
    mainland: string;
    channel: string;
    submarineCable: string;
    anchorage: string;
    wreck: string;
    newWreck: string;
    fishFarm: [string, string];
    restricted: [string, string];
    leadingLine: string;
    fogSignal: string;
    sectors: { W: string; R: string; G: string };
    seabed: { sand: string; mud: string; rock: string; gravel: string; sandMud: string };
  };
  legal: {
    /** Which language version is binding (German). */
    bindingNote: string;
    updated: string;
    imprint: LegalSection[];
    privacy: LegalSection[];
  };
}
