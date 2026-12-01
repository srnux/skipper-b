import type { Messages } from '../messages';

export const buoyage: Messages['buoyage'] = {
  intro:
    'Europe and the Adriatic use the IALA A system (International Association of Marine Aids to Navigation and Lighthouse Authorities, region A). Buoys and beacons show where the safe water is and where the danger is.',
  harbour: {
    ariaLabel: 'Entering a harbour: red marks to port, green marks to starboard',
    harbour: 'harbour',
    port: 'port side: red, can',
    starboard: 'starboard side: green, cone',
    caption:
      'The direction of buoyage is set by coming in from the sea towards the harbour. When you leave the harbour, the red marks are on your starboard side.',
  },
  cardinal: {
    title: 'Cardinal marks: the cones point to the black',
    items: [
      'North: both cones point up, black above yellow. The safe water is to the north of the mark.',
      'South: both cones point down, yellow above black. Pass to the south.',
      'East: cones base to base (a diamond), black, yellow, black. Pass to the east.',
      'West: cones point to point (an hourglass), yellow, black, yellow. Pass to the west.',
      'The light is always white, quick (Q) or very quick (VQ) flashing. The number of flashes matches a clock face: east Q(3), south Q(6) and one LFl (long flash), west Q(9), north continuous.',
    ],
  },
  cardsTitle: 'All marks on cards',
  legend:
    'Light abbreviations on the cards: W (white), R (red), G (green), Y (yellow), Bu (blue), Fl (flashing), Q (quick flashing), VQ (very quick flashing), LFl (long flash), Iso (isophase), Oc (occulting), Mo (Morse code), Al (alternating, the colours take turns). A light with no colour letter is white. The number in brackets is the number of flashes in a group, s is the length of the whole cycle in seconds.',
  lightRule: 'Light',
  lightExample: 'Example light',
  marks: {
    lateralPort: {
      name: 'Port lateral mark',
      description: 'Red, can topmark. Entering a harbour you leave it to port. Red light.',
    },
    lateralStarboard: {
      name: 'Starboard lateral mark',
      description: 'Green, cone topmark point up. Entering a harbour you leave it to starboard. Green light.',
    },
    cardinalNorth: {
      name: 'North cardinal mark',
      description: 'Black above yellow, cones up. Pass to the north. White light, continuous quick flashing.',
    },
    cardinalEast: {
      name: 'East cardinal mark',
      description: 'Black, yellow, black, cones base to base. Pass to the east. Light: 3 flashes.',
    },
    cardinalSouth: {
      name: 'South cardinal mark',
      description: 'Yellow above black, cones down. Pass to the south. Light: 6 flashes and one long flash.',
    },
    cardinalWest: {
      name: 'West cardinal mark',
      description: 'Yellow, black, yellow, cones point to point. Pass to the west. Light: 9 flashes.',
    },
    isolatedDanger: {
      name: 'Isolated danger mark',
      description:
        'Black with a red band, two black balls. Placed on the danger itself, with navigable water all around it. White light, a group of 2 flashes.',
    },
    safeWater: {
      // REVIEW(en): "safe water mark" for oznaka sigurne vode, glossary marks it uncertain (the German term is the open question, English is standard IALA).
      name: 'Safe water mark',
      description:
        'Red and white vertical stripes, a red ball. There is navigable water all around the mark, often the middle of a channel or a landfall approach. White light, isophase, occulting, long flash or Morse A.',
    },
    special: {
      name: 'Special mark',
      description:
        'Yellow, a yellow X cross. Marks a special area: a bathing area, a fish farm, a pipeline, a military exercise area. Yellow light.',
    },
    emergencyWreck: {
      // REVIEW(en): "Emergency wreck marking buoy" for oznaka nove opasnosti (literally new danger mark), glossary marks it uncertain.
      name: 'Emergency wreck marking buoy',
      description:
        'Blue and yellow vertical stripes, a yellow upright cross. A new wreck or danger that is not yet on the charts. Light alternating blue and yellow.',
    },
  },
};
