import type { Messages } from '../messages';

export const boatAndRules: Messages['boatAndRules'] = {
  boat: {
    intro: 'Grundbegriffe, die die Prüfungskommission ohne Nachdenken von dir erwartet.',
    top: {
      ariaLabel: 'Boot von oben mit Bug, Heck, Backbord und Steuerbord',
      bow: 'Bug',
      stern: 'Heck',
      port: 'Backbord',
      starboard: 'Steuerbord',
      cockpit: 'Cockpit',
      // REVIEW(de): "Mittschiffslinie" for uzdužnica (centreline).
      centreline: 'Mittschiffslinie',
      direction: 'Fahrtrichtung',
      caption:
        'Von oben gesehen, mit Blick zum Bug: links ist Backbord (rotes Seitenlicht), rechts ist Steuerbord (grünes Licht).',
    },
    side: {
      ariaLabel: 'Boot von der Seite: Rumpf, Tiefgang, Freibord, Kiel, Ruder, Propeller',
      deck: 'Deck',
      cabin: 'Kajüte',
      hull: 'Rumpf',
      keel: 'Kiel',
      rudder: 'Ruder (Ruderblatt)',
      propeller: 'Propeller',
      freeboard: 'Freibord',
      draught: 'Tiefgang',
      waterline: 'Wasserlinie',
      caption:
        'Der Tiefgang ist der Abstand von der Wasserlinie bis zum tiefsten Punkt des Rumpfs. Das Freibord ist die Höhe von der Wasserlinie bis zum Deck.',
    },
    cards: [
      {
        title: 'Vorn und achtern',
        text: 'Alles in Richtung Bug ist „vorn“, in Richtung Heck „achtern“. Die Bordwand ist der seitliche Teil des Rumpfs dazwischen.',
      },
      {
        title: 'Luv und Lee',
        text: 'Luv ist die Seite, von der der Wind kommt. Lee ist die gegenüberliegende, geschützte Seite.',
      },
      {
        title: 'Klampe und Festmacher',
        text: 'Die Klampe ist ein Beschlag an Deck zum Belegen von Leinen. Die Leine, mit der das Boot festgemacht wird, heißt Festmacherleine.',
      },
      {
        title: 'Antriebsarten',
        text: 'Der Außenborder hängt am Heck und wird als Ganzes gedreht. Der Innenborder treibt den Propeller über eine Welle an, die Richtung gibt das Ruder.',
      },
    ],
  },
  regulations: {
    intro:
      'Die häufigsten Fragen und die häufigsten Verstöße im Sommer: wie nah ans Ufer du darfst und mit welcher Geschwindigkeit.',
    zones: {
      ariaLabel:
        'Zonen entlang des Ufers: bis 50 Meter Verbot für Motorboote, bis 150 Meter höchstens 5 Knoten, von 150 bis 300 Meter höchstens 8 Knoten, ab 300 Meter Gleitfahrt erlaubt',
      shore: 'Ufer',
      zone50: ['0 bis 50', 'Meter'],
      zone150: '50 bis 150 Meter',
      zone300: '150 bis 300 Meter',
      beyond: 'ab 300 Meter',
      noPowerBoats: ['Motorboote', 'verboten', '(außer', 'beim', 'Anlegen)'],
      knotsMax: 'Knoten höchstens',
      planing: 'Gleitfahrt',
      planingNote: 'erlaubt, wenn nicht verboten',
      diver: 'Taucher: mindestens 50 Meter Abstand',
      beaches:
        'Halte von der Absperrung eines angelegten Badestrands mindestens 50 Meter Abstand, von einem Naturstrand 150 Meter.',
      vessels:
        'Jachten dürfen nicht näher als 150 Meter ans Ufer, Schiffe nicht näher als 300 Meter. Ruderboote dürfen auch näher als 50 Meter heran.',
      caption:
        'Die Zahlen gelten, sofern eine örtliche Vorschrift des Hafenkapitanats nichts anderes festlegt.',
    },
    key: {
      title: 'Merk dir die Zahlen',
      items: [
        'Bis 150 Meter vom Ufer höchstens 5 Knoten, von 150 bis 300 Meter höchstens 8 Knoten.',
        'Gleitfahrt ist erst ab 300 Meter vom Ufer erlaubt.',
        'Motorboote und Segelboote dürfen nicht näher als 50 Meter ans Ufer, außer beim An- und Ablegen.',
        'Ein Taucher wird durch eine rot-weiße Boje oder Flagge gekennzeichnet, jedes Fahrzeug hält mindestens 50 Meter Abstand.',
        'Schwimmer dürfen sich an einem Naturstrand bis 100 Meter vom Ufer entfernen.',
        // REVIEW(de): "Notstoppleine (Kill Cord)" for sigurnosna narukvica (prekidač motora).
        'Bei mehr als 20 Knoten trägt der Bootsführer die Notstoppleine (Kill Cord, Motorabschaltung), und Personen im offenen Teil des Boots tragen Rettungswesten.',
      ],
    },
    dutiesTitle: 'Weitere Pflichten des Bootsführers',
    duties: [
      {
        title: 'Alkohol',
        text: 'Der Bootsführer darf das Boot nicht unter dem Einfluss von Alkohol, Drogen oder Medikamenten führen, die seine Fähigkeiten einschränken. Die Strafen sind hoch, und das Hafenkapitanat kann den Schein entziehen.',
      },
      {
        title: 'Hilfe auf See',
        text: 'Jeder Bootsführer muss einer Person in Seenot Hilfe leisten, wenn er damit sein Boot und die Menschen an Bord nicht ernsthaft gefährdet.',
      },
      {
        title: 'Seeunfall',
        // REVIEW(de): "Außenstelle" for ispostava (branch office of the harbour master).
        text: 'Kollision, Grundberührung, Brand oder Verletzung musst du unverzüglich dem nächsten Hafenkapitanat oder seiner Außenstelle melden.',
      },
      {
        title: 'Anzahl der Personen',
        text: 'An Bord dürfen nicht mehr Personen und nicht mehr Ladung sein, als in der Fahrterlaubnis zugelassen ist.',
      },
    ],
  },
  equipment: {
    intro:
      'Was vor dem Auslaufen an Bord sein muss. Die genaue Ausrüstungsliste hängt von der Länge des Boots und vom Fahrtgebiet ab, das in der Fahrterlaubnis eingetragen ist.',
    documentsTitle: 'Dokumente an Bord',
    documents: [
      {
        // REVIEW(de): "Fahrterlaubnis" for dozvola za plovidbu, glossary marks it uncertain.
        title: 'Fahrterlaubnis (Bootsdokument)',
        text: 'Das Dokument des Boots: Kennzeichen, Eigentümer, zugelassene Personenzahl, Fahrtgebiet und Motor.',
      },
      {
        title: 'Bootsführerschein',
        text: 'Dein „Führerschein“. Er muss zur Kategorie und zum Verwendungszweck des Boots passen.',
      },
      {
        title: 'Versicherungspolice',
        text: 'Pflicht-Haftpflichtversicherung für Boote mit einem Motor über der vorgeschriebenen Leistung.',
      },
      {
        title: 'Bootskennzeichen',
        // REVIEW(de): "Register" for očevidnik (the official boat register).
        text: 'Buchstabenteil (Heimathafen) und Nummer aus dem Register, auf beiden Seiten des Bugs angebracht.',
      },
    ],
    safetyTitle: 'Sicherheitsausrüstung',
    kit: {
      ariaLabel:
        'Grundausrüstung: Rettungsweste, Rettungsring, Feuerlöscher, Anker, Riemen, Seenotfackeln, Lampe, Erste-Hilfe-Kasten, Eimer',
      lifejacket: ['Rettungsweste für', 'jede Person'],
      lifebuoy: ['Rettungs-', 'ring'],
      extinguisher: ['Feuer-', 'löscher'],
      anchor: ['Anker mit', 'Leine'],
      oars: ['Riemen oder', 'Hilfsantrieb'],
      flares: ['Fackeln und', 'Rauchsignal'],
      firstAid: ['Erste-Hilfe-', 'Kasten'],
      torch: ['Lampe, Pfeife,', 'Eimer'],
      caption:
        'Ein Boot, das schneller als 20 Knoten fährt, braucht außerdem einen Radarreflektor, damit größere Schiffe es auf dem Radar sehen.',
    },
    key: {
      title: 'Vor jedem Auslaufen',
      text: 'Prüfe den Wetterbericht, den Kraftstoff (Drittelregel: ein Drittel für die Hinfahrt, ein Drittel für die Rückfahrt, ein Drittel Reserve), ob Motor und Kühlung funktionieren, die Ausrüstung, und sag jemandem an Land, wohin du fährst und wann du zurückkommst.',
    },
  },
};
