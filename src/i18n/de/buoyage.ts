import type { Messages } from '../messages';

export const buoyage: Messages['buoyage'] = {
  intro:
    'Europa und die Adria verwenden das System IALA A (Internationale Vereinigung der Seezeichenverwaltungen, Region A). Tonnen und Stangen zeigen, wo sicheres Wasser ist und wo Gefahr.',
  harbour: {
    ariaLabel: 'Einlaufen in den Hafen: rote Zeichen an Backbord, grüne an Steuerbord',
    harbour: 'Hafen',
    port: 'Backbord: rot, Zylinder',
    starboard: 'Steuerbord: grün, Kegel',
    caption:
      'Die Richtung der Zeichen gilt beim Einlaufen von See in den Hafen. Beim Auslaufen hast du die roten an Steuerbord.',
  },
  cardinal: {
    title: 'Kardinalzeichen: Die Kegel zeigen, wo Schwarz ist',
    items: [
      'Nord: beide Kegel zeigen nach oben, Schwarz über Gelb. Das sichere Wasser liegt nördlich des Zeichens.',
      'Süd: beide Kegel zeigen nach unten, Gelb über Schwarz. Passiere südlich.',
      'Ost: Kegel Grundfläche an Grundfläche (Rhombus), Schwarz-Gelb-Schwarz. Passiere östlich.',
      'West: Kegel Spitze an Spitze (Sanduhr), Gelb-Schwarz-Gelb. Passiere westlich.',
      // REVIEW(de): "Funkelfeuer" for Q and "schnelles Funkelfeuer" for VQ, glossary marks the rhythm names uncertain.
      'Das Feuer ist immer weiß, Q (Funkelfeuer) oder VQ (schnelles Funkelfeuer). Die Zahl der Blitze entspricht dem Zifferblatt einer Uhr: Ost Q(3), Süd Q(6) und ein LFl (langer Blitz), West Q(9), Nord ununterbrochen.',
    ],
  },
  cardsTitle: 'Alle Zeichen auf Lernkarten',
  // REVIEW(de): German rhythm names Blitz, Funkel, schnelles Funkeln, Blink, Gleichtakt, unterbrochen, Wechselfeuer, glossary marks them uncertain.
  legend:
    'Feuerkennungen auf den Lernkarten in internationaler Schreibweise, wie in Seekarten: Weiß wird nicht angegeben, R (rot), G (grün), Y (gelb), Bu (blau), Fl (Blitz), Q (Funkel), VQ (schnelles Funkeln), LFl (langer Blitz, Blink), Iso (Gleichtakt), Oc (unterbrochen), Mo (Morsezeichen), Al (Wechselfeuer, die Farben wechseln sich ab). Die Zahl in Klammern ist die Zahl der Blitze in einer Gruppe, s sind die Sekunden für die Dauer der ganzen Periode.',
  lightRule: 'Feuer',
  lightExample: 'Beispiel',
  marks: {
    lateralPort: {
      name: 'Backbord-Lateralzeichen',
      description:
        'Rot, Toppzeichen Zylinder. Beim Einlaufen in den Hafen lässt du es an Backbord. Feuer rot.',
    },
    lateralStarboard: {
      name: 'Steuerbord-Lateralzeichen',
      description:
        'Grün, Toppzeichen Kegel mit der Spitze nach oben. Beim Einlaufen in den Hafen lässt du es an Steuerbord. Feuer grün.',
    },
    cardinalNorth: {
      name: 'Nord-Kardinalzeichen',
      description:
        'Schwarz über Gelb, Kegel nach oben. Passiere nördlich. Feuer weiß, ununterbrochenes Funkeln.',
    },
    cardinalEast: {
      name: 'Ost-Kardinalzeichen',
      description:
        'Schwarz-Gelb-Schwarz, Kegel Grundfläche an Grundfläche. Passiere östlich. Feuer: 3 Blitze.',
    },
    cardinalSouth: {
      name: 'Süd-Kardinalzeichen',
      description: 'Gelb über Schwarz, Kegel nach unten. Passiere südlich. Feuer: 6 Blitze und ein langer.',
    },
    cardinalWest: {
      name: 'West-Kardinalzeichen',
      description: 'Gelb-Schwarz-Gelb, Kegel Spitze an Spitze. Passiere westlich. Feuer: 9 Blitze.',
    },
    isolatedDanger: {
      name: 'Einzelgefahrenzeichen',
      description:
        'Schwarz mit rotem Band, zwei schwarze Bälle. Steht direkt auf der Gefahr, rundherum ist befahrbares Wasser. Feuer weiß, Gruppe aus 2 Blitzen.',
    },
    safeWater: {
      // REVIEW(de): "Ansteuerungszeichen" for oznaka sigurne vode (safe water mark), glossary marks it uncertain.
      name: 'Ansteuerungszeichen',
      description:
        'Rot-weiße senkrechte Streifen, roter Ball. Rund um das Zeichen ist befahrbares Wasser, oft markiert es die Mitte eines Fahrwassers oder eine Ansteuerung. Feuer weiß, Gleichtakt, unterbrochen, langer Blitz oder Morse A.',
    },
    special: {
      name: 'Sonderzeichen',
      description:
        'Gelb, gelbes liegendes Kreuz (X). Kennzeichnet ein besonderes Gebiet: Badezone, Fischzucht, Rohrleitung, militärisches Übungsgebiet. Feuer gelb.',
    },
    emergencyWreck: {
      // REVIEW(de): "Notfall-Wracktonne" for oznaka nove opasnosti, glossary marks it uncertain.
      name: 'Notfall-Wracktonne',
      description:
        'Blau-gelbe senkrechte Streifen, gelbes stehendes Kreuz. Ein neues Wrack oder eine neue Gefahr, die noch nicht in den Karten steht. Feuer abwechselnd blau und gelb.',
    },
  },
};
