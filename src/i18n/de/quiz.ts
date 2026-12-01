import type { Messages } from '../messages';

/**
 * Topic 16 of the prototype, the question bank Q (lines 1511 to 1560).
 * The first answer of every question is the right one. Abbreviations are
 * written out in each question that uses them, because the order is random.
 */
export const quiz: Messages['quiz'] = {
  intro:
    'Fragen aus allen Themen in zufälliger Reihenfolge. Nach jeder Antwort siehst du eine Erklärung und einen Link zu der Seite, auf der du das lernst.',
  roundSize: 'Anzahl der Fragen pro Runde',
  sizes: { ten: '10 Fragen', twenty: '20 Fragen', all: 'Alle Fragen ({n})' },
  newRound: 'Neue Runde',
  score: 'Richtig: {ok} von {answered}, beantwortet: {answered} von {total}',
  result: 'Ergebnis: {ok} von {total} ({percent} %)',
  resultNotes: {
    great: 'Ausgezeichnet. So eine Antwort will die Prüfungskommission hören.',
    good: 'Gut. Lies die Erklärungen zu den falschen Antworten und versuch noch eine Runde.',
    again: 'Geh zurück zu den Themen der falschen Antworten und versuch es dann noch einmal.',
  },
  showAnswer: 'Lösung anzeigen',
  rightAnswer: 'Richtige Antwort',
  correct: 'Richtig.',
  wrong: 'Falsch.',
  more: 'Mehr dazu: {page}',
  staticNote:
    'Ohne JavaScript zählt das Quiz keine Punkte, aber die Lösung jeder Frage kannst du unter der Frage aufklappen.',
  years: { one: 'Jahr', few: 'Jahre', other: 'Jahre' },
  questions: {
    speed200m: {
      question: 'Wie schnell darfst du 200 Meter vor der Küste höchstens fahren?',
      answers: ['8 Knoten', '5 Knoten', '12 Knoten', 'Ohne Begrenzung'],
      explanation: 'Von 150 bis 300 Meter vor der Küste höchstens 8 Knoten, näher als 150 Meter höchstens 5.',
    },
    planing: {
      question: 'Ab welchem Abstand von der Küste darfst du in Gleitfahrt fahren?',
      answers: ['Mehr als 300 Meter', 'Mehr als 150 Meter', 'Mehr als 100 Meter', 'Mehr als 50 Meter'],
      explanation:
        'Gleitfahrt ist erst ab 300 Meter vor der Küste erlaubt, wenn sie nicht örtlich verboten ist.',
    },
    diver: {
      question: 'Mit welchem Mindestabstand fährst du um eine Boje, die einen Taucher kennzeichnet?',
      answers: ['50 Meter', '10 Meter', '25 Meter', '150 Meter'],
      explanation: 'Jedes Fahrzeug hält von einer Taucherkennzeichnung mindestens 50 Meter Abstand.',
    },
    headOn: {
      question:
        'Zwei Maschinenfahrzeuge fahren auf entgegengesetzten Kursen genau aufeinander zu. Was tun sie?',
      answers: [
        'Beide weichen nach Steuerbord aus',
        'Beide weichen nach Backbord aus',
        'Das kleinere stoppt',
        'Das größere weicht aus',
      ],
      explanation: 'Beide weichen nach Steuerbord aus und passieren einander Backbord an Backbord.',
    },
    redSidelight: {
      question:
        'Du siehst das rote Seitenlicht eines anderen Maschinenfahrzeugs, die Kurse kreuzen sich. Wer weicht aus?',
      answers: ['Du', 'Das andere Fahrzeug', 'Das schnellere', 'Das kleinere'],
      explanation:
        'Rot bedeutet, dass das andere Fahrzeug an deiner Steuerbordseite ist. Wer den anderen an Steuerbord hat, weicht aus.',
    },
    overtakingSail: {
      question: 'Ein Segelfahrzeug unter Segeln überholt dein Motorboot. Wer hält sich klar?',
      answers: ['Das Segelfahrzeug', 'Dein Boot', 'Keiner', 'Wer näher an der Küste ist'],
      explanation: 'Wer überholt, hält sich immer klar, egal welche Art von Fahrzeug.',
    },
    mastheadArc: {
      question: 'Über welchen Horizontbogen scheint das Topplicht?',
      answers: ['225°', '112,5°', '135°', '360°'],
      explanation: 'Topplicht 225°, Seitenlichter je 112,5°, Hecklicht 135°.',
    },
    twoRed: {
      question: 'Nachts siehst du zwei rote Lichter senkrecht übereinander. Was ist das?',
      answers: [
        'Ein manövrierunfähiges Fahrzeug',
        'Ein Fahrzeug vor Anker',
        'Ein Lotsenfahrzeug',
        'Ein Trawler',
      ],
      explanation: 'Zwei rote Rundumlichter zeigt ein manövrierunfähiges Fahrzeug.',
    },
    greenOverWhite: {
      question: 'Ein grünes Licht über einem weißen kennzeichnet:',
      answers: [
        'Einen Trawler beim Fischen',
        'Ein Lotsenfahrzeug',
        'Ein tiefgangbehindertes Fahrzeug',
        'Ein Segelfahrzeug',
      ],
      explanation:
        'Grün über Weiß ist ein Trawler. Rot über Weiß ist ein fischendes Fahrzeug, das nicht trawlt.',
    },
    anchorShape: {
      question: 'Welchen Signalkörper zeigt ein Fahrzeug vor Anker?',
      answers: [
        'Einen schwarzen Ball',
        'Einen Kegel mit der Spitze nach unten',
        'Einen Zylinder',
        'Zwei Bälle',
      ],
      explanation: 'Ein Fahrzeug vor Anker zeigt am Tag einen schwarzen Ball am Bug.',
    },
    motorSailingShape: {
      question: 'Ein Segelfahrzeug fährt unter Motor. Was zeigt es am Tag?',
      answers: ['Einen Kegel mit der Spitze nach unten', 'Einen schwarzen Ball', 'Die Flagge A', 'Nichts'],
      explanation:
        'Ein Segelfahrzeug unter Motor ist ein Maschinenfahrzeug und zeigt am Tag einen Kegel mit der Spitze nach unten.',
    },
    threeShort: {
      question: 'Was bedeuten drei kurze Töne?',
      answers: [
        'Meine Maschine geht rückwärts',
        'Ich ändere meinen Kurs nach Steuerbord',
        'Ich ändere meinen Kurs nach Backbord',
        'Ich verstehe Ihre Absichten nicht',
      ],
      explanation: 'Ein kurzer Ton nach Steuerbord, zwei nach Backbord, drei Maschine rückwärts.',
    },
    fogUnderway: {
      question: 'Welches Schallsignal gibt ein Maschinenfahrzeug mit Fahrt durchs Wasser im Nebel?',
      answers: [
        'Einen langen Ton alle zwei Minuten',
        'Zwei lange Töne alle zwei Minuten',
        'Fünf kurze Töne',
        'Glocke jede Minute',
      ],
      explanation:
        'Einen langen Ton mindestens alle zwei Minuten. Zwei lange Töne gibt ein Maschinenfahrzeug, das gestoppt hat.',
    },
    redMarks: {
      question: 'Du läufst in einen Hafen ein. Auf welcher Seite lässt du die roten Zeichen?',
      answers: ['An Backbord', 'An Steuerbord', 'Egal', 'Du fährst zwischen zwei roten hindurch'],
      // REVIEW(de): "Internationaler Verband der Seezeichenverwaltungen" for IALA.
      explanation:
        'Im System IALA A (Internationaler Verband der Seezeichenverwaltungen, Region A) ist beim Einlaufen in einen Hafen Rot an Backbord und Grün an Steuerbord.',
    },
    northCardinal: {
      question:
        'Du siehst ein Kardinalzeichen: Schwarz über Gelb, beide Kegel zeigen nach oben. Wo passierst du es?',
      answers: ['Nördlich davon', 'Südlich davon', 'Östlich davon', 'Auf beliebiger Seite'],
      explanation: 'Das ist ein Nord-Kardinalzeichen, das sichere Wasser liegt im Norden.',
    },
    isolatedDanger: {
      question: 'Ein schwarzes Zeichen mit rotem Band und zwei schwarzen Bällen kennzeichnet:',
      answers: ['Eine Einzelgefahr', 'Sicheres Wasser', 'Ein besonderes Gebiet', 'Eine neue Gefahr'],
      explanation: 'Ein Einzelgefahrenzeichen steht direkt auf der Gefahr, rundherum ist befahrbares Wasser.',
    },
    specialMark: {
      question: 'Ein gelbes Zeichen mit einem gelben liegenden Kreuz (X) ist:',
      answers: [
        'Ein Sonderzeichen',
        'Ein Steuerbord-Lateralzeichen',
        'Ein West-Kardinalzeichen',
        'Ein Ansteuerungszeichen',
      ],
      explanation:
        'Ein Sonderzeichen kennzeichnet Badegebiete, Fischzuchtanlagen, Rohrleitungen und ähnliche Gebiete.',
    },
    nauticalMile: {
      question: 'Wie viele Meter hat eine Seemeile?',
      answers: ['1852', '1609', '1000', '1500'],
      explanation:
        'Eine Seemeile hat 1852 Meter, das ist eine Minute geografischer Breite. 1609 Meter sind eine Landmeile.',
    },
    measureDistance: {
      question: 'Wo misst du auf der Seekarte Entfernungen?',
      answers: [
        'An der seitlichen Breitenskala',
        'An der oberen Längenskala',
        'An der unteren Längenskala',
        'Mit dem Lineal in Zentimetern',
      ],
      explanation: 'An der Skala der geografischen Breite, auf der Höhe der Stelle, an der du misst.',
    },
    distance12kn: {
      question: 'Du fährst 12 Knoten. Wie weit kommst du in 30 Minuten?',
      answers: ['6 Seemeilen', '12 Seemeilen', '3 Seemeilen', '24 Seemeilen'],
      explanation: '12 × 30 ÷ 60 = 6 Seemeilen.',
    },
    compassToTrue: {
      question:
        'Der MgK (Magnetkompasskurs) ist 090°, die Abl (Ablenkung) +2°, die Mw (Missweisung) +3°. Wie groß ist der rwK (rechtweisender Kurs)?',
      answers: ['095°', '085°', '091°', '089°'],
      explanation: 'mwK (missweisender Kurs) = 090 + 2 = 092°, rwK (rechtweisender Kurs) = 092 + 3 = 095°.',
    },
    deviation: {
      question: 'Was ist die Ablenkung (Deviation)?',
      answers: [
        'Der Kompassfehler durch Eisen und elektrischen Strom an Bord',
        'Der Unterschied zwischen rechtweisend Nord und missweisend Nord',
        'Das Versetzen des Fahrzeugs durch den Wind',
        'Ein Fehler der Seekarte',
      ],
      explanation:
        'Der Unterschied zwischen rechtweisend Nord und missweisend Nord ist die Missweisung (Variation, Deklination).',
    },
    bura: {
      question: 'Welcher Wind weht in Böen vom Land her aus Nordost?',
      answers: ['Bura', 'Jugo', 'Maestral', 'Lebić'],
      explanation: 'Die Bura (Bora) weht aus Nordost in Fallböen, bei klarem und kaltem Wetter.',
    },
    maestral: {
      question: 'Welcher Wind ist ein Zeichen für schönes Sommerwetter?',
      answers: ['Maestral', 'Jugo', 'Lebić', 'Levant'],
      explanation: 'Der Maestral ist ein sommerlicher Tageswind aus Nordwest bei stabilem Wetter.',
    },
    jugo: {
      question: 'Was kündigt den Jugo meistens an?',
      answers: [
        'Fallender Luftdruck und Schwüle',
        'Steigender Luftdruck und Kälte',
        'Eine Wolkenkappe auf dem Velebit',
        'Sehr gute Sicht',
      ],
      explanation:
        'Der Jugo kommt mit fallendem Luftdruck, Schwüle und diesigem Horizont. Eine Kappe auf dem Velebit kündigt die Bura an.',
    },
    sinking: {
      question: 'Welchen Ruf benutzt du, wenn dein Boot sinkt?',
      answers: ['MAYDAY', 'PAN-PAN', 'SÉCURITÉ', 'Over'],
      explanation: 'MAYDAY ist der Notruf bei unmittelbarer Gefahr für Menschenleben oder das Boot.',
    },
    channel16: {
      // REVIEW(de): "UKW (Ultrakurzwelle)" for VHF, "DSC (Digital Selective Calling, digitaler Selektivruf)".
      question: 'Auf welchem UKW-Kanal (Ultrakurzwelle) sendest du einen Notruf per Sprechfunk?',
      answers: ['16', '70', '9', '72'],
      explanation:
        'Kanal 16. Kanal 70 dient dem DSC (Digital Selective Calling, digitaler Selektivruf) und ist nicht für Sprechfunk.',
    },
    searchAndRescue: {
      question: 'Welche Telefonnummer hat die nationale Leitstelle für Suche und Rettung auf See?',
      answers: ['195', '192', '194', '1987'],
      explanation: '195 ist die Nummer der Leitstelle in Rijeka. Allgemein gilt auch 112.',
    },
    overboard: {
      question: 'Eine Person ist an Steuerbord über Bord gefallen. Was tust du zuerst?',
      answers: [
        'Rufen, Rettungsring werfen, Heck von ihr wegdrehen',
        'Volle Fahrt voraus geben',
        'Sofort hinterherspringen',
        'Die Lichter ausschalten',
      ],
      explanation:
        'Alarm, Rettungsring, eine Person, die sie nicht aus den Augen lässt, Heck und Propeller von der Person weg.',
    },
    anchorChain: {
      question: 'Wie viel Kette steckst du beim Ankern?',
      answers: [
        '3 bis 5 mal die Wassertiefe',
        'So viel wie die Wassertiefe',
        '2 mal die Wassertiefe',
        'Immer 10 Meter',
      ],
      explanation: 'Kette 3 bis 5 mal die Wassertiefe, Leine 5 bis 7 mal, bei starkem Wind noch mehr.',
    },
    coolingWater: {
      question: 'Aus einem seewassergekühlten Motor kommt kein Kühlwasser-Kontrollstrahl. Was tust du?',
      answers: [
        'Sofort den Motor abstellen und den Einlass prüfen',
        'Mehr Gas geben',
        'Weiter bis zum Hafen fahren',
        'Öl nachfüllen',
      ],
      explanation:
        'Ohne Kühlung überhitzt der Motor. Prüfe den Einlass (Plastiktüte, Algen) und den Impeller der Kühlwasserpumpe.',
    },
    petrolVapour: {
      question: 'Warum wird ein Motorraum mit Benzinmotor vor dem Starten gelüftet?',
      answers: [
        'Benzindämpfe sind schwerer als Luft und können explodieren',
        'Damit der Motor abkühlt',
        'Wegen der Feuchtigkeit',
        'Das ist nicht nötig',
      ],
      explanation: 'Die Dämpfe sammeln sich unten im Boot, ein einziger Funke kann eine Explosion auslösen.',
    },
    lightRange: {
      question: 'In der Seekarte steht „Fl(2) 10s 25m 10M“. Was bedeutet 10M?',
      answers: [
        'Tragweite des Feuers 10 Seemeilen',
        'Feuerhöhe 10 Meter',
        'Wiederkehr 10 Sekunden',
        'Wassertiefe 10 Meter',
      ],
      explanation: 'M ist die Tragweite in Seemeilen. Die Feuerhöhe ist 25m, die Wiederkehr 10s.',
    },
    soundingTenths: {
      question: 'Eine Tiefenangabe in der Seekarte als 18 mit einer kleinen 3 unten rechts bedeutet:',
      answers: ['18,3 Meter', '18 Meter, Felsgrund', '183 Meter', '18 Meter oder 3 Faden'],
      explanation: 'Die kleine Zahl sind Zehntelmeter.',
    },
    chartDatum: {
      question: 'Auf welchen Wasserstand beziehen sich die Tiefen in kroatischen Seekarten?',
      // REVIEW(de): "mittleres niedrigeres Springniedrigwasser" for srednja razina nižih niskih voda živih morskih mijena (mean lower low water springs).
      answers: [
        'Mittleres niedrigeres Springniedrigwasser',
        'Mittlerer Meeresspiegel',
        'Höchstes Hochwasser',
        'Wasserstand zum Zeitpunkt der Messung',
      ],
      explanation:
        'Ein sehr niedriger Wasserstand, die tatsächliche Tiefe ist also meist gleich oder größer als die angegebene.',
    },
    obscuredSector: {
      question: 'Was bedeutet „Obscd“ in der Seekarte an einem Bogen um einen Leuchtturm?',
      answers: [
        'Einen verdeckten Sektor, in dem das Feuer nicht zu sehen ist',
        'Ein verstärktes Feuer',
        'Einen Anleger',
        'Ein gesunkenes Wrack',
      ],
      explanation: 'Obscd (englisch obscured, verdeckt) steht für den verdeckten Sektor.',
    },
    variationYear: {
      question: "In der Seekarte steht Missweisung 1°10'E 1991 (3'E). Wie groß ist sie im Jahr {year}?",
      answers: ['{result} Ost', '{oneYear} Ost', '{base} Ost', '{double} Ost'],
      explanation: "{years} {yearsWord} × 3' = {change}' = {changeDm}, zu 1°10' addiert ergibt {result}.",
    },
    trueToCompass: {
      question:
        'Der rwK (rechtweisender Kurs) ist 120°, die Missweisung 3° Ost, die Ablenkung 2° Ost. Der MgK (Magnetkompasskurs) ist:',
      answers: ['115°', '125°', '121°', '119°'],
      explanation: 'MgK (Magnetkompasskurs) = 120 − 3 − 2 = 115°.',
    },
    satelliteShift: {
      question:
        'In der Seekarte steht, dass Positionen vom Satellitennavigationsgerät um 0,29 Minuten nach Osten verschoben werden müssen. Was tust du vor dem Eintragen?',
      answers: [
        'Die Länge vom Gerät um 0,29 Minuten vergrößern',
        'Die Länge um 0,29 Minuten verkleinern',
        'Nichts, die Position vom Gerät stimmt immer mit der Karte überein',
        'Die Breite um 0,29 Minuten vergrößern',
      ],
      explanation:
        'Der Hinweis auf der Karte sagt, um wie viel und in welche Richtung eine Satellitenposition verschoben werden muss, weil die Karte in einem anderen geodätischen Bezugssystem erstellt wurde.',
    },
    bearingLine: {
      question:
        'Du bestimmst deinen Standort mit einer Peilung auf einen Leuchtturm. Wie zeichnest du die Linie?',
      answers: [
        'Durch den Leuchtturm, in Richtung der rechtweisenden Peilung, seewärts (Peilung ± 180°)',
        'Vom Boot aus in beliebiger Richtung',
        'Senkrecht zur Küste',
        'Mit der Kompasspeilung ohne Umrechnung',
      ],
      explanation:
        'Die Kompasspeilung wird zuerst in eine rechtweisende umgerechnet, und die Linie geht durch das Objekt.',
    },
    airCushion: {
      question:
        'Nachts siehst du ein weißes Topplicht, Seitenlichter und darüber ein gelbes Licht, das blitzt. Was ist das?',
      answers: [
        'Ein Luftkissenfahrzeug, das über dem Wasser fährt',
        'Ein schleppendes Fahrzeug',
        'Ein Fahrzeug vor Anker',
        'Ein Sonderzeichen',
      ],
      // REVIEW(de): "gelbes Funkellicht" (KVR wording) for žuto bljeskajuće svjetlo.
      explanation:
        'Ein gelbes Funkellicht als Rundumlicht führt ein Luftkissenfahrzeug, wenn es kein Wasser verdrängt. Das gelbe Schlepplicht blitzt nicht und ist nur von achtern zu sehen.',
    },
    bottomSand: {
      question: 'Der Buchstabe S im Wasser auf der Seekarte bedeutet:',
      answers: ['Sandgrund', 'Sperrgebiet', 'Steg', 'Seezeichen'],
      explanation:
        'Die Buchstaben beschreiben den Grund: S Sand (sand), M Schlick (mud), R Fels (rock), G Kies (gravel).',
    },
    towing: {
      question:
        'Nachts siehst du zwei weiße Topplichter senkrecht übereinander und von achtern ein gelbes Licht über einem weißen. Was ist das?',
      answers: [
        'Ein schleppendes Fahrzeug',
        'Ein Fahrzeug vor Anker',
        'Ein Lotsenfahrzeug',
        'Ein Segelfahrzeug unter Motor',
      ],
      explanation:
        'Das gelbe Schlepplicht steht über dem Hecklicht. Zwei Topplichter senkrecht übereinander bedeuten einen Schleppverband bis 200 Meter Länge.',
    },
    towedLights: {
      question: 'Welche Lichter führt ein geschlepptes Fahrzeug?',
      answers: [
        'Seitenlichter und Hecklicht',
        'Topplicht, Seitenlichter und Hecklicht',
        'Nur ein weißes Rundumlicht',
        'Rot über Weiß',
      ],
      explanation: 'Ein geschlepptes Fahrzeug hat kein Topplicht, nur Seitenlichter und Hecklicht.',
    },
    towShape: {
      question:
        'Welchen Signalkörper zeigen das schleppende und das geschleppte Fahrzeug, wenn der Schleppverband länger als 200 Meter ist?',
      answers: ['Einen Rhombus', 'Einen Ball', 'Einen Zylinder', 'Einen Kegel mit der Spitze nach unten'],
      explanation: 'Einen Rhombus auf beiden Fahrzeugen.',
    },
    sailingLights: {
      question: 'Ein Segelfahrzeug unter Segeln führt nachts:',
      answers: [
        'Seitenlichter und Hecklicht, kein Topplicht',
        'Topplicht, Seitenlichter und Hecklicht',
        'Nur ein Topplicht',
        'Zwei rote Lichter senkrecht übereinander',
      ],
      explanation:
        'Ein Topplicht führt es erst, wenn es unter Motor fährt. Bis 20 Meter darf es stattdessen eine Dreifarbenlaterne im Masttopp führen.',
    },
    sameTack: {
      question: 'Zwei Segelfahrzeuge haben den Wind von derselben Seite. Welches weicht aus?',
      answers: ['Das luvwärtige (näher am Wind)', 'Das leewärtige', 'Das größere', 'Das an Steuerbord'],
      explanation:
        'Bei Wind von derselben Seite weicht das luvwärtige dem leewärtigen aus. Bei Wind von verschiedenen Seiten weicht das mit dem Wind von Backbord aus.',
    },
    categoryB: {
      // REVIEW(de): "Bruttoraumzahl" would be the modern term, hr says bruto tona, kept as "Bruttotonnen".
      question:
        'Bis zu wie vielen Bruttotonnen darfst du mit dem Befähigungszeugnis der Kategorie B ein Boot führen?',
      answers: ['30', '15', '50', '100'],
      explanation: 'Kategorie B: Boote und Jachten für den privaten Gebrauch bis 30 Bruttotonnen.',
    },
    killCord: {
      question: 'Ab welcher Geschwindigkeit muss der Bootsführer die Notstoppleine tragen?',
      answers: ['Mehr als 20 Knoten', 'Mehr als 8 Knoten', 'Mehr als 5 Knoten', 'Immer'],
      explanation:
        'Bei mehr als 20 Knoten trägt der Bootsführer die Notstoppleine (Motorabschalter), und Personen im offenen Teil des Boots tragen Rettungswesten.',
    },
  },
};
