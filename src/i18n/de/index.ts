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

export const de: Messages = {
  meta: {
    // REVIEW(de): "Bootsführer Kategorie B" for "Voditelj brodice B", the Croatian licence has no exact German name.
    siteName: 'Bootsführer Kategorie B',
    siteDescription:
      'Kostenlose Vorbereitung auf die Prüfung zum Bootsführer der Kategorie B in Kroatien: Vorschriften, Kollisionsverhütung, Lichter, Seezeichen, Navigation und Quiz, mit Zeichnungen und interaktiven Übungen.',
    ogLocale: 'de_DE',
    languageName: 'Deutsch',
  },
  ui: {
    skipToContent: 'Zum Inhalt springen',
    mainNavigation: 'Hauptnavigation',
    topicsMenu: 'Themen',
    closeMenu: 'Schließen',
    switchLanguage: 'Sprache',
    theme: { label: 'Design', auto: 'Auto', light: 'Hell', dark: 'Dunkel' },
    learned: {
      mark: 'Als gelernt markieren',
      done: 'Gelernt',
      progress: '{done} von {total} Themen gelernt',
    },
    askedAtExam: 'In der Prüfung gefragt',
    // REVIEW(de): "Hafenkapitanat" for lučka kapetanija, glossary marks it uncertain.
    notOfficial:
      'Das ist kein offizielles Prüfungsmaterial. Prüfe die Regeln vor der Prüfung in der geltenden Verordnung und beim Hafenkapitanat.',
    reportError: 'Einen Fehler gefunden?',
    reportErrorLink: 'Melde ihn auf GitHub',
    previousPage: 'Zurück',
    nextPage: 'Weiter',
    allTopics: 'Alle Themen',
    tapToFlip: 'Tippen für die Beschreibung',
    notFoundTitle: 'Seite nicht gefunden',
    notFoundText: 'Diese Adresse gibt es nicht. Vielleicht wurde das Thema verschoben.',
    backHome: 'Zur Startseite',
  },
  routes: {
    home: {
      title: 'Bootsführer Kategorie B',
      nav: 'Start',
      description:
        'Kostenlose Vorbereitung auf die Prüfung zum Bootsführer der Kategorie B in Kroatien, mit Zeichnungen, interaktiven Übungen und Quiz.',
    },
    boatAndRules: {
      title: 'Boot, Vorschriften und Ausrüstung',
      nav: 'Boot und Vorschriften',
      description:
        'Teile des Boots, Abstand zum Ufer, Geschwindigkeitsgrenzen, Dokumente und Pflichtausrüstung.',
    },
    collisionAvoidance: {
      title: 'Kollisionsverhütung',
      nav: 'Kollisionsverhütung',
      description:
        'Ausweichregeln, Rangfolge der Fahrzeuge, Segelfahrzeuge und interaktive Begegnungssituationen.',
    },
    lightsAndSound: {
      title: 'Lichter, Signalkörper und Schallsignale',
      nav: 'Lichter und Schall',
      description: 'Lichter und Signalkörper von Fahrzeugen, Lichtertrainer und Schallsignale zum Anhören.',
    },
    buoyage: {
      title: 'Seezeichen (IALA A)',
      nav: 'Seezeichen',
      description:
        'Lateral-, Kardinal- und weitere Zeichen des Systems IALA A (Internationale Vereinigung der Seezeichenverwaltungen, Region A) mit Lernkarten, Toppzeichen und Feuern.',
    },
    navigation: {
      title: 'Navigation und Kompass',
      nav: 'Navigation und Kompass',
      description:
        'Breite und Länge, Seemeile, Geschwindigkeit, Zeit und Distanz, Missweisung, Ablenkung und Kursberechnung.',
    },
    chartWork: {
      title: 'Arbeit mit der Seekarte',
      nav: 'Kartenarbeit',
      description:
        'Seekarte lesen, Feuerkennungen, Kurs eintragen, Standort aus zwei Peilungen und Übungen auf der Karte.',
    },
    weatherAndSafety: {
      title: 'Wetter und Sicherheit',
      nav: 'Wetter und Sicherheit',
      description: 'Winde der Adria, Beaufortskala, Notruf und Mensch über Bord.',
    },
    seamanship: {
      // REVIEW(de): "Anlegen mit dem Heck zur Pier" for vez krmom, glossary marks the term uncertain.
      title: 'Manöver, Anlegen, Ankern und Motor',
      nav: 'Manöver und Motor',
      description: 'Anlegen mit dem Heck zur Pier, Ankern, Knoten, Motor und Wartung.',
    },
    quiz: {
      title: 'Quiz zur Wiederholung',
      nav: 'Quiz',
      description: 'Wiederholungsfragen zu allen Themen mit einer Erklärung nach jeder Antwort.',
    },
    imprint: {
      title: 'Impressum',
      nav: 'Impressum',
      description: 'Impressum dieser kostenlosen Lernseite: Anbieter, Kontakt und Haftung.',
    },
    privacy: {
      title: 'Datenschutzerklärung',
      nav: 'Datenschutz',
      description:
        'Datenschutzerklärung: kein Tracking, keine Cookies, Hosting bei GitHub Pages und was dein Browser speichert.',
    },
  },
  topics: {
    exam: 'Prüfung und Lernplan',
    boat: 'Das Boot und seine Teile',
    regulations: 'Vorschriften und Abstand zum Ufer',
    equipment: 'Dokumente und Ausrüstung',
    collisions: 'Kollisionsverhütung',
    lights: 'Lichter und Signalkörper',
    sound: 'Schallsignale',
    buoyage: 'Seezeichen (IALA A)',
    navigation: 'Karte und Navigation',
    compass: 'Kompass und Kurs',
    chart: 'Arbeit mit der Seekarte',
    weather: 'Wetter und Winde der Adria',
    safety: 'Sicherheit und Notruf',
    seamanship: 'Manöver, Anlegen und Ankern',
    engine: 'Motor und Wartung',
    quiz: 'Quiz zur Wiederholung',
  },
  home: {
    lead: 'Alle Prüfungsthemen an einem Ort, mit Zeichnungen, interaktiven Übungen und Quiz. Markiere ein Thema als gelernt, wenn du es beherrschst. Der Fortschritt wird nur in deinem Browser gespeichert.',
    exam: {
      intro:
        'Was der Schein der Kategorie B abdeckt, wie die Prüfung abläuft und wie du das Lernen auf die letzten fünf Tage verteilst.',
      cards: [
        {
          title: 'Was du fahren darfst',
          // REVIEW(de): "Bruttotonnen" for bruto tona, German texts may use BRZ (Bruttoraumzahl).
          text: 'Boote und Jachten für den privaten Gebrauch bis 30 Bruttotonnen, ohne Begrenzung der Motorleistung. Die Bruttotonnage ist ein Maß für das Innenvolumen des Fahrzeugs, nicht für sein Gewicht.',
        },
        {
          title: 'Wer prüft',
          text: 'Die Prüfungskommission des Hafenkapitanats: ein Vorsitzender und zwei Mitglieder. Die Fragen decken Vorschriften, Kollisionsverhütung, Lichter, Seezeichen, Navigation, Wetterkunde und Sicherheit ab.',
        },
        {
          title: 'Was du mitbringst',
          text: 'Personalausweis, Nachweis über die bezahlte Gebühr und, falls verlangt, ein ärztliches Zeugnis. Lass dir die Liste beim Hafenkapitanat bestätigen, bei dem du die Prüfung ablegst.',
        },
      ],
      formatTitle: 'Prüfungsform prüfen',
      formatText:
        'Das Ministerium hat eine neue Verordnung mit einem Prüfungsteil am Computer und verpflichtender praktischer Ausbildung auf dem Wasser für die Kategorie B angekündigt. Im November 2026 war die Prüfung noch mündlich vor drei Prüfern. Frag vor der Prüfung beim Hafenkapitanat oder bei deiner Schule nach, welche Form für deinen Termin gilt.',
      planTitle: 'Plan für fünf Tage',
      plan: [
        '**Erster Tag:** Teile des Boots, Vorschriften zum Abstand vom Ufer, Ausrüstung und Dokumente.',
        '**Zweiter Tag:** Ausweichregeln und Lichter. Übe mit dem Lichtertrainer, bis du 10 von 10 triffst.',
        '**Dritter Tag:** Seezeichen (Lateral-, Kardinal- und weitere Zeichen) mit den Lernkarten, danach Schallsignale.',
        '**Vierter Tag:** Karte, Seemeile, Kompass und Kursberechnung, Wetterkunde und Winde der Adria.',
        '**Fünfter Tag:** Sicherheit, Notruf, Mensch über Bord, Ankern. Löse das ganze Quiz zweimal.',
      ],
    },
    pagesTitle: 'Alle Themen',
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
