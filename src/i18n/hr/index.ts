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

export const hr: Messages = {
  meta: {
    siteName: 'Voditelj brodice B',
    siteDescription:
      'Besplatne pripreme za ispit za voditelja brodice B kategorije u Hrvatskoj: propisi, izbjegavanje sudara, svjetla, oznake, navigacija i kviz, s crtežima i interaktivnim vježbama.',
    ogLocale: 'hr_HR',
    languageName: 'Hrvatski',
  },
  ui: {
    skipToContent: 'Preskoči na sadržaj',
    mainNavigation: 'Glavna navigacija',
    topicsMenu: 'Teme',
    closeMenu: 'Zatvori',
    switchLanguage: 'Jezik',
    theme: { label: 'Tema', auto: 'Auto', light: 'Svijetla', dark: 'Tamna' },
    learned: { mark: 'Označi kao naučeno', done: 'Naučeno', progress: '{done} od {total} tema naučeno' },
    askedAtExam: 'Pitano na ispitu',
    notOfficial:
      'Ovo nije službeni ispitni materijal. Pravila provjeri u važećem pravilniku i u lučkoj kapetaniji prije ispita.',
    reportError: 'Našao si grešku?',
    reportErrorLink: 'Prijavi je na GitHubu',
    previousPage: 'Prethodno',
    nextPage: 'Sljedeće',
    allTopics: 'Sve teme',
    tapToFlip: 'Dodirni za opis',
    notFoundTitle: 'Stranica nije pronađena',
    notFoundText: 'Ova adresa ne postoji. Možda je tema premještena.',
    backHome: 'Na početnu',
  },
  routes: {
    home: {
      title: 'Voditelj brodice B kategorije',
      nav: 'Početna',
      description:
        'Besplatne pripreme za ispit za voditelja brodice B kategorije u Hrvatskoj, s crtežima, interaktivnim vježbama i kvizom.',
    },
    boatAndRules: {
      title: 'Brodica, propisi i oprema',
      nav: 'Brodica i propisi',
      description: 'Dijelovi brodice, udaljenost od obale, ograničenja brzine, dokumenti i obvezna oprema.',
    },
    collisionAvoidance: {
      title: 'Izbjegavanje sudara',
      nav: 'Izbjegavanje sudara',
      description:
        'Pravila o prednosti, ljestvica prednosti, jedrilice i interaktivni scenariji susreta brodova.',
    },
    lightsAndSound: {
      title: 'Svjetla, dnevni znakovi i zvučni signali',
      nav: 'Svjetla i zvuk',
      description: 'Svjetla i dnevni znakovi plovila, trenažer svjetala i zvučni signali s reprodukcijom.',
    },
    buoyage: {
      title: 'Oznake na moru (IALA A)',
      nav: 'Oznake na moru',
      description:
        'Lateralne, kardinalne i ostale oznake sustava IALA A (Međunarodno udruženje svjetioničarskih službi, regija A) s karticama, vršnim oznakama i svjetlima.',
    },
    navigation: {
      title: 'Navigacija i kompas',
      nav: 'Navigacija i kompas',
      description:
        'Širina i dužina, nautička milja, brzina, vrijeme i put, varijacija, devijacija i računanje kursa.',
    },
    chartWork: {
      title: 'Rad s pomorskom kartom',
      nav: 'Rad s kartom',
      description:
        'Čitanje karte, karakteristike svjetala, ucrtavanje kursa, pozicija iz dva azimuta i vježbe na karti.',
    },
    weatherAndSafety: {
      title: 'Vrijeme i sigurnost',
      nav: 'Vrijeme i sigurnost',
      description: 'Vjetrovi Jadrana, Beaufortova ljestvica, poziv u pomoć i čovjek u moru.',
    },
    seamanship: {
      title: 'Manevriranje, vez, sidrenje i motor',
      nav: 'Manevriranje i motor',
      description: 'Vez krmom, sidrenje, čvorovi, motor i održavanje.',
    },
    quiz: {
      title: 'Kviz za ponavljanje',
      nav: 'Kviz',
      description: 'Pitanja za ponavljanje sa svim temama i objašnjenjem nakon svakog odgovora.',
    },
    imprint: {
      title: 'Impresum',
      nav: 'Impresum',
      description: 'Impresum ove besplatne stranice za učenje: vlasnik, kontakt i odgovornost.',
    },
    privacy: {
      title: 'Izjava o privatnosti',
      nav: 'Privatnost',
      description:
        'Izjava o privatnosti: bez praćenja i kolačića, smještaj na GitHub Pages i što sprema tvoj preglednik.',
    },
  },
  topics: {
    exam: 'Ispit i plan učenja',
    boat: 'Brodica i njezini dijelovi',
    regulations: 'Propisi i udaljenost od obale',
    equipment: 'Dokumenti i oprema',
    collisions: 'Izbjegavanje sudara',
    lights: 'Svjetla i dnevni znakovi',
    sound: 'Zvučni signali',
    buoyage: 'Oznake na moru (IALA A)',
    navigation: 'Karta i navigacija',
    compass: 'Kompas i kurs',
    chart: 'Rad s pomorskom kartom',
    weather: 'Vrijeme i vjetrovi Jadrana',
    safety: 'Sigurnost i poziv u pomoć',
    seamanship: 'Manevriranje, vez i sidrenje',
    engine: 'Motor i održavanje',
    quiz: 'Kviz za ponavljanje',
  },
  home: {
    lead: 'Sve teme za ispit na jednom mjestu, s crtežima, interaktivnim vježbama i kvizom. Označi temu kao naučenu kad je svladaš, napredak se sprema samo u tvom pregledniku.',
    exam: {
      intro:
        'Što dozvola kategorije B pokriva, kako izgleda ispit i kako rasporediti učenje u zadnjih pet dana.',
      cards: [
        {
          title: 'Što smiješ voziti',
          text: 'Brodice i jahte za osobne potrebe do 30 bruto tona, bez ograničenja snage motora. Bruto tonaža je mjera unutarnjeg volumena plovila, a ne njegove težine.',
        },
        {
          title: 'Tko ispituje',
          text: 'Ispitno povjerenstvo lučke kapetanije: predsjednik i dva člana. Pitanja pokrivaju propise, izbjegavanje sudara, svjetla, oznake, navigaciju, meteorologiju i sigurnost.',
        },
        {
          title: 'Što ponijeti',
          text: 'Osobnu iskaznicu, potvrdu o uplati pristojbe i, ako je traže, liječničko uvjerenje. Popis potvrdi u kapetaniji gdje polažeš.',
        },
      ],
      formatTitle: 'Provjeri oblik ispita',
      formatText:
        'Ministarstvo je najavilo novi pravilnik s računalnim dijelom ispita i obveznom praktičnom plovidbom za kategoriju B. U studenom 2026. ispit je još bio usmeni pred tri ispitivača. Prije ispita provjeri u kapetaniji ili kod škole koji se oblik primjenjuje na tvom roku.',
      planTitle: 'Plan za pet dana',
      plan: [
        '**Prvi dan:** dijelovi brodice, propisi o udaljenosti od obale, oprema i dokumenti.',
        '**Drugi dan:** pravila o izbjegavanju sudara i svjetla. Odradi trenažer svjetala dok ne pogađaš 10 od 10.',
        '**Treći dan:** oznake na moru (lateralne, kardinalne, ostale) s karticama, zatim zvučni signali.',
        '**Četvrti dan:** karta, nautička milja, kompas i računanje kursa, meteorologija i vjetrovi Jadrana.',
        '**Peti dan:** sigurnost, poziv u pomoć, čovjek u moru, sidrenje. Riješi cijeli kviz dvaput.',
      ],
    },
    pagesTitle: 'Sve teme',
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
