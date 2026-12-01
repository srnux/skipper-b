import type { Messages } from '../messages';

/** Topic 11 of the prototype, lines 785 to 970 and 1597 to 1672. */
export const chart: Messages['chart'] = {
  intro:
    'Kartenlesen, Kurs, Distanz und Position auf vier Übungskarten. Die Gebiete sind erfunden, aber die Karten haben alles, was eine echte Seekarte hat: Gradnetz und Randskalen, Tiefen, Seezeichen, Leuchtfeuer und Kompassrose.',
  cards: [
    { title: 'Kartenlesen', text: 'Kartentitel, Maßstab, Tiefen, Gefahren, Leuchtfeuer und Abkürzungen.' },
    {
      title: 'Distanz',
      text: 'Mit dem Stechzirkel an der seitlichen Breitenskala, eine Minute ist eine Seemeile.',
    },
    {
      title: 'Kurs und Peilung',
      text: 'Rechtweisender Kurs von der Kompassrose der Karte, dann Umrechnung in den Kompasskurs über Missweisung und Ablenkung.',
    },
    { title: 'Position', text: 'Koordinaten eines Punktes ablesen und gegebene Koordinaten eintragen.' },
    {
      title: 'Terrestrische Navigation',
      text: 'Standort aus zwei Peilungen auf Objekte und Koppelort aus Kurs, Fahrt und Zeit.',
    },
  ],
  charts: {
    chart1: {
      short: 'Karte 1',
      full: 'Übungskarte 1, Inseln Lastovac und Mrkan, Maßstab etwa 1 : 50 000',
    },
    chart2: {
      short: 'Karte 2',
      full: 'Übungskarte 2, Luka Zaton und Einfahrtskanal, Maßstab etwa 1 : 50 000',
    },
    chart3: { short: 'Karte 3', full: 'Übungskarte 3, Prolaz Vratnik, Maßstab etwa 1 : 50 000' },
    chart4: { short: 'Karte 4', full: 'Übungskarte 4, Rt Oštri und offene See, Maßstab etwa 1 : 50 000' },
  },
  objects: {
    named: '{place}',
    // REVIEW(de): "linke Mole" and "rechte Mole" for lijevi and desni lukobran (left and right seen when entering).
    breakwaterPort: 'linke Mole',
    breakwaterStarboard: 'rechte Mole',
    harbourLightPort: 'Hafenfeuer, linke Mole',
    harbourLightStarboard: 'Hafenfeuer, rechte Mole',
    lateralPort: 'Backbord-Lateralzeichen',
    lateralStarboard: 'Steuerbord-Lateralzeichen',
    cardinalN: 'Nord-Kardinalzeichen',
    cardinalE: 'Ost-Kardinalzeichen',
    cardinalS: 'Süd-Kardinalzeichen',
    cardinalW: 'West-Kardinalzeichen',
    isolatedDanger: 'Einzelgefahrenzeichen',
    // REVIEW(de): "Ansteuerungszeichen" for oznaka sigurne vode, glossary marks it uncertain.
    safeWater: 'Ansteuerungszeichen',
    special: 'Sonderzeichen',
    // REVIEW(de): "Notfall-Wracktonne" for oznaka nove opasnosti, glossary marks it uncertain.
    newDanger: 'Notfall-Wracktonne',
  },
  objectWithPlace: '{place}, {object}',
  latLon: '{lat} Nord, {lon} Ost',
  header: {
    title: 'Kartentitel',
    titleAlt: 'Titelfeld der Übungskarte 1 mit Titel, Maßstab und Skala in Seemeilen',
    titleText: [
      '**Titel und Maßstab.** Die Übungskarten haben einen Maßstab von etwa 1 : 50 000. Kroatische Küstenkarten für die Fahrt entlang der Küste haben meist den Maßstab 1 : 100 000, dabei ist 1 Zentimeter auf der Karte 1 Kilometer in der Natur. Hafenpläne haben einen größeren Maßstab und zeigen deshalb mehr Einzelheiten.',
      // REVIEW(de): "mittleres Springniedrigwasser der niedrigeren Niedrigwasser" for srednja razina nižih niskih voda živih morskih mijena (mean lower low water springs).
      '**Tiefen** beziehen sich auf einen sehr niedrigen Wasserstand (mittleres Springniedrigwasser der niedrigeren Niedrigwasser). Die tatsächliche Tiefe ist deshalb fast immer gleich oder größer als die eingetragene. **Höhen** von Leuchttürmen und Gipfeln werden vom mittleren Meeresspiegel aus gemessen.',
      '**Die Skala** im Titelfeld zeigt Seemeilen, aber in der Prüfung misst du die Distanz mit dem Stechzirkel an der seitlichen Breitenskala.',
    ],
    roseAlt: "Kompassrose der Übungskarte 1 mit der Missweisung 2°20'E 2016 (6'E)",
    roseText: [
      '**Die Kompassrose** dient zum Ablesen des rechtweisenden Kurses. Der äußere Ring hat Grade von 000° bis 360°, und Nord der Rose ist rechtweisend (geografisch) Nord.',
      "An der senkrechten Linie steht die **Missweisung**: auf Übungskarte 1 „2°20'E 2016 (6'E)“. Das heißt: 2016 betrug die Missweisung 2°20' Ost, und sie nimmt jährlich um 6' zu.",
      '**Positionen vom Satellitengerät.** Das Gerät arbeitet im System WGS-84 (World Geodetic System 1984). Ältere Karten wurden in einem anderen System erstellt, und auf ihnen steht, um wie viel die Position vom Gerät vor dem Eintragen verschoben werden muss, meist etwa 0,3 Minuten. Auf den Übungskarten gibt es keine Verschiebung.',
    ],
  },
  variationKey: {
    title: 'Missweisung für dieses Jahr',
    text: "Vom Jahr auf der Karte bis {year} sind {years} {yearsWord} vergangen. Änderung: {years} × 6' = {change}' = {changeDm}. Missweisung für Übungskarte 1 im Jahr {year}: 2°20' + {changeDm} = **{result} Ost**. In der Prüfung rechnest du immer mit dem laufenden Jahr.",
    years: { one: 'Jahr', few: 'Jahre', other: 'Jahre' },
  },
  depths: {
    title: 'Tiefen, Küste und Gefahren',
    soundingsAlt: 'Ausschnitt der Übungskarte 1 mit Tiefen, Tiefenlinien und blau gefärbtem Flachwasser',
    soundingsText: [
      '**Zahlen im Wasser sind Tiefen in Metern.** Die kleine Zahl unten rechts sind Zehntel: 12 mit einer kleinen 8 bedeutet 12,8 Meter.',
      '**Tiefenlinien** verbinden Punkte gleicher Tiefe (5, 10, 20, 50 Meter). Blau gefärbtes Wasser ist flach: dunkler bis 5 Meter, heller bis 10 Meter. Je dichter die Tiefenlinien, desto steiler fällt der Grund ab.',
      // REVIEW(de): German names for the seabed letters, "Schlick" for mud.
      '**Buchstaben im Wasser** beschreiben den Grund: S Sand, M Schlick (englisch mud), R Fels (englisch rock), G Kies (englisch gravel). Zum Ankern suchst du S oder M.',
    ],
    shoalAlt: 'Einzelne Untiefe von 3 Metern mit Nord-Kardinalzeichen',
    shoalText: [
      '**Eine Zahl in einem gestrichelten Kreis** ist eine einzelne Untiefe mit dieser Tiefe: (3) ist eine Untiefe von 3 Metern. Hier ist sie zusätzlich mit einem Nord-Kardinalzeichen markiert, du passierst sie also nördlich.',
      // REVIEW(de): Croatian name abbreviations kept as printed on the charts, German meaning in brackets. Publication title kept in Croatian with a translation.
      '**Abkürzungen in Namen** sind kroatisch: Rt (Kap), U (uvala, Bucht), L (luka, Hafen), Hr (hrid, Klippe), Plič (plićina, Untiefe), Gr (greben, Riff). Die vollständige Liste der Zeichen steht in der Veröffentlichung „Znaci i kratice na hrvatskim pomorskim kartama“ (Zeichen und Abkürzungen in kroatischen Seekarten, Karte 1) des HHI (Kroatisches Hydrographisches Institut).',
    ],
  },
  symbols: {
    title: 'Weitere Zeichen',
    items: {
      cable: {
        alt: 'Seekabel und Ankerverbotsgebiet auf Übungskarte 2',
        text: '**Seekabel und Ankerverbot.** Die gewellte violette Linie ist das Kabel, und durchgestrichene Anker zeigen, dass hier nicht geankert wird.',
      },
      harbourEntry: {
        alt: 'Einfahrt in den Hafen Zaton mit Lateralzeichen, Hafenfeuern und Leitlinie',
        // REVIEW(de): "Leitlinie" for pokriveni smjer, glossary marks it uncertain.
        text: '**Hafeneinfahrt.** Lateralzeichen (rot an Backbord, grün an Steuerbord beim Einlaufen), Hafenfeuer auf den Molen und die Leitlinie 090°: Wenn zwei Marken an Land genau hintereinander stehen, ist das Fahrzeug auf der sicheren Linie.',
      },
      sectorLight: {
        alt: 'Sektorenfeuer Rt Vrata mit weißen und roten Sektoren',
        text: '**Sektorenfeuer.** Gestrichelte Linien vom Leuchtturm trennen die Sektoren. Solange du Weiß siehst, bist du auf der sicheren Linie durch die Durchfahrt. Rot bedeutet, dass du in Richtung Gefahr abgekommen bist.',
      },
      fishFarm: {
        alt: 'Fischzuchtanlage, begrenzt durch Sonderzeichen',
        text: '**Besonderes Gebiet.** Die Fischzuchtanlage ist durch Sonderzeichen begrenzt: gelb, mit gelbem Kreuz, gelbes Licht.',
      },
      newDanger: {
        alt: 'Blau-gelbe Notfall-Wracktonne an einem Wrack',
        text: '**Neue Gefahr.** Blau-gelbes Zeichen an einem Wrack, das noch nicht in Karten und Veröffentlichungen eingetragen ist.',
      },
      restricted: {
        alt: 'Sperrgebiet, begrenzt durch eine violette gestrichelte Linie',
        text: '**Sperrgebiet.** Violette gestrichelte Grenze mit Beschriftung, zum Beispiel ein militärisches Übungsgebiet. Dort fährst du nicht hinein.',
      },
    },
  },
  lightsOnChart: {
    title: 'Leuchtfeuer auf der Karte',
    alt: 'Leuchtturm Rt Oštri auf Übungskarte 4 mit seiner Kennung',
    intro:
      'Ein Leuchtturm ist ein Stern mit einer violetten „Flamme“. Daneben steht die Kennung, zum Beispiel Rt Oštri auf Übungskarte 4:',
    example: 'Fl(3) 15s 45m 20M',
    parts: [
      'keine Farbangabe = weiß',
      'Fl(3) = Gruppe aus 3 Blitzen (englisch flash)',
      '15s = die Folge wiederholt sich alle 15 Sekunden',
      '45m = Feuerhöhe 45 Meter',
      '20M = Tragweite 20 Seemeilen',
    ],
    // REVIEW(de): Croatian chart prints "Nauto" (nautophone), the German pages show INT 1 "Horn".
    fog: 'Darunter steht „Horn 30s 2M“: ein Nebelhorn, ein Schallsignal bei Nebel, alle 30 Sekunden, hörbar bis 2 Seemeilen.',
  },
  rhythm: {
    title: 'Kennung (Rhythmus) eines Feuers',
    intro:
      'Helle Teile des Streifens sind Licht, dunkle Teile Dunkelheit. Die Linie darunter zeigt eine Wiederkehr (Periode). Die Taste ▶ startet dieses Feuer im Simulator unter der Tabelle.',
    headers: ['Lichtfolge', 'Abkürzung', 'Beschreibung', 'Wo du es triffst'],
    play: 'Im Simulator zeigen: {character}',
    rows: {
      fixed: {
        description: 'Festfeuer (F, englisch fixed): leuchtet ohne Unterbrechung.',
        where: 'Hafenfeuer, Molenbeleuchtung',
      },
      // REVIEW(de): German rhythm names Blitz, Gleichtakt, unterbrochen, Funkel, schnelles Funkeln, Blink, Wechselfeuer follow the glossary, which marks them uncertain.
      flash: {
        description: 'Blitz (Fl): Licht kürzer als Dunkelheit, ein Blitz pro Wiederkehr.',
        where: 'Die meisten Leuchttürme, zum Beispiel Rt Vir Fl 5s (Karte 1)',
      },
      occulting: {
        description: 'Unterbrochen (Oc): das Licht dauert länger als die Dunkelheit.',
        where: 'Hafen- und Küstenfeuer',
      },
      isophase: {
        description: 'Gleichtakt (Iso): Licht und Dunkelheit dauern gleich lang.',
        where: 'Ansteuerungszeichen Iso 4s (Karte 3)',
      },
      groupFlash: {
        description:
          'Blitzgruppe (Fl(3)): in jeder Wiederkehr eine Gruppe aus 3 Blitzen, dann eine längere Dunkelheit.',
        where: 'Rt Oštri Fl(3) 15s (Karte 4)',
      },
      quick: {
        description: 'Funkel (Q, englisch quick): ununterbrochen, 50 bis 80 pro Minute.',
        where: 'Nord-Kardinalzeichen (Karte 3)',
      },
      veryQuick: {
        description: 'Schnelles Funkeln (VQ, englisch very quick): ununterbrochen, 80 bis 160 pro Minute.',
        where: 'Nord-Kardinalzeichen (andere Variante)',
      },
      interruptedQuick: {
        description:
          'Unterbrochenes Funkeln (IQ, englisch interrupted quick): eine Folge von Funkelblitzen, dann Dunkelheit, dann wieder von vorn.',
        where: 'Selten, besondere Feuer',
      },
      groupOcculting: {
        description:
          'Gruppen-unterbrochen (Oc(2)): das Licht wird in jeder Wiederkehr zweimal hintereinander unterbrochen. Auf manchen Karten steht Gp Oc(2).',
        where: 'Küstenfeuer',
      },
      alternating: {
        description:
          'Wechselfeuer (Al, englisch alternating): das Licht wechselt die Farbe, zum Beispiel weiß und dann rot.',
        where: 'Feuer, die besonders auffallen sollen, Notfall-Wracktonne (Karte 3)',
      },
      morse: {
        description:
          'Morsefeuer (Mo): die Blitze ergeben einen Buchstaben. Der Buchstabe K ist lang, kurz, lang.',
        where: 'Ansteuerungszeichen (Mo (A)), Radarbaken',
      },
      longFlash: {
        description: 'Blink (LFl, englisch long flash): der Blitz dauert 2 Sekunden oder länger.',
        where: 'Süd-Kardinalzeichen Q(6)+LFl 15s (Karte 2)',
      },
    },
  },
  notation: {
    headers: ['Zeichen', 'Bedeutung', 'Beispiel von den Übungskarten'],
    rows: [
      [
        'W, R, G, Y, Bu',
        'Farbe: weiß (W), rot (R), grün (G), gelb (Y), blau (Bu). Steht keine Farbe beim Rhythmus, ist das Feuer weiß.',
        'Hafenfeuer Luka Brižna: Fl R 3s und Fl G 3s (Karte 1)',
      ],
      [
        'WR',
        'Sektorenfeuer: aus verschiedenen Richtungen sieht man es in verschiedenen Farben. Die Sektorgrenzen sind gestrichelte Linien in der Karte.',
        'Rt Vrata: Fl WR 4s 18m 8/5M, weiß sichtbar 8, rot 5 Seemeilen (Karte 3)',
      ],
      [
        'Obscd',
        'Verdeckter Sektor (englisch obscured): in dieser Richtung ist das Feuer nicht zu sehen.',
        'Nicht auf den Übungskarten',
      ],
      [
        'Zahl mit s',
        'Wiederkehr (Periode): Zeit in Sekunden vom Beginn einer Folge bis zum Beginn der nächsten.',
        'Rt Kosa: Fl(2) 10s (Karte 1)',
      ],
      ['Zahl mit m', 'Feuerhöhe über dem mittleren Meeresspiegel, in Metern.', 'Rt Pećina: 22m (Karte 2)'],
      ['Zahl mit M', 'Tragweite des Feuers in Seemeilen.', 'Rt Oštri: 20M (Karte 4)'],
      [
        'Horn, Siren, Racon',
        'Horn und Sirene sind Schallsignale bei Nebel. Racon (Radarantwortbake) ist eine Radarbake, die auf dem Radar als Morsezeichen erscheint.',
        'Rt Oštri: Horn 30s 2M (Karte 4)',
      ],
    ],
  },
  lamp: {
    title: 'Feuer-Simulator',
    select: 'Feuer von deinen Karten',
    fromCharts: 'Übungskarte {n}',
    fromTable: 'Kennungen aus der Tabelle',
    start: '0 s',
    periodLabel: '{s} s (Wiederkehr)',
    staticNote:
      'Dein System verlangt reduzierte Bewegung, deshalb blinkt das Feuer nicht. Der Streifen zeigt die ganze Folge.',
    colours: { W: 'weiß', R: 'rot', G: 'grün', Y: 'gelb', Bu: 'blau' },
    sectored: 'weiß und rot in Sektoren',
    alternating: '{colours} im Wechsel',
    rhythms: {
      F: 'Festfeuer',
      Fl: 'Blitze',
      LFl: 'Blink (langer Blitz)',
      Q: 'Funkel (schnelle Blitze)',
      VQ: 'schnelles Funkeln',
      IQ: 'unterbrochenes Funkeln',
      Oc: 'unterbrochen, Licht länger als Dunkelheit',
      Iso: 'Gleichtakt, Licht und Dunkelheit gleich lang',
      Mo: 'Morsebuchstabe {letter}',
    },
    group: '{rhythm} in Gruppen zu {n}',
    plusLongFlash: 'dann ein Blink',
    // REVIEW(de): "Wiederkehr" for period (perioda), alternative "Periode".
    period: 'Wiederkehr {n} {unit}',
    height: 'Feuerhöhe {n} {unit}',
    range: 'Tragweite {n} {unit}',
    rangeSectored: 'Tragweite {white} weiß und {red} rot',
    seconds: { one: 'Sekunde', few: 'Sekunden', other: 'Sekunden' },
    metres: { one: 'Meter', few: 'Meter', other: 'Meter' },
    miles: { one: 'Seemeile', few: 'Seemeilen', other: 'Seemeilen' },
  },
  plotting: {
    title: 'Kurs auf der Karte, Schritt für Schritt',
    ariaLabel: 'Übertragen des Kurses auf die Kompassrose mit dem Parallellineal',
    start: 'A (Abfahrt)',
    end: 'B (Ziel)',
    ruler: [
      'das Parallellineal (oder zwei Dreiecke) überträgt die Richtung',
      'der Linie von A nach B in die Mitte der Rose, ohne den Winkel zu ändern',
    ],
    steps: [
      'Verbinde Abfahrtsort und Ziel mit einer geraden Linie. Prüfe, dass die Linie nicht über Land, Untiefen oder Klippen führt.',
      'Übertrage die Richtung der Linie mit dem Parallellineal oder zwei Dreiecken in die Mitte der nächsten Kompassrose.',
      'Lies am äußeren Ring der Rose den **rechtweisenden Kurs** in Fahrtrichtung ab, von A nach B. Achte darauf, nicht die Gegenrichtung abzulesen (Unterschied 180°).',
      'Miss die Distanz mit dem Stechzirkel an der seitlichen Breitenskala, auf der Höhe deiner Linie.',
      'Berechne die Missweisung für dieses Jahr und rechne um: mwK (missweisender Kurs) = rwK (rechtweisender Kurs) − Mw (Missweisung), MgK (Magnetkompasskurs) = mwK − Abl (Ablenkung). Östliche Werte werden abgezogen, wenn du von der Karte zum Kompass rechnest.',
      'Fahrtzeit = Distanz ÷ Fahrt.',
    ],
    exampleTitle: 'Gelöstes Beispiel auf Übungskarte 4',
    example:
      "Vom Leuchtturm Rt Oštri ({from}) zum Ansteuerungszeichen südlich davon ({to}). Rechtweisender Kurs **{pk}**, Distanz **{distance} Seemeilen**. Auf der Karte steht die Missweisung 2°30'E 2012 (5'E), also beträgt die Missweisung im Jahr {year} {variation} Ost. Die Ablenkung auf diesem Kurs sei 1° Ost. mwK = {pk} − {variation} = {mkExact}, gerundet {mk}. MgK = {mk} − 1° = **{kk}**. Mit 8 Knoten dauert die Fahrt etwa {minutes} Minuten.",
    // REVIEW(de): "Ablenkungstabelle" for tablica devijacije (deviation table), also called "Deviationstabelle".
    deviationNote:
      'Die Ablenkung gibt in der Prüfung der Prüfer vor oder die Ablenkungstabelle des Bootes. Hier ist sie erfunden, damit das Beispiel vollständig ist.',
  },
  position: {
    title: 'Position ablesen und eintragen',
    cards: [
      {
        title: 'Ablesen',
        text: 'Zieh mit dem Lineal vom Punkt eine waagerechte Linie zum seitlichen Kartenrand und lies die Breite ab. Dann eine senkrechte Linie zum oberen oder unteren Rand und lies die Länge ab. Oder mit dem Stechzirkel: eine Spitze auf den Punkt, die andere auf die nächste Linie des Gradnetzes, und diesen Abstand auf den Rand übertragen.',
      },
      {
        title: 'Eintragen',
        text: 'Such am seitlichen Rand die gegebene Breite und zieh eine waagerechte Linie. Such am oberen Rand die Länge und zieh eine senkrechte. Die Position liegt im Schnittpunkt. Schreib die Uhrzeit neben den Punkt.',
      },
      {
        title: 'Kartenrand',
        text: 'Der Rand ist in Minuten (schwarz-weiße Felder) und Zehntelminuten (Striche) geteilt. Auf Hafenplänen ist der Rand oft in Sekunden geteilt: 6 Sekunden sind eine Zehntelminute.',
      },
    ],
  },
  bearings: {
    title: 'Standort aus zwei Peilungen',
    ariaLabel: 'Standort im Schnittpunkt zweier Peilungen auf Leuchttürme',
    lighthouse: 'Leuchtturm {n}',
    position: 'Standort',
    bearing: 'Peilung {deg}',
    steps: [
      'Peil mit dem Kompass gleichzeitig die Richtung zu zwei Objekten, die du auf der Karte erkennst. Am besten schneiden sich die Richtungen in einem Winkel nahe 90°.',
      'Rechne die Kompasspeilungen in rechtweisende um: rechtweisende Peilung = Kompasspeilung + Ablenkung + Missweisung (Ost plus, West minus).',
      'Zieh durch jedes Objekt die Linie der rechtweisenden Peilung. Die Linie geht vom Objekt in Richtung See, also entgegengesetzt zur gemessenen Richtung (Peilung ± 180°).',
      'Der Standort liegt im Schnittpunkt. Mit drei Peilungen bekommst du ein kleines Dreieck, und der Standort liegt in seiner Mitte.',
    ],
    cards: [
      {
        title: 'Peilung und Abstand',
        text: 'Wenn du Richtung und Abstand zu einem Objekt kennst (Radar, bekannte Höhe), liegt der Standort auf der Peilungslinie, in diesem Abstand vom Objekt.',
      },
      {
        title: 'Koppelort',
        text: 'Aus dem letzten sicheren Standort, dem Kurs, der Fahrt und der vergangenen Zeit berechnest du, wo du sein solltest. Wind und Strom verändern das, deshalb musst du ihn durch Beobachtung prüfen.',
      },
    ],
  },
  workbench: {
    title: 'Arbeitstisch: übe auf einer echten Karte',
    intro:
      'Zieh die Karte zum Verschieben, Mausrad oder zwei Finger zum Vergrößern. Ein Klick auf die Karte macht, was als Werkzeug gewählt ist. Neben der Karte steht ihre Missweisung für dieses Jahr.',
    keyboard:
      'Mit der Tastatur: wähle die Karte mit der Tabulatortaste, die Pfeiltasten verschieben sie, + und − vergrößern und verkleinern, Enter setzt einen Punkt in das Fadenkreuz in der Mitte.',
    noScript:
      'Der Arbeitstisch braucht JavaScript. Ohne JavaScript siehst du hier die Karte, und die Ausschnitte oben zeigen alle Zeichen.',
    fullscreen: 'Auf Vollbild vergrößern',
    closeFullscreen: 'Vollbild schließen',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    fit: 'Ganze Karte',
    loading: 'Karte wird geladen…',
    loadError: 'Die Karte wurde nicht geladen. Lade die Seite neu.',
    liveCursor: 'Koordinaten des Zeigers',
    chooseChart: 'Karte',
    chooseTool: 'Werkzeug',
    viewer:
      '{chart}. Pfeiltasten verschieben die Karte, + und − vergrößern sie, Enter setzt einen Punkt in der Mitte.',
    info: "**{full}**. Missweisung auf der Karte {base} Ost {year} ({change}' jährlich), für {now}: **{variation} Ost**.",
    modes: {
      pos: 'Position ablesen',
      course: 'Kurs und Distanz',
      plot: 'Position eintragen',
      brg: 'Zwei Peilungen',
      dr: 'Koppelort',
    },
    marks: { position: 'Position', start: 'Start', dr: 'Koppelort', you: 'du', exact: 'genau' },
    clear: 'Löschen',
    cleared: 'Gelöscht.',
    pos: {
      prompt: 'Klick irgendwo auf die Karte, um die Position abzulesen.',
      result: 'Position: **{pos}**',
    },
    course: {
      deviation: 'Ablenkung (°, Ost +)',
      speed: 'Fahrt (Knoten)',
      promptA: 'Klick auf den Abfahrtsort A, dann auf das Ziel B.',
      promptB: 'Jetzt klick auf das Ziel B.',
      result: 'Rechtweisender Kurs **{pk}**, Distanz **{distance}** Seemeilen ({metres} Meter).',
      resultCompass:
        'mwK (missweisender Kurs) = {pk} − {variation} Missweisung = {mk}, MgK (Magnetkompasskurs) = {mk} − {deviation}° Ablenkung = **{kk}**.',
      resultTime: 'Mit {speed} Knoten dauert die Fahrt {duration}.',
      endpoints: 'A: {a}. B: {b}.',
    },
    plot: {
      latDeg: 'Breite, Grad',
      latMin: 'Minuten',
      lonDeg: 'Länge, Grad',
      lonMin: 'Minuten',
      go: 'Eintragen',
      prompt:
        'Gib die Koordinaten ein und trag sie ein. Minuten kannst du mit Dezimalstellen eingeben, zum Beispiel 12,5.',
      missing: 'Gib alle vier Werte ein.',
      outside: 'Diese Position liegt außerhalb dieser Karte.',
      result: 'Eingetragen: **{pos}**',
    },
    brg: {
      bearing1: 'Peilung zu Objekt 1 (°)',
      bearing2: 'Peilung zu Objekt 2 (°)',
      deviation: 'Ablenkung (°, Ost +)',
      compass: 'Ich gebe Kompasspeilungen ein',
      go: 'Eintragen',
      prompt:
        'Klick das erste und dann das zweite Objekt auf der Karte an (Leuchtturm, Kap, Gipfel), gib die Peilungen ein und trag sie ein.',
      second: 'Jetzt klick das zweite Objekt an.',
      ready: 'Gib die Peilungen ein und klick auf Eintragen.',
      needObjects: 'Klick zuerst zwei Objekte auf der Karte an.',
      needBearings: 'Gib beide Peilungen ein.',
      trueBearings: 'Rechtweisende Peilungen: {b1} und {b2}.',
      parallel: 'Die Peilungen sind parallel, es gibt keinen Schnittpunkt.',
      behind:
        'Die Linien schneiden sich hinter dem Objekt. Prüfe die Peilungen: Die Peilung ist die Richtung vom Boot zum Objekt.',
      result: 'Standort: **{pos}**. Abstand zu Objekt 1: {d1} Seemeilen, zu Objekt 2: {d2} Seemeilen.',
    },
    dr: {
      course: 'Rechtweisender Kurs (°)',
      speed: 'Fahrt (Knoten)',
      time: 'Zeit (Minuten)',
      go: 'Berechnen',
      prompt: 'Klick auf den letzten sicheren Standort, gib Kurs, Fahrt und Zeit ein.',
      start: 'Ausgangsposition: {pos}. Klick auf Berechnen.',
      needStart: 'Klick zuerst auf die Ausgangsposition.',
      needValues: 'Gib Kurs, Fahrt und Zeit ein.',
      result: 'Zurückgelegt {distance} Seemeilen. Koppelort: **{pos}**',
    },
    tasks: {
      title: 'Aufgaben',
      intro:
        'Wähle eine Aufgabenart. Die Aufgabe wird auf der gewählten Karte gestellt, und die Koordinaten des Zeigers werden ausgeblendet, solange du sie löst.',
      types: {
        read: 'Position ablesen',
        plot: 'Position eintragen',
        course: 'Kurs und Distanz',
        light: 'Kennung eines Feuers',
        variation: 'Missweisung',
        compass: 'Kompasskurs',
      },
      check: 'Prüfen',
      next: 'Neue Aufgabe',
      end: 'Beenden',
      correct: 'Richtig.',
      wrong: 'Nicht richtig.',
      degrees: 'Grad',
      minutes: 'Minuten',
      read: {
        prompt: 'Lies die Position des markierten Punktes auf {chart} ab. Nutze die Randskalen der Karte.',
        latDeg: 'Breite, Grad',
        latMin: 'Minuten',
        lonDeg: 'Länge, Grad',
        lonMin: 'Minuten',
        result:
          "Die Position ist {pos}. Dein Fehler: {e1}' in der Breite und {e2}' in der Länge (erlaubt {tol}').",
      },
      plot: {
        prompt: 'Klick auf {chart} die Position **{pos}** an.',
        result:
          'Du bist {distance} Seemeilen ({metres} Meter) von der gegebenen Position entfernt. Erlaubt sind {tol} Seemeilen.',
      },
      course: {
        prompt:
          'Bestimme rechtweisenden Kurs und Distanz von **{a}** nach **{b}**, als ob du direkt fährst (achte nicht darauf, ob die Linie über Land führt). Miss auf einer Papierkarte oder schätze nach dem Gradnetz.',
        course: 'Rechtweisender Kurs (°)',
        distance: 'Distanz (Seemeilen)',
        result:
          'Der rechtweisende Kurs ist {pk}, die Distanz {distance} Seemeilen. Dein Kursfehler: {error}°.',
      },
      light: {
        prompt: 'Lies die Kennung des markierten Feuers von der Karte ab ({name}).',
        result: '{name}: {character}. Das bedeutet: {meaning}.',
      },
      variation: {
        prompt:
          "Auf {chart} steht die Missweisung {base} Ost {year} ({change}'E jährlich). Wie groß ist die Missweisung im Jahr {now}?",
        result:
          "{now} − {year} = {years} {yearsWord} × {change}' = {total}'. {base} + {totalDm} = {variation} Ost.",
      },
      compass: {
        prompt:
          'Auf {chart} hast du den rechtweisenden Kurs **{pk}** gemessen. Die Missweisung für {now} beträgt {variation} Ost, die Ablenkung auf diesem Kurs {deviation}. Welchen Kompasskurs steuerst du?',
        answer: 'Kompasskurs (°)',
        east: '{n}° Ost',
        west: '{n}° West',
        result:
          'mwK (missweisender Kurs) = {pk} − {variation} = {mk}. MgK (Magnetkompasskurs) = mwK − ({deviation}°) = {kk}.',
      },
    },
  },
};
