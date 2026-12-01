import type { Messages } from '../messages';

export const lights: Messages['lights'] = {
  intro:
    'At night you recognise a vessel only by her lights. From their arrangement you know what she is, where she is heading and who has right of way.',
  arcs: {
    ariaLabel: 'Light sectors of a power-driven vessel seen from above',
    masthead: 'masthead white 225°',
    starboard: 'green 112.5°',
    port: 'red 112.5°',
    stern: 'sternlight white 135°',
    note: 'The bow points up. The boundary between the masthead light and the sternlight is 22.5° abaft the beam.',
    caption:
      'Light sectors of a power-driven vessel underway, seen from above. The sidelights each shine over 112.5°, the masthead light over 225°, the sternlight over 135°, and together they cover the full circle of 360°.',
  },
  table: {
    headers: ['Light', 'Colour and arc', 'Visibility for vessels under 12 metres'],
    rows: [
      { light: 'Masthead (forward)', colourArc: 'White, 225°, forward', range: '2 nautical miles' },
      { light: 'Sidelights', colourArc: 'Port red, starboard green, 112.5° each', range: '1 nautical mile' },
      { light: 'Sternlight', colourArc: 'White, 135°, aft', range: '2 nautical miles' },
      { light: 'All-round', colourArc: 'One colour, 360°', range: '2 nautical miles' },
    ],
  },
  cardsTitle: 'Lights and shapes you must know',
  cardsNote:
    'Tap a card to see its description. The cards show the lights by which a vessel is recognised, and a red and green pair means sidelights seen from ahead. A day shape is hoisted by day where it can best be seen.',
  night: 'night',
  day: 'day',
  cards: {
    anchored: {
      name: 'Vessel at anchor',
      text: 'By night one all-round white light (a larger vessel two, the forward one higher). By day a black ball at the bow.',
    },
    notUnderCommand: {
      name: 'Not under command',
      text: 'Two all-round red lights in a vertical line. When making way through the water, also sidelights and a sternlight. By day two balls.',
    },
    restricted: {
      name: 'Restricted in ability to manoeuvre',
      text: 'Red, white, red in a vertical line. By day ball, diamond, ball. For example a vessel laying cable or dredging.',
    },
    constrainedByDraught: {
      name: 'Constrained by draught',
      text: 'Three all-round red lights in a vertical line, in addition to the lights of a power-driven vessel. By day a cylinder.',
    },
    trawling: {
      name: 'Trawler',
      text: 'Green over white. Memory aid: green meadow, white sheep, the trawler “grazes” the seabed. By day two cones with their points together.',
    },
    fishing: {
      name: 'Fishing vessel (not trawling)',
      // REVIEW(en): "purse seine" and "longline" for plivarica and parangal.
      text: 'Red over white, for example a vessel with a purse seine or a longline. By day the same shape as a trawler.',
    },
    aground: {
      name: 'Vessel aground',
      text: 'Anchor light and two red lights in a vertical line. By day three balls in a vertical line.',
    },
    pilot: {
      name: 'Pilot vessel',
      text: 'White over red. Memory aid: the pilot has a white cap and a red nose. By day flag H.',
    },
    sailing: {
      name: 'Sailing vessel',
      text: 'Only sidelights and a sternlight, no masthead light. Under 20 metres she may instead carry a tricoloured lantern at the top of the mast. No day shape.',
    },
    sailingUnderEngine: {
      name: 'Sailing vessel under engine',
      text: 'A power-driven vessel: white masthead light, sidelights and sternlight. By day a cone point down, even with the sails up.',
    },
    towingShort: {
      name: 'Towing, tow up to 200 metres',
      text: 'Two white masthead lights in a vertical line, sidelights, sternlight and a yellow towing light above the sternlight. No day shape.',
    },
    towingLong: {
      name: 'Towing, tow longer than 200 metres',
      text: 'Three white masthead lights in a vertical line, sidelights, sternlight and yellow above the sternlight. By day a diamond.',
    },
    towed: {
      name: 'Vessel being towed',
      text: 'Only sidelights and a sternlight. By day a diamond if the tow is longer than 200 metres.',
    },
    hovercraft: {
      name: 'Air-cushion vessel',
      text: 'In non-displacement mode: an all-round flashing yellow light, in addition to the masthead light, sidelights and sternlight of a power-driven vessel. No day shape.',
    },
    diving: {
      name: 'Divers down',
      text: 'A vessel supporting divers is restricted in her ability to manoeuvre. By day a rigid flag A, white and blue. Keep clear.',
    },
  },
  hovercraft: {
    title: 'Air-cushion vessel',
    text: 'In non-displacement mode (when she is not displacing water), in addition to the lights of a power-driven vessel (masthead light, sidelights and sternlight) she shows a **flashing yellow light visible all round**. A flashing yellow light means the vessel is fast and closing quickly. By day there is no special shape.',
  },
  small: {
    title: 'Small boats',
    items: [
      'A power-driven boat under 12 metres may show one all-round white light with her sidelights, instead of a masthead light and a sternlight.',
      'A power-driven boat under 7 metres and slower than 7 knots may show just one all-round white light.',
      'A sailing vessel under sail never shows a masthead light. As soon as she starts her engine, she becomes a power-driven vessel and switches on her masthead light, and by day she shows a cone point down.',
      'A rowing boat must have an electric torch with a white light ready.',
    ],
  },
  sailing: {
    title: 'Lights of a sailing vessel',
    ariaLabel:
      'Three options for the lights of a sailing vessel under sail, and the lights of a sailing vessel under engine',
    panels: [
      ['Sidelights', 'and sternlight (basic)'],
      ['Tricoloured lantern at the', 'masthead, only up to 20 metres'],
      ['May add red over', 'green, not with the tricolour'],
      ['Under engine: plus a white', 'masthead light, by day a cone down'],
    ],
    caption:
      'All views are seen from ahead. A sailing vessel under 7 metres that cannot carry lights must have a torch with a white light ready.',
  },
  towing: {
    title: 'Towing',
    ariaLabel:
      'Lights of a towing vessel and a vessel being towed, from the side and from astern, and the diamond day shape',
    masthead: ['two white masthead lights', '(three if the tow is', 'longer than 200 metres)'],
    tug: ['towing vessel:', 'masthead lights', 'and green'],
    towed: ['vessel being towed:', 'only sidelights', 'and sternlight'],
    astern: 'from astern:',
    yellow: ['yellow', 'towing light', 'above the sternlight'],
    closer: ['the closer sternlight is', 'the vessel being towed'],
    daytime: [
      'by day, tow longer',
      'than 200 metres:',
      'a diamond on the towing vessel',
      'and on the vessel being towed',
    ],
    caption:
      'The yellow towing light has the same arc as the sternlight (135°) and stands vertically above it. The length of the tow is measured from the stern of the towing vessel to the stern of the vessel being towed.',
    cards: [
      {
        title: 'Towing vessel',
        text: 'Two white masthead lights in a vertical line, three if the tow is longer than 200 metres. Also sidelights, a sternlight and a yellow towing light above the sternlight.',
      },
      {
        title: 'Vessel being towed',
        text: 'Only sidelights and a sternlight, no masthead light. By day a diamond if the tow is longer than 200 metres.',
      },
      {
        title: 'Pushing ahead and towing alongside',
        text: 'A vessel pushing ahead or towing alongside shows two masthead lights, sidelights and a sternlight, but no yellow towing light.',
      },
      {
        title: 'Tow that restricts manoeuvring',
        text: 'If the towing vessel cannot deviate from her course, she adds red, white, red (by day ball, diamond, ball).',
      },
      {
        title: 'Sound in fog',
        text: 'Towing vessel: one long and two short. A manned vessel being towed, right after that: one long and three short.',
      },
      {
        title: 'At sea',
        text: 'Never pass between a towing vessel and the vessel being towed: the towline may be below the surface and out of sight.',
      },
    ],
  },
  trainer: {
    title: 'Lights and day shapes trainer',
    modesLabel: 'Time of day',
    modes: { night: 'Night', day: 'Day', mixed: 'Mixed' },
    score: '{ok} of {all} correct',
    nightQuestion: 'At night: what do you see?',
    dayQuestion: 'By day: which vessel is this?',
    next: 'Next vessel',
    right: 'Correct.',
    wrong: 'Not quite, this is: {name}.',
    nightScene: 'Night scene with the lights of a vessel',
    dayScene: 'Day scene of a vessel with day shapes',
    aspects: {
      ahead: 'The vessel is coming straight at you, bow towards you.',
      port: 'You see her port side (red): she is moving from your right to your left. If your courses cross, you give way.',
      starboard: 'You see her starboard side (green): she is moving from your left to your right.',
      astern: 'You see her stern: she is moving away from you.',
      allRound: 'All-round lights can be seen from every direction.',
    },
    extra: {
      hovercraft:
        'An all-round flashing yellow light is shown by an air-cushion vessel in non-displacement mode.',
      tricolour: 'This sailing vessel has a tricoloured lantern at the masthead (allowed up to 20 metres).',
      redOverGreen: 'Only a sailing vessel under sail may show red over green at the masthead.',
      towAstern:
        'A yellow light above the sternlight means this vessel is towing. The vessel being towed is behind her.',
      towMasthead: '{n} masthead lights in a vertical line mean towing.',
      sailNoMasthead: 'No masthead light: this is a sailing vessel.',
    },
    nightVessels: {
      powerUnder50: 'Power-driven vessel under 50 metres, underway',
      powerOver50: 'Power-driven vessel over 50 metres, underway',
      sailing: 'Sailing vessel',
      towingShort: 'Towing, tow up to 200 metres',
      towingLong: 'Towing, tow longer than 200 metres',
      anchored: 'Vessel at anchor',
      nucStopped: 'Vessel not under command, not making way',
      nucMaking: 'Vessel not under command, making way',
      restricted: 'Vessel restricted in her ability to manoeuvre',
      constrained: 'Vessel constrained by her draught',
      trawling: 'Trawler engaged in fishing',
      fishing: 'Vessel engaged in fishing (not trawling)',
      aground: 'Vessel aground',
      pilot: 'Pilot vessel on duty',
      hovercraft: 'Air-cushion vessel',
    },
    dayVessels: {
      anchored: {
        name: 'Vessel at anchor',
        explain:
          'One black ball in the forward part of the vessel, where it can best be seen. By night an all-round white light.',
      },
      notUnderCommand: {
        name: 'Vessel not under command',
        explain: 'Two black balls in a vertical line. By night two red lights.',
      },
      restricted: {
        name: 'Vessel restricted in her ability to manoeuvre',
        explain: 'Ball, diamond, ball. By night red, white, red.',
      },
      constrained: {
        name: 'Vessel constrained by her draught',
        explain: 'A black cylinder. By night three red lights in a vertical line.',
      },
      fishing: {
        name: 'Vessel engaged in fishing',
        explain:
          'Two cones with their points together. By day the shape is the same for a trawler and other fishing vessels, they only differ by their lights at night.',
      },
      aground: {
        name: 'Vessel aground',
        explain: 'Three black balls in a vertical line. By night the anchor light and two red lights.',
      },
      sailingUnderEngine: {
        name: 'Sailing vessel under engine',
        explain:
          'A sailing vessel under engine (even with the sails up) shows a cone point down. The rules treat her as a power-driven vessel.',
      },
      sailing: {
        name: 'Sailing vessel',
        explain:
          'A sailing vessel under sail alone has no day shape. She has right of way over a power-driven vessel.',
      },
      diving: {
        name: 'Vessel supporting divers',
        explain: 'Rigid flag A (white and blue). Divers are under water, keep clear and slow down.',
      },
      pilot: {
        name: 'Pilot vessel on duty',
        explain: 'Flag H (white and red). By night white over red.',
      },
      power: {
        name: 'Power-driven vessel underway',
        explain: 'A power-driven vessel underway has no day shape.',
      },
      towingLong: {
        name: 'Tow longer than 200 metres',
        explain:
          'A diamond on the towing vessel and on the vessel being towed. A shorter tow has no day shape. Never pass between them.',
      },
    },
  },
};

export const sound: Messages['sound'] = {
  // REVIEW(en): "long blast" for dugi zvuk, COLREG calls it a "prolonged blast".
  intro: 'A short blast lasts about one second, a long blast four to six seconds. Click a signal to hear it.',
  playNote: 'The sounds are shortened here so you hear them faster, the ratio of short to long is kept.',
  headers: ['Signal', 'Meaning', 'Sound'],
  play: 'Listen',
  bell: 'bell',
  short: 'short',
  long: 'long',
  signals: {
    starboard: 'I am altering my course to starboard',
    port: 'I am altering my course to port',
    astern: 'I am operating astern propulsion (going backwards)',
    doubt:
      'I do not understand your intentions or I doubt that you are taking enough action to avoid a collision (at least five short)',
    bend: 'I am approaching a bend or a place where I cannot see. A vessel behind the bend answers with the same signal.',
    overtakeStarboard: 'Narrow channel: I intend to overtake you on your starboard side',
    overtakePort: 'Narrow channel: I intend to overtake you on your port side',
    agree: 'Reply of the vessel being overtaken: I agree',
  },
  fogTitle: 'Signals in fog and restricted visibility',
  fogHeaders: ['Signal', 'Who gives it', 'Sound'],
  fog: {
    powerMaking: 'Power-driven vessel making way through the water, at least every two minutes',
    powerStopped:
      'Power-driven vessel underway but stopped (not making way through the water), every two minutes',
    restricted:
      'Sailing vessel, fishing vessel, vessel not under command, vessel restricted in her ability to manoeuvre or constrained by her draught, towing vessel',
    towed: 'Manned vessel being towed, right after the signal of the towing vessel',
    anchored: 'Vessel at anchor: rapid ringing of the bell for about five seconds, every minute',
  },
  small: {
    title: 'Boat under 12 metres',
    text: 'She does not need all the sound equipment required for larger vessels, but must have some other means of making an efficient sound signal (horn, whistle) at intervals of not more than two minutes.',
  },
};
