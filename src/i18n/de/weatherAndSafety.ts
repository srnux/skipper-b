import type { Messages } from '../messages';

/** Topics 12 and 13 of the prototype, lines 972 to 1067 and 1487 to 1507. */
export const weather: Messages['weather'] = {
  // REVIEW(de): wind names stay Croatian as in src/data/weather.ts ("Bura"), the German "Bora" is only given once here.
  intro:
    'Bura (auf Deutsch Bora), Jugo und Maestral werden in der Prüfung immer gefragt. Klick auf einen Wind in der Windrose, um die Beschreibung und die Anzeichen zu sehen, an denen du ihn erkennst.',
  rose: {
    ariaLabel: 'Windrose der Adria',
    north: 'N',
    button: '{name}, weht aus: {direction}',
    blowsFrom: 'Weht aus: {direction} ({deg})',
    directions: {
      tramontana: 'Nord',
      bura: 'Nordost',
      levant: 'Ost',
      jugo: 'Südost',
      ostro: 'Süd',
      lebic: 'Südwest',
      pulenat: 'West',
      maestral: 'Nordwest',
    },
    descriptions: {
      tramontana: 'Kalter Nordwind, meist von kurzer Dauer, im Winter kann er stark sein. Klares Wetter.',
      // REVIEW(de): "Fallböen (refuli)" for refuli, the Croatian word kept in brackets.
      bura: 'Der gefährlichste Wind der Adria. Er weht vom Land her in Fallböen (refuli), setzt plötzlich ein und kann über 100 Kilometer pro Stunde erreichen, am stärksten unter dem Velebit (Senj) und im Velebitski kanal. Das Wetter ist klar und kalt, die See kurz und steil. Anzeichen: eine Wolken„kappe“ auf den Bergen, kalte Luft, steigender Luftdruck.',
      levant: 'Feuchter Ostwind, bringt oft bewölktes und regnerisches Wetter.',
      jugo: 'Warmer und feuchter Wind von See. Er nimmt allmählich zu, baut lange hohe Wellen auf, bringt Wolken und Regen und ist im Süden der Adria am stärksten. Anzeichen: fallender Luftdruck, Schwüle, diesiger Horizont, Wellen aus Süden, bevor der Wind kommt.',
      ostro: 'Südwind, ähnlich dem Jugo, bringt Wellen und Regen.',
      lebic:
        'Plötzlich und gefährlich, baut hohe Wellen in Häfen und Buchten auf, die nach Südwesten offen sind. Setzt oft ein, wenn der Jugo dreht. Bleib nicht an einem Ankerplatz, der nach Südwesten offen ist.',
      pulenat: 'Westwind, im Sommer oft gegen Abend und von kurzer Dauer, kann ein Unwetter bringen.',
      maestral:
        'Sommerlicher Tageswind von See. Er setzt am Vormittag ein, ist am Nachmittag am stärksten und flaut bis zum Abend ab. Zeichen für stabiles schönes Wetter, angenehm zum Segeln.',
    },
    caption:
      'Der Name eines Windes sagt, woher er weht. Die Bura weht aus Nordost auf das Meer hinaus, der Jugo aus Südost.',
  },
  compare: {
    title: 'Bura und Jugo',
    headers: ['Merkmal', 'Bura', 'Jugo'],
    rows: [
      ['Richtung', 'Nordost, vom Land', 'Südost, von See'],
      [
        'Wie er weht',
        'In Fallböen (refuli), setzt plötzlich ein',
        'Gleichmäßig, nimmt über ein bis zwei Tage zu',
      ],
      ['Wetter', 'Klar, trocken, kalt, gute Sicht', 'Bewölkt, feucht, Regen, diesiger Horizont'],
      // REVIEW(de): "alte Dünung" for mrtvo more (swell that remains after the wind).
      ['See', 'Kurze steile Wellen, Schaum und Gischt', 'Lange hohe Wellen, alte Dünung auch nach dem Ende'],
      ['Luftdruck', 'Steigt', 'Fällt'],
      [
        'Vorzeichen',
        'Wolken„kappe“ auf dem Velebit und dem Biokovo, kalte Luft',
        'Schwüle, Kopfschmerzen, längere Wellen aus Süden, fallender Luftdruck',
      ],
      [
        'Schutz',
        'An der Küste unter dem Wind gibt es keinen Schutz, such einen kleinen Hafen, der nach Südwesten offen ist',
        'Häfen und Buchten, die nach Norden offen sind',
      ],
    ],
  },
  beaufort: {
    title: 'Beaufortskala',
    headers: ['Stärke', 'Bezeichnung', 'Geschwindigkeit (Knoten)', 'Seegang'],
    rows: {
      f0: { name: 'Windstille', sea: 'Spiegelglatte See' },
      f1to2: { name: 'Leiser Zug, leichte Brise', sea: 'Kräuselwellen, kleine Wellen' },
      f3: { name: 'Schwache Brise', sea: 'Die kleinen Wellen beginnen zu brechen' },
      f4: { name: 'Mäßige Brise', sea: 'Häufig weiße Schaumkronen' },
      f5: { name: 'Frische Brise', sea: 'Mäßige Wellen, viele Schaumkronen, etwas Gischt' },
      f6: { name: 'Starker Wind', sea: 'Große Wellen, Schaum. Gefährlich für ein kleines Boot.' },
      f7: { name: 'Steifer Wind', sea: 'Die See türmt sich, Schaum in Streifen' },
      f8to9: { name: 'Stürmischer Wind, Sturm', sea: 'Hohe Wellen, dichter Schaum, verminderte Sicht' },
      f10to12: {
        name: 'Schwerer Sturm bis Orkan',
        sea: 'Außergewöhnlich hohe Wellen, die See ist völlig weiß',
      },
    },
    pair: '{a} und {b}',
    range: '{a} bis {b}',
    lessThan: 'weniger als {n}',
    orMore: '{n} und mehr',
  },
  cards: [
    {
      title: 'Wo du den Wetterbericht findest',
      // REVIEW(de): "DHMZ (Kroatischer Hydrometeorologischer Dienst)" for Državni hidrometeorološki zavod, "UKW (Ultrakurzwelle)" for VHF.
      text: 'Der DHMZ (Kroatischer Hydrometeorologischer Dienst) veröffentlicht auf meteo.hr die Vorhersage für die Adria. Die Küstenfunkstellen Rijeka, Split und Dubrovnik senden sie über UKW-Funk (Ultrakurzwelle).',
    },
    {
      title: 'Gewitterwolke',
      text: 'Der Cumulonimbus wächst in die Höhe wie ein Amboss. Unter ihm gibt es plötzliche Böen aus allen Richtungen, Schauer und Blitze. Such so schnell wie möglich Schutz.',
    },
    {
      title: 'Barometer',
      text: 'Schnell fallender Luftdruck bedeutet Wetterverschlechterung und mehr Wind, meistens Jugo. Steigender Luftdruck mit kalter Luft kann Bura ankündigen.',
    },
  ],
};

export const safety: Messages['safety'] = {
  intro: 'Was zu tun ist, wenn etwas schiefgeht: Notruf, Mensch über Bord, Feuer und Wassereinbruch.',
  calls: {
    mayday: {
      title: 'MAYDAY',
      text: 'Notruf. Unmittelbare und ernste Gefahr für Menschenleben oder das Boot: Sinken, Feuer, Mensch über Bord.',
    },
    panPan: {
      title: 'PAN-PAN',
      text: 'Dringlichkeit. Ein ernstes Problem ohne unmittelbare Lebensgefahr: Motorausfall nahe der Küste, leichte Verletzung.',
    },
    securite: {
      title: 'SÉCURITÉ',
      text: 'Sicherheit. Warnung an andere: treibender Gegenstand, ausgefallenes Leuchtfeuer, Sturmwarnung.',
    },
  },
  numbers: {
    title: 'Nummern und Kanäle',
    items: [
      // REVIEW(de): "DSC (Digital Selective Calling, digitaler Selektivruf)" for DSC (digitalni selektivni poziv).
      'Kanal 16 auf UKW-Funk (Ultrakurzwelle): Notruf und allgemeiner Anruf. Kanal 70 dient dem DSC (Digital Selective Calling, digitaler Selektivruf) und wird nicht für Sprechfunk benutzt.',
      // REVIEW(de): "nationale Leitstelle für Suche und Rettung auf See" for Nacionalna središnjica za usklađivanje traganja i spašavanja na moru.
      'Telefon 195: die nationale Leitstelle für die Koordinierung von Suche und Rettung auf See in Rijeka.',
      'Telefon 112: die einheitliche Notrufnummer.',
    ],
  },
  mayday: {
    title: 'Wie du einen MAYDAY-Ruf sprichst',
    steps: [
      '„MAYDAY, MAYDAY, MAYDAY“',
      '„Hier ist Motorboot Galeb, Galeb, Galeb“ (Name oder Kennzeichen des Boots dreimal)',
      '„MAYDAY, Motorboot Galeb“',
      'Position: „zwei Seemeilen südwestlich vom Leuchtturm Pokonji dol“ oder Koordinaten',
      'Art der Gefahr: „Wassereinbruch, wir sinken“',
      'Benötigte Hilfe: „wir brauchen sofortige Hilfe“',
      'Anzahl der Personen an Bord: „vier Personen“',
      'Sonstiges: „wir verlassen das Boot, wir haben Rettungswesten“',
      // REVIEW(de): „Over“ for „Prijem“, German radio procedure also knows „Kommen“.
      '„Over“ und die Sprechtaste loslassen',
    ],
  },
  overboard: {
    title: 'Mensch über Bord',
    ariaLabel:
      'Manöver zur Person im Wasser: Drehung zu der Seite, auf der sie über Bord ging, Rückkehr und Anfahrt gegen den Wind mit der Person am Bug',
    wind: 'Wind',
    person: 'Person und Rettungsring',
    turn: 'Drehung',
    approach: ['langsam gegen den Wind anfahren,', 'Person am Bug, Motor im Leerlauf'],
    steps: [
      'Ruf „Mensch über Bord“ und wirf sofort den Rettungsring oder irgendetwas, das schwimmt.',
      'Bestimme eine Person, die nur hinschaut und mit der Hand zeigt, wo die Person im Wasser ist. Sie darf sie nicht aus den Augen verlieren.',
      'Dreh Heck und Propeller von der Person im Wasser weg, mit einer Drehung zu der Seite, auf der sie über Bord ging.',
      'Drück am Satellitennavigationsgerät die Taste zum Speichern der Position, falls du eins hast. Sende bei Bedarf MAYDAY.',
      'Fahr langsam gegen den Wind oder die Wellen an, sodass die Person längsseits am Bug ist und nicht am Heck.',
      'Kurz vor der Person den Motor in den Leerlauf, damit der Propeller sie nicht verletzt, und dann an Bord holen.',
    ],
  },
  cards: [
    {
      title: 'Feuer',
      text: 'Kraftstoffzufuhr schließen und Motor abstellen. Dreh das Boot so, dass der Wind Flammen und Rauch von den Menschen wegträgt. Richte den Feuerlöscher auf den Fuß der Flammen. Brennenden Kraftstoff nie mit Wasser löschen.',
    },
    {
      title: 'Wassereinbruch',
      text: 'Finde das Leck und dichte es ab (Leckpfropfen, Lappen, Kissen). Pumpe einschalten, Wasser mit dem Eimer ausschöpfen, alle in die Rettungswesten. Wenn es nicht reicht, Notruf.',
    },
    {
      title: 'Grundberührung',
      text: 'Sofort den Motor abstellen oder in den Leerlauf. Prüfe auf Wassereinbruch und Verletzungen. Nicht mit mehr Gas vorwärts fahren. Versuch, mit Rückwärtsfahrt, durch Umlagern von Gewicht oder mit Hilfe eines anderen Fahrzeugs freizukommen.',
    },
    {
      title: 'Unterkühlung',
      text: 'Person aus dem Wasser geholt: nasse Kleidung ausziehen, in Decken wickeln, ein warmes süßes Getränk geben, wenn sie bei Bewusstsein ist. Nicht die Haut reiben und keinen Alkohol geben.',
    },
  ],
  signals: {
    title: 'Notsignale',
    intro: 'Jedes dieser Signale bedeutet, dass jemand in Gefahr ist und Hilfe braucht:',
    items: [
      'rote Handfackel oder Fallschirmrakete',
      'orangefarbener Rauch',
      'langsames Heben und Senken der seitlich ausgestreckten Arme',
      'ununterbrochenes Ertönen des Nebelsignals',
      'SOS (Morse-Notsignal) mit Licht oder Schall',
      'das Wort MAYDAY über Funk',
      'die Flaggen N und C übereinander',
      'eine quadratische Flagge mit einem Ball darüber oder darunter',
    ],
  },
};
