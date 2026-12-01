import type { Messages } from '../messages';

export const navigation: Messages['navigation'] = {
  intro:
    'Position, Distanz und Fahrt. In diesem Teil lässt dich die Prüfungskommission gern etwas messen oder ausrechnen.',
  globe: {
    ariaLabel: 'Geografische Breite und Länge auf der Erdkugel',
    equator: 'Äquator (0° Breite)',
    pole: 'Nordpol',
    meridian: 'Nullmeridian (Greenwich, 0° Länge)',
    position: 'deine Position',
    latitude: [
      'Geografische Breite',
      'von 0° am Äquator bis 90° am Pol',
      'Nord oder Süd. Adria: etwa 42° bis 45,5° Nord.',
    ],
    longitude: [
      'Geografische Länge',
      'von 0° in Greenwich bis 180°',
      'Ost oder West. Adria: etwa 13° bis 19,5° Ost.',
    ],
    notation: [
      'Schreibweise einer Position',
      "43° 30,5' Nord, 16° 26,2' Ost",
      '1° = 60 Minuten, 1 Minute = 60 Sekunden',
    ],
  },
  cards: [
    {
      title: 'Seemeile',
      text: '1 Seemeile = 1852 Meter = eine Minute geografischer Breite. Eine Kabellänge ist ein Zehntel Seemeile, etwa 185 Meter.',
    },
    {
      title: 'Knoten',
      text: 'Einheit der Fahrt: eine Seemeile pro Stunde. Ein Boot, das 10 Knoten läuft, legt in einer Stunde 10 Seemeilen zurück, also etwa 18,5 Kilometer.',
    },
    {
      title: 'Messen auf der Karte',
      text: 'Die Distanz misst du mit dem Stechzirkel an der seitlichen Breitenskala (linker oder rechter Kartenrand), auf der Höhe der Stelle, an der du misst. Nie an der oberen oder unteren Längenskala.',
    },
    {
      title: 'Kurs und Richtung',
      text: 'Angegeben in Grad von 000° bis 360°, von Nord im Uhrzeigersinn. Ost ist 090°, Süd 180°, West 270°.',
    },
  ],
  chart: {
    ariaLabel: 'Ausschnitt einer Seekarte mit Tiefen, Tiefenlinien, Klippe, Wrack und Leuchtturm',
    // REVIEW(de): "Unterwasserklippe" for hrid ispod površine, glossary has only Klippe.
    rock: 'Unterwasserklippe',
    wreck: 'Wrack',
    lighthouse: 'Leuchtturm',
    isobath: 'Tiefenlinie (Linie gleicher Tiefe)',
    depths: 'Tiefen in Metern',
    note: 'Vereinfachte Zeichnung. Die echten Seekarten für die Adria gibt das HHI (Kroatisches Hydrographisches Institut) heraus.',
  },
  calculator: {
    title: 'Rechner für Distanz, Fahrt und Zeit',
    speed: 'Fahrt (Knoten)',
    time: 'Zeit (Minuten)',
    distance: 'Distanz (Seemeilen)',
    solveFor: 'Berechne',
    options: { d: 'Distanz', t: 'Zeit', v: 'Fahrt' },
    calculating: 'wird berechnet',
    enterTwo: 'Gib zwei bekannte Werte ein.',
    resultDistance: 'Distanz: **{d}** Seemeilen',
    resultTime: 'Zeit: **{duration}**',
    resultSpeed: 'Fahrt: **{v}** Knoten',
    stepsDistance: [
      'Grundformel: Distanz = Fahrt × Zeit. Die Fahrt ist in Knoten (Seemeilen pro Stunde), also muss die Zeit in Stunden sein.',
      'Minuten in Stunden: {t} Minuten ÷ 60 = {h} Stunden.',
      'Distanz: {v} Knoten × {h} Stunden = **{d} Seemeilen**.',
      // REVIEW(de): "Sechzigerregel" for pravilo šezdesetice, no fixed German term known.
      'Schneller im Kopf (Sechzigerregel): {v} × {t} ÷ 60 = {d} Seemeilen.',
      'In Kilometern: {d} × 1,852 = {km} Kilometer.',
    ],
    stepsTime: [
      'Aus der Formel Distanz = Fahrt × Zeit folgt Zeit = Distanz ÷ Fahrt.',
      'Zeit: {d} Seemeilen ÷ {v} Knoten = {h} Stunden.',
      'Stunden in Minuten: {h} × 60 = {m} Minuten.',
    ],
    stepsTimeSplit: 'In Stunden und Minuten zerlegen: {m} Minuten ≈ {hh} × 60 + {mm} = **{duration}**.',
    stepsTimeRound: 'Gerundet: **{duration}**.',
    stepsTimeQuick: 'Schneller im Kopf: {d} × 60 ÷ {v} = {m} Minuten.',
    stepsSpeed: [
      'Aus der Formel Distanz = Fahrt × Zeit folgt Fahrt = Distanz ÷ Zeit. Die Zeit muss in Stunden sein.',
      'Minuten in Stunden: {t} Minuten ÷ 60 = {h} Stunden.',
      'Fahrt: {d} Seemeilen ÷ {h} Stunden = **{v} Knoten**.',
      'Schneller im Kopf: {d} × 60 ÷ {t} = {v} Knoten.',
    ],
    hours: { one: 'Stunde', few: 'Stunden', other: 'Stunden' },
    minutes: { one: 'Minute', few: 'Minuten', other: 'Minuten' },
    duration: '{h} {hours} und {m} {minutes}',
    durationMinutes: '{m} {minutes}',
    caption:
      'Distanz = Fahrt × Zeit. Sechzigerregel: Fahrt in Knoten × Minuten ÷ 60 = Seemeilen. Mit 12 Knoten legst du alle 5 Minuten 1 Seemeile zurück.',
  },
  chartWorkLink: 'Übe Kartenlesen, Kurs und Position auf den Übungskarten',
  publications: {
    title: 'Nautische Veröffentlichungen',
    // REVIEW(de): German equivalents for the Croatian publications (Seehandbuch, Leuchtfeuerverzeichnis, Nachrichten für Seefahrer) are my choice.
    text: 'Neben der Karte nutzt man den Peljar (Seehandbuch: Beschreibung von Küste, Häfen und Ankerplätzen), den Popis svjetala i signala (Leuchtfeuer- und Signalverzeichnis) und den Oglas za pomorce (Nachrichten für Seefahrer), der Änderungen an den Karten und vorübergehende Gefahren bekannt gibt.',
  },
};

export const compass: Messages['compass'] = {
  intro:
    'Der Magnetkompass zeigt nicht nach rechtweisend Nord. Zwei Fehler musst du unterscheiden und zusammenrechnen können: die Mw (Missweisung) und die Abl (Ablenkung).',
  direction: 'Rechenrichtung',
  directions: { k2p: 'Kompasskurs zu rechtweisendem Kurs', p2k: 'rechtweisender Kurs zu Kompasskurs' },
  inputCompass: 'Magnetkompasskurs (°)',
  inputTrue: 'Rechtweisender Kurs (°)',
  deviation: 'Ablenkung (°, Ost +)',
  variation: 'Missweisung (°, Ost +)',
  // REVIEW(de): "Beschickungen" for ispravke (corrections), the usual German navigation term?
  givenK2p:
    'Gegeben: MgK (Magnetkompasskurs) {kk}, Ablenkung {dev}, Missweisung {var}. Vom Kompass zur Karte werden die Beschickungen mit Vorzeichen **addiert**.',
  stepsK2p: [
    'Kompass → missweisend: mwK (missweisender Kurs) = MgK + Abl = {kk} {devSigned} = {mkResult}',
    'Missweisend → rechtweisend: rwK (rechtweisender Kurs) = mwK + Mw = {mk} {varSigned} = {pkResult}',
    'Probe in einem Schritt: rwK = MgK + Abl + Mw = {kk} {devSigned} {varSigned} = {pk}',
  ],
  resultK2p: 'rwK (rechtweisender Kurs) = {pk}',
  givenP2k:
    'Gegeben: rwK (rechtweisender Kurs) {pk}, auf der Karte gemessen, Missweisung {var}, Ablenkung {dev}. Von der Karte zum Kompass werden die Beschickungen mit Vorzeichen **abgezogen**.',
  stepsP2k: [
    'Rechtweisend → missweisend: mwK (missweisender Kurs) = rwK − Mw = {pk} {varSigned} = {mkResult}',
    'Missweisend → Kompass: MgK (Magnetkompasskurs) = mwK − Abl = {mk} {devSigned} = {kkResult}',
    'Probe in einem Schritt: MgK = rwK − Mw − Abl = {pk} {varSigned} {devSigned} = {kk}',
  ],
  resultP2k: 'MgK (Magnetkompasskurs) = {kk}',
  wrapAdd: '{raw} → 360° addieren → **{v}**',
  wrapSub: '{raw} → 360° abziehen → **{v}**',
  east: '{v}° Ost (+)',
  west: '{v}° West (−)',
  hint: 'In der Zeichnung wird jeder Kurs von seinem eigenen Nord im Uhrzeigersinn bis zur gelben Kurslinie gemessen: rwK von rechtweisend Nord, mwK von missweisend Nord, MgK von Kompassnord. Östliche Missweisung und Ablenkung drehen Nord nach rechts, deshalb ist der Winkel von diesem Nord bis zum Kurs kleiner.',
  drawing: {
    ariaLabel: 'Rechtweisend Nord, missweisend Nord, Kompassnord und Kurs des Bootes mit Winkeln',
    trueNorth: 'rechtweisend Nord',
    magneticNorth: 'missweisend Nord',
    // REVIEW(de): "Kompassnord" for kompasni sjever.
    compassNorth: 'Kompassnord',
    course: 'Kurs des Bootes',
    variation: 'Mw',
    deviation: 'Abl',
  },
  captionScaled:
    'Die Winkel von Missweisung und Ablenkung sind in der Zeichnung etwa {k}-fach vergrößert, damit man sie unterscheiden kann. Der Kurs ist in seiner richtigen Richtung gezeichnet. Die Zahlen an den Bögen sind exakt.',
  captionExact: 'Die Zahlen an den Bögen sind exakt.',
  formula: {
    title: 'Formel',
    items: [
      'mwK (missweisender Kurs) = MgK (Magnetkompasskurs) + Abl (Ablenkung)',
      'rwK (rechtweisender Kurs) = mwK (missweisender Kurs) + Mw (Missweisung)',
      'Umgekehrt, von der Karte zum Kompass: MgK (Magnetkompasskurs) = rwK (rechtweisender Kurs) − Mw (Missweisung) − Abl (Ablenkung)',
    ],
    note: 'In der Adria ist die Missweisung heute klein und östlich, einige Grad. Den genauen Wert und die jährliche Änderung liest du an der Kompassrose der Karte ab.',
  },
};
