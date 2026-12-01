import type { Messages } from '../messages';

export const lights: Messages['lights'] = {
  intro:
    'Nachts erkennst du ein Fahrzeug nur an seinen Lichtern. An ihrer Anordnung siehst du, was es ist, wohin es fährt und wer Vorfahrt hat.',
  arcs: {
    ariaLabel: 'Lichtsektoren eines Maschinenfahrzeugs von oben gesehen',
    masthead: 'Topplicht weiß 225°',
    starboard: 'grün 112,5°',
    port: 'rot 112,5°',
    stern: 'Hecklicht weiß 135°',
    note: 'Der Bug zeigt nach oben. Die Grenze zwischen Topplicht und Hecklicht liegt 22,5° achterlicher als querab.',
    caption:
      'Lichtsektoren eines Maschinenfahrzeugs in Fahrt von oben gesehen. Die Seitenlichter leuchten je 112,5°, das Topplicht 225°, das Hecklicht 135°, zusammen decken sie den vollen Kreis von 360° ab.',
  },
  table: {
    headers: ['Licht', 'Farbe und Sektor', 'Tragweite bei Booten unter 12 Metern'],
    rows: [
      { light: 'Topplicht (vorn)', colourArc: 'Weiß, 225°, nach vorn', range: '2 Seemeilen' },
      { light: 'Seitenlichter', colourArc: 'Backbord rot, Steuerbord grün, je 112,5°', range: '1 Seemeile' },
      { light: 'Hecklicht', colourArc: 'Weiß, 135°, nach achtern', range: '2 Seemeilen' },
      { light: 'Rundumlicht', colourArc: 'Eine Farbe, 360°', range: '2 Seemeilen' },
    ],
  },
  cardsTitle: 'Lichter und Signalkörper, die du kennen musst',
  cardsNote:
    'Tippe eine Karte an, um die Beschreibung zu sehen. Auf den Karten sind die Lichter gezeichnet, an denen man ein Fahrzeug erkennt, das Paar Rot und Grün sind die Seitenlichter, von vorn gesehen. Der Signalkörper wird am Tag dort gesetzt, wo er am besten zu sehen ist.',
  night: 'Nacht',
  day: 'Tag',
  cards: {
    anchored: {
      name: 'Fahrzeug vor Anker',
      text: 'Nachts ein weißes Rundumlicht (größere Fahrzeuge zwei, das vordere höher). Am Tag ein schwarzer Ball im Vorschiff.',
    },
    notUnderCommand: {
      name: 'Manövrierunfähig',
      text: 'Zwei rote Rundumlichter senkrecht übereinander. Macht es Fahrt durchs Wasser, zusätzlich Seitenlichter und Hecklicht. Am Tag zwei Bälle.',
    },
    restricted: {
      name: 'Manövrierbehindert',
      text: 'Rot-Weiß-Rot senkrecht. Am Tag Ball, Rhombus, Ball. Zum Beispiel ein Fahrzeug, das Kabel legt oder baggert.',
    },
    constrainedByDraught: {
      name: 'Tiefgangbehindert',
      text: 'Drei rote Rundumlichter senkrecht zusätzlich zu den Lichtern eines Maschinenfahrzeugs. Am Tag ein Zylinder.',
    },
    trawling: {
      name: 'Trawler beim Fischen',
      text: 'Grün über Weiß. Merkhilfe: grüne Wiese, weißes Schaf, der Trawler „grast“ den Grund ab. Am Tag zwei Kegel Spitze an Spitze.',
    },
    fishing: {
      name: 'Fischendes Fahrzeug (kein Trawler)',
      // REVIEW(de): "Ringwade" for plivarica and "Langleine" for parangal.
      text: 'Rot über Weiß, zum Beispiel ein Fahrzeug mit Ringwade oder Langleine. Am Tag derselbe Signalkörper wie beim Trawler.',
    },
    aground: {
      name: 'Festgekommenes Fahrzeug',
      text: 'Ankerlicht und zwei rote Lichter senkrecht. Am Tag drei Bälle senkrecht.',
    },
    pilot: {
      name: 'Lotsenfahrzeug',
      text: 'Weiß über Rot. Merkhilfe: weiße Mütze, rote Nase des Lotsen. Am Tag Flagge H.',
    },
    sailing: {
      name: 'Segelfahrzeug unter Segel',
      text: 'Nur Seitenlichter und Hecklicht, kein Topplicht. Bis 20 Meter darf es stattdessen eine Dreifarbenlaterne im Masttopp führen. Am Tag kein Signalkörper.',
    },
    sailingUnderEngine: {
      name: 'Segelboot unter Motor',
      text: 'Maschinenfahrzeug: weißes Topplicht, Seitenlichter und Hecklicht. Am Tag ein Kegel mit der Spitze nach unten, auch wenn die Segel gesetzt sind.',
    },
    towingShort: {
      name: 'Schlepper, Schleppverband bis 200 Meter',
      text: 'Zwei weiße Topplichter senkrecht, Seitenlichter, Hecklicht und ein gelbes Schlepplicht über dem Hecklicht. Am Tag kein Signalkörper.',
    },
    towingLong: {
      name: 'Schlepper, Schleppverband länger als 200 Meter',
      text: 'Drei weiße Topplichter senkrecht, Seitenlichter, Hecklicht und Gelb über dem Hecklicht. Am Tag ein Rhombus.',
    },
    towed: {
      name: 'Geschlepptes Fahrzeug',
      text: 'Nur Seitenlichter und Hecklicht. Am Tag ein Rhombus, wenn der Schleppverband länger als 200 Meter ist.',
    },
    hovercraft: {
      name: 'Luftkissenfahrzeug',
      text: 'Wenn es über dem Wasser fährt: ein gelbes Rundum-Funkellicht, zusätzlich zu Topplicht, Seitenlichtern und Hecklicht eines Maschinenfahrzeugs. Am Tag kein Signalkörper.',
    },
    diving: {
      name: 'Taucher unter Wasser',
      text: 'Ein Fahrzeug, das Taucher unterstützt, ist manövrierbehindert. Am Tag eine starre Flagge A, weiß-blau. Halte Abstand.',
    },
  },
  hovercraft: {
    title: 'Luftkissenfahrzeug',
    // REVIEW(de): "Funkellicht" for žuto bljeskajuće svjetlo, KVR wording is "gelbes Funkellicht" for air-cushion vessels.
    text: 'Wenn es über dem Wasser fährt (kein Wasser verdrängt), führt es zusätzlich zu den Lichtern eines Maschinenfahrzeugs (Topplicht, Seitenlichter und Hecklicht) **ein gelbes Funkellicht, von allen Seiten sichtbar**. Ein gelbes Funkellicht bedeutet, dass das Fahrzeug schnell ist und sich schnell nähert. Am Tag gibt es keinen besonderen Signalkörper.',
  },
  small: {
    title: 'Kleine Boote',
    items: [
      'Ein Motorboot unter 12 Metern darf statt Topplicht und Hecklicht ein weißes Rundumlicht zusätzlich zu den Seitenlichtern führen.',
      'Ein Motorboot unter 7 Metern, das langsamer als 7 Knoten fährt, darf nur ein weißes Rundumlicht führen.',
      'Ein Segelfahrzeug unter Segel führt nie ein Topplicht. Sobald es den Motor startet, wird es zum Maschinenfahrzeug und schaltet das Topplicht ein, am Tag setzt es einen Kegel mit der Spitze nach unten.',
      'Ein Ruderboot muss eine elektrische Lampe mit weißem Licht bereithalten.',
    ],
  },
  sailing: {
    title: 'Lichter des Segelfahrzeugs',
    ariaLabel:
      'Drei Möglichkeiten der Lichter eines Segelfahrzeugs unter Segel und die Lichter eines Segelboots unter Motor',
    panels: [
      ['Seitenlichter', 'und Hecklicht (Grundform)'],
      ['Dreifarbenlaterne im', 'Masttopp, nur bis 20 Meter'],
      ['Darf Rot über Grün', 'zusätzlich führen, nicht mit Dreifarbenlaterne'],
      ['Unter Motor: plus weißes', 'Topplicht, am Tag Kegel nach unten'],
    ],
    caption:
      'Alle Ansichten sind von vorn gesehen. Ein Segelfahrzeug unter 7 Metern muss, wenn es keine Lichter führen kann, eine Lampe mit weißem Licht bereithalten.',
  },
  towing: {
    title: 'Schleppen',
    ariaLabel:
      'Lichter von Schlepper und geschlepptem Fahrzeug von der Seite und von achtern sowie der Signalkörper Rhombus',
    masthead: ['zwei weiße Topplichter', '(drei, wenn der Schleppverband', 'länger als 200 Meter ist)'],
    tug: ['Schlepper:', 'Topplichter', 'und Grün'],
    towed: ['geschlepptes Fahrzeug:', 'nur Seitenlichter', 'und Hecklicht'],
    astern: 'von achtern:',
    yellow: ['gelbes', 'Schlepplicht', 'über dem Hecklicht'],
    closer: ['näher ist das Hecklicht', 'des geschleppten Fahrzeugs'],
    daytime: [
      'am Tag, Schleppverband',
      'länger als 200 Meter:',
      'Rhombus auf Schlepper und',
      'geschlepptem Fahrzeug',
    ],
    caption:
      'Das gelbe Schlepplicht hat denselben Sektor wie das Hecklicht (135°) und steht senkrecht darüber. Die Länge des Schleppverbands wird vom Heck des Schleppers bis zum Heck des geschleppten Fahrzeugs gemessen.',
    cards: [
      {
        title: 'Schlepper',
        text: 'Zwei weiße Topplichter senkrecht, drei, wenn der Schleppverband länger als 200 Meter ist. Dazu Seitenlichter, Hecklicht und ein gelbes Schlepplicht über dem Hecklicht.',
      },
      {
        title: 'Geschlepptes Fahrzeug',
        text: 'Nur Seitenlichter und Hecklicht, kein Topplicht. Am Tag ein Rhombus, wenn der Schleppverband länger als 200 Meter ist.',
      },
      {
        title: 'Schieben voraus und längsseits',
        text: 'Ein Fahrzeug, das schiebt oder längsseits schleppt, führt zwei Topplichter, Seitenlichter und Hecklicht, aber kein gelbes Schlepplicht.',
      },
      {
        title: 'Schleppen mit eingeschränkter Manövrierfähigkeit',
        text: 'Kann der Schlepper nicht vom Kurs abweichen, führt er zusätzlich Rot-Weiß-Rot (am Tag Ball, Rhombus, Ball).',
      },
      {
        title: 'Schall im Nebel',
        text: 'Schlepper: ein langer und zwei kurze Töne. Ein besetztes geschlepptes Fahrzeug direkt danach: ein langer und drei kurze Töne.',
      },
      {
        title: 'Auf See',
        text: 'Fahr nie zwischen Schlepper und geschlepptem Fahrzeug hindurch: Die Schleppleine kann unter der Wasseroberfläche liegen und ist nicht zu sehen.',
      },
    ],
  },
  trainer: {
    title: 'Trainer für Lichter und Signalkörper',
    modesLabel: 'Tageszeit',
    modes: { night: 'Nacht', day: 'Tag', mixed: 'Gemischt' },
    score: '{ok} von {all} richtig',
    nightQuestion: 'Nachts: Was siehst du?',
    dayQuestion: 'Am Tag: Welches Fahrzeug ist das?',
    next: 'Nächstes Fahrzeug',
    right: 'Richtig.',
    wrong: 'Falsch, das ist: {name}.',
    nightScene: 'Nachtszene mit den Lichtern eines Fahrzeugs',
    dayScene: 'Tagszene eines Fahrzeugs mit Signalkörpern',
    aspects: {
      ahead: 'Das Fahrzeug kommt dir direkt entgegen, mit dem Bug auf dich zu.',
      port: 'Du siehst seine Backbordseite (rot): Es fährt von deiner Steuerbordseite nach links. Wenn sich eure Kurse kreuzen, musst du ausweichen.',
      starboard: 'Du siehst seine Steuerbordseite (grün): Es fährt von deiner Backbordseite nach rechts.',
      astern: 'Du siehst sein Heck: Es entfernt sich von dir.',
      allRound: 'Rundumlichter sind aus jeder Richtung zu sehen.',
    },
    extra: {
      hovercraft:
        'Ein gelbes Rundum-Funkellicht führt ein Luftkissenfahrzeug, wenn es über dem Wasser fährt.',
      tricolour: 'Dieses Segelfahrzeug führt eine Dreifarbenlaterne im Masttopp (erlaubt bis 20 Meter).',
      redOverGreen: 'Rot über Grün im Masttopp darf nur ein Segelfahrzeug unter Segel führen.',
      towAstern:
        'Gelb über dem Hecklicht bedeutet, dass dieses Fahrzeug schleppt. Dahinter ist das geschleppte Fahrzeug.',
      towMasthead: '{n} Topplichter senkrecht bedeuten Schleppen.',
      sailNoMasthead: 'Kein Topplicht: Das ist ein Segelfahrzeug.',
    },
    nightVessels: {
      powerUnder50: 'Maschinenfahrzeug unter 50 Metern in Fahrt',
      powerOver50: 'Maschinenfahrzeug über 50 Meter in Fahrt',
      sailing: 'Segelfahrzeug unter Segel',
      towingShort: 'Schlepper, Schleppverband bis 200 Meter',
      towingLong: 'Schlepper, Schleppverband länger als 200 Meter',
      anchored: 'Fahrzeug vor Anker',
      nucStopped: 'Manövrierunfähiges Fahrzeug ohne Fahrt durchs Wasser',
      nucMaking: 'Manövrierunfähiges Fahrzeug mit Fahrt durchs Wasser',
      restricted: 'Manövrierbehindertes Fahrzeug',
      constrained: 'Tiefgangbehindertes Fahrzeug',
      trawling: 'Trawler beim Fischen',
      fishing: 'Fischendes Fahrzeug (kein Trawler)',
      aground: 'Festgekommenes Fahrzeug',
      pilot: 'Lotsenfahrzeug im Dienst',
      hovercraft: 'Luftkissenfahrzeug',
    },
    dayVessels: {
      anchored: {
        name: 'Fahrzeug vor Anker',
        explain:
          'Ein schwarzer Ball im Vorschiff, dort, wo er am besten zu sehen ist. Nachts ein weißes Rundumlicht.',
      },
      notUnderCommand: {
        name: 'Manövrierunfähiges Fahrzeug',
        explain: 'Zwei schwarze Bälle senkrecht. Nachts zwei rote Lichter.',
      },
      restricted: {
        name: 'Manövrierbehindertes Fahrzeug',
        explain: 'Ball, Rhombus, Ball. Nachts Rot-Weiß-Rot.',
      },
      constrained: {
        name: 'Tiefgangbehindertes Fahrzeug',
        explain: 'Schwarzer Zylinder. Nachts drei rote Lichter senkrecht.',
      },
      fishing: {
        name: 'Fischendes Fahrzeug',
        explain:
          'Zwei Kegel Spitze an Spitze. Am Tag ist der Signalkörper für Trawler und andere fischende Fahrzeuge gleich, unterscheiden kann man sie erst nachts an den Lichtern.',
      },
      aground: {
        name: 'Festgekommenes Fahrzeug',
        explain: 'Drei schwarze Bälle senkrecht. Nachts Ankerlicht und zwei rote Lichter.',
      },
      sailingUnderEngine: {
        name: 'Segelboot unter Motor',
        explain:
          'Ein Segelboot, das unter Motor fährt (auch mit gesetzten Segeln), setzt einen Kegel mit der Spitze nach unten. Die Regeln behandeln es als Maschinenfahrzeug.',
      },
      sailing: {
        name: 'Segelfahrzeug unter Segel',
        explain:
          'Ein Segelfahrzeug nur unter Segel hat keinen Signalkörper. Es hat Vorfahrt vor einem Maschinenfahrzeug.',
      },
      diving: {
        name: 'Fahrzeug, das Taucher unterstützt',
        explain: 'Starre Flagge A (weiß-blau). Taucher sind unter Wasser, halte Abstand und fahr langsam.',
      },
      pilot: {
        name: 'Lotsenfahrzeug im Dienst',
        explain: 'Flagge H (weiß-rot). Nachts Weiß über Rot.',
      },
      power: {
        name: 'Maschinenfahrzeug in Fahrt',
        explain: 'Ein Maschinenfahrzeug in Fahrt hat am Tag keinen Signalkörper.',
      },
      towingLong: {
        name: 'Schleppverband länger als 200 Meter',
        explain:
          'Rhombus auf Schlepper und geschlepptem Fahrzeug. Ein kürzerer Schleppverband hat am Tag keinen Signalkörper. Fahr nie zwischen ihnen hindurch.',
      },
    },
  },
};

export const sound: Messages['sound'] = {
  intro:
    'Ein kurzer Ton dauert etwa eine Sekunde, ein langer vier bis sechs Sekunden. Klicke ein Signal an, um es zu hören.',
  playNote:
    'Die Töne sind hier gekürzt, damit du sie schneller hörst, das Verhältnis von kurz zu lang bleibt erhalten.',
  headers: ['Signal', 'Bedeutung', 'Ton'],
  play: 'Anhören',
  bell: 'Glocke',
  short: 'kurz',
  long: 'lang',
  signals: {
    starboard: 'Ich ändere meinen Kurs nach Steuerbord',
    port: 'Ich ändere meinen Kurs nach Backbord',
    astern: 'Meine Maschine geht rückwärts',
    doubt:
      'Ich verstehe deine Absichten nicht oder zweifle, dass du genug zur Vermeidung einer Kollision tust (mindestens fünf kurze Töne)',
    bend: 'Ich nähere mich einer Krümmung oder einer unübersichtlichen Stelle. Ein Fahrzeug hinter der Krümmung antwortet mit demselben Signal.',
    overtakeStarboard: 'Enges Fahrwasser: Ich beabsichtige, dich an deiner Steuerbordseite zu überholen',
    overtakePort: 'Enges Fahrwasser: Ich beabsichtige, dich an deiner Backbordseite zu überholen',
    agree: 'Antwort des Fahrzeugs, das überholt wird: Ich bin einverstanden',
  },
  fogTitle: 'Signale bei Nebel und verminderter Sicht',
  fogHeaders: ['Signal', 'Wer es gibt', 'Ton'],
  fog: {
    powerMaking: 'Maschinenfahrzeug mit Fahrt durchs Wasser, mindestens alle zwei Minuten',
    powerStopped: 'Maschinenfahrzeug in Fahrt, aber gestoppt (ohne Fahrt durchs Wasser), alle zwei Minuten',
    restricted:
      'Segelfahrzeug, fischendes Fahrzeug, manövrierunfähiges, manövrierbehindertes oder tiefgangbehindertes Fahrzeug, schleppendes Fahrzeug',
    towed: 'Besetztes geschlepptes Fahrzeug, direkt nach dem Signal des Schleppers',
    anchored: 'Fahrzeug vor Anker: etwa fünf Sekunden rasches Läuten der Glocke, jede Minute',
  },
  small: {
    title: 'Boot unter 12 Metern',
    text: 'Es muss nicht alle Schallsignalgeräte haben, die für größere Fahrzeuge vorgeschrieben sind, aber ein anderes Mittel, mit dem es ein wirksames Schallsignal gibt (Horn, Pfeife), in Abständen von höchstens zwei Minuten.',
  },
};
