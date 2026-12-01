import type { Messages } from '../messages';

export const boatAndRules: Messages['boatAndRules'] = {
  boat: {
    intro: 'The basic terms the examiners expect you to know without thinking.',
    top: {
      ariaLabel: 'A boat seen from above with the bow, stern, port side and starboard side labelled',
      bow: 'bow',
      stern: 'stern',
      port: 'port side',
      starboard: 'starboard side',
      cockpit: 'cockpit',
      centreline: 'centreline',
      direction: 'direction of travel',
      caption:
        'Seen from above, facing the bow: left is the port side (red sidelight), right is the starboard side (green light).',
    },
    side: {
      ariaLabel: 'A boat seen from the side: hull, draught, freeboard, keel, rudder, propeller',
      deck: 'deck',
      cabin: 'cabin',
      hull: 'hull',
      keel: 'keel',
      rudder: 'rudder (blade)',
      propeller: 'propeller',
      freeboard: 'freeboard',
      draught: 'draught',
      waterline: 'waterline',
      caption:
        'Draught is the depth from the waterline to the deepest part of the hull. Freeboard is the height from the waterline to the deck.',
    },
    cards: [
      {
        title: 'Forward and aft',
        text: 'Everything towards the bow is “forward”, everything towards the stern is “aft”. The side is the part of the hull between them.',
      },
      {
        title: 'Windward and leeward',
        text: 'The windward side is the one the wind blows onto. The leeward side is the opposite, sheltered side.',
      },
      {
        title: 'Cleat and mooring line',
        text: 'A cleat is a fitting on deck for making ropes fast. The rope used to tie up the boat is a mooring line.',
      },
      {
        title: 'Types of propulsion',
        text: 'An outboard engine hangs on the stern and turns as a whole. An inboard engine drives the propeller through a shaft, and the rudder does the steering.',
      },
    ],
  },
  regulations: {
    intro:
      'The most common questions and the most common summer offences: how close to the shore you may go and at what speed.',
    zones: {
      ariaLabel:
        'Zones along the shore: up to 50 metres no power-driven boats, up to 150 metres at most 5 knots, from 150 to 300 metres at most 8 knots, beyond 300 metres planing allowed',
      shore: 'shore',
      zone50: ['0 to 50', 'metres'],
      zone150: '50 to 150 metres',
      zone300: '150 to 300 metres',
      beyond: 'beyond 300 metres',
      noPowerBoats: ['power-driven', 'boats', 'not allowed', '(except', 'berthing)'],
      knotsMax: 'knots at most',
      planing: 'planing',
      planingNote: 'allowed unless prohibited',
      diver: 'diver: keep at least 50 metres away',
      beaches:
        'Keep at least 50 metres from the boundary of a marked beach and 150 metres from a natural beach.',
      vessels:
        'Yachts may not come closer to the shore than 150 metres, ships 300 metres. Rowing boats may come closer than 50 metres.',
      // REVIEW(en): "harbour master’s office" for kapetanija, glossary marks it uncertain.
      caption: 'These numbers apply unless a local rule of the harbour master’s office says otherwise.',
    },
    key: {
      title: 'Remember the numbers',
      items: [
        'Within 150 metres of the shore at most 5 knots, from 150 to 300 metres at most 8 knots.',
        'Planing is only allowed beyond 300 metres from the shore.',
        'Power-driven boats and sailing boats may not come closer to the shore than 50 metres, except when berthing or leaving.',
        'A diver is marked by a red and white buoy or flag, and every vessel keeps at least 50 metres away.',
        'Swimmers at a natural beach may go up to 100 metres from the shore.',
        // REVIEW(en): "kill cord" for sigurnosna narukvica, the hr text says wristband.
        'Above 20 knots the skipper wears the kill cord (engine cut-off switch), and people in the open part of the boat wear life jackets.',
      ],
    },
    dutiesTitle: 'Other duties of the skipper',
    duties: [
      {
        title: 'Alcohol',
        text: 'A skipper may not handle a boat under the influence of alcohol, drugs or medicines that impair ability. Fines are high and the harbour master’s office can take away the certificate.',
      },
      {
        title: 'Help at sea',
        text: 'Every skipper must help a person in danger at sea, as long as this does not put their own boat and the people on board in serious danger.',
      },
      {
        title: 'Marine accident',
        // REVIEW(en): "branch office" for ispostava (local office of the harbour master).
        text: 'A collision, grounding, fire or injury must be reported without delay to the nearest harbour master’s office or branch office.',
      },
      {
        title: 'Number of people',
        // REVIEW(en): "navigation permit" for dozvola za plovidbu, glossary marks it uncertain.
        text: 'A boat may not carry more people or cargo than allowed in its navigation permit.',
      },
    ],
  },
  equipment: {
    intro:
      'What must be on board before you leave. The exact equipment list depends on the length of the boat and the navigation area entered in its permit.',
    documentsTitle: 'Documents on board',
    documents: [
      {
        title: 'Navigation permit',
        text: 'The boat’s document: registration mark, owner, permitted number of people, navigation area and engine.',
      },
      {
        title: 'Boat skipper certificate',
        text: 'Your “driving licence”. It must match the category and the purpose of the boat.',
      },
      {
        title: 'Insurance policy',
        text: 'Mandatory third party liability insurance for boats with an engine above the prescribed power.',
      },
      {
        title: 'Registration mark',
        // REVIEW(en): "port of registry" and "register" for luka upisa and očevidnik.
        text: 'The letters (port of registry) and the number from the register, written on both sides of the bow.',
      },
    ],
    safetyTitle: 'Safety equipment',
    kit: {
      ariaLabel:
        'Basic equipment: life jacket, lifebuoy, fire extinguisher, anchor, oars, flares, torch, first aid kit, bucket',
      lifejacket: ['a life jacket for', 'every person'],
      lifebuoy: ['lifebuoy', '(ring)'],
      extinguisher: ['fire', 'extinguisher'],
      anchor: ['anchor with', 'rope'],
      oars: ['oars or', 'auxiliary propulsion'],
      flares: ['flares and', 'smoke signal'],
      firstAid: ['first aid', 'kit'],
      torch: ['torch,', 'whistle, bucket'],
      caption:
        'A boat faster than 20 knots must also carry a radar reflector, so that larger vessels can see it on their radar.',
    },
    key: {
      title: 'Before every departure',
      text: 'Check the weather forecast, the fuel (rule of thirds: a third to go out, a third to come back, a third in reserve), that the engine and its cooling work, the equipment, and tell someone ashore where you are going and when you will be back.',
    },
  },
};
