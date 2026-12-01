import type { Messages } from '../messages';

/** Topics 14 and 15 of the prototype, lines 1069 to 1130. */
export const seamanship: Messages['seamanship'] = {
  intro: 'How a boat handles under engine, how to come alongside and how to anchor safely.',
  cards: [
    {
      // REVIEW(en): "prop walk" for učinak vijka (propeller effect).
      title: 'Prop walk',
      text: 'A right-handed propeller kicks the stern to port when going astern. That is why a single-engine boat comes alongside more easily port side to.',
    },
    {
      title: 'A boat has no brakes',
      text: 'It stops by going astern. Approach the shore slowly, only as fast as you need for the rudder to keep working.',
    },
    {
      title: 'Wind and current',
      text: 'Come alongside against the wind or current. That gives you more control and lets you stop without going hard astern.',
    },
    {
      title: 'Outboard engine',
      text: 'You steer by turning the whole engine. No throttle, no steering.',
    },
  ],
  anchoring: {
    title: 'Anchoring',
    ariaLabel:
      'Anchoring: boat bow into the wind, anchor on the seabed ahead of the bow, chain length three to five times the depth',
    depth: 'depth d',
    chain: 'chain: 3 to 5 times d',
    rope: 'rope: 5 to 7 times d, more in strong wind',
    bottom: 'seabed: sand and mud hold well',
    wind: 'wind',
    steps: [
      'Choose an anchorage sheltered from the wind that is blowing and the one forecast, with a sand or mud bottom. Avoid Posidonia seagrass meadows and rocks.',
      'Approach slowly bow into the wind and stop above the spot where you want the anchor.',
      'Lower the anchor until it touches the bottom, then pay out chain while the boat slowly goes astern.',
      'When the chain is out, give a short burst astern so the anchor digs in.',
      'Pick two marks on the shore and check that they do not move. If they move, the anchor is dragging and you need to start again.',
    ],
  },
  mooring: {
    // REVIEW(en): "stern-to (Mediterranean) mooring" for vez krmom (mediteranski vez), glossary marks it uncertain.
    title: 'Stern-to mooring (Mediterranean mooring)',
    // REVIEW(en): "mooring line" for muring and "lazy line" for uzica, glossary marks both uncertain.
    intro:
      'In a marina the boat is moored stern to the quay with two stern lines, and the bow is held by the mooring line. That is a heavier rope attached by a chain to a concrete block on the seabed. A thin lazy line runs from the mooring line to the quay, tied ashore right next to the berth.',
    steps: [
      'Approach slowly stern first. Close to the quay put the engine in neutral.',
      'First secure the windward stern line, then the leeward one. Leave both a little slack.',
      'Pick up the lazy line from the quay at the stern (with a boathook, or the marinero hands it to you). Lead it outside the fenders to the bow and use it to pull up the mooring line.',
      'Pull the mooring line tight and make it fast on the bow cleat.',
      'Only then tighten the stern lines so that the stern stays about one metre from the quay.',
    ],
    warning: 'Make sure neither the lazy line nor the mooring line gets into the propeller.',
  },
  knots: {
    title: 'Knots',
    cards: [
      {
        title: 'Figure-of-eight knot',
        text: 'A stopper knot at the end of a rope, so the rope cannot run out through a block or fitting.',
      },
      {
        title: 'Bowline',
        text: 'A loop that does not tighten and is easy to untie. For tying around a post and for rescuing a person from the water.',
      },
      {
        title: 'Cleat hitch',
        text: 'Making a mooring line fast on a cleat: a turn round the base, a few figure-of-eight turns over the horns and a locking turn to finish.',
      },
      {
        title: 'Round turn and two half hitches',
        text: 'For tying to a ring, a post or a rail. Holds under load and is easy to untie.',
      },
      { title: 'Sheet bend', text: 'Joins two ropes, even of different thickness.' },
    ],
  },
};

export const engine: Messages['engine'] = {
  intro: 'The basics that prevent the most common breakdowns at sea.',
  cards: [
    {
      // REVIEW(en): "tell-tale" for kontrolni mlaz vode (cooling water telltale).
      title: 'Cooling water tell-tale',
      text: 'A sea-water cooled engine pushes out a jet of water. If there is no jet, stop the engine at once: a blocked intake (a plastic bag, seaweed) or a worn pump impeller leads to overheating.',
    },
    {
      title: 'Petrol vapour',
      text: 'It is heavier than air and collects at the bottom of the boat. Before starting an inboard petrol engine, ventilate the engine compartment, otherwise there is a risk of explosion.',
    },
    {
      title: 'Refuelling',
      text: 'Engine off, nobody smoking, passengers ashore. Do not fill to the brim, because fuel expands in the sun. Wipe up any spilt fuel.',
    },
    {
      title: 'Two-stroke and four-stroke',
      text: 'In a two-stroke engine the oil is added to the fuel or mixed in by a pump. A four-stroke has oil in the crankcase and its level needs checking.',
    },
    {
      // REVIEW(en): "kill cord" for sigurnosna narukvica, "primer bulb" for pumpica na crijevu.
      title: 'Starting',
      text: 'Throttle lever in neutral, kill cord attached, fuel tank vent open and the primer bulb on the fuel line squeezed.',
    },
    {
      title: 'Engine stops or will not start',
      text: 'Most often: no fuel, the tank vent closed, air in the fuel line, a dirty fuel filter, a wet or worn spark plug.',
    },
  ],
};
