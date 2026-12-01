import type { Messages } from '../messages';

/** Topics 12 and 13 of the prototype, lines 972 to 1067 and 1487 to 1507. */
export const weather: Messages['weather'] = {
  intro:
    'Bura (bora), jugo and maestral always come up at the exam. Click a wind on the rose to see its description and the signs that tell you it is coming.',
  rose: {
    ariaLabel: 'Wind rose of the Adriatic',
    north: 'N',
    button: '{name}, blows from the {direction}',
    blowsFrom: 'Blows from the {direction} ({deg})',
    directions: {
      tramontana: 'north',
      bura: 'northeast',
      levant: 'east',
      jugo: 'southeast',
      ostro: 'south',
      lebic: 'southwest',
      pulenat: 'west',
      maestral: 'northwest',
    },
    descriptions: {
      tramontana: 'A cold northerly wind, usually short-lived, can be strong in winter. Clear weather.',
      // REVIEW(en): "refuli" kept as a Croatian term for the gusts of the bura, explained in brackets.
      bura: 'The most dangerous wind of the Adriatic. It blows down from the land in gusts (refuli), starts suddenly and can exceed 100 kilometres per hour, strongest under Velebit (Senj) and in the Velebit Channel. The weather is clear and cold, the sea short and steep. Signs: a “cap” cloud on the mountains, cold air, rising pressure.',
      levant: 'A humid easterly wind, often brings overcast and rainy weather.',
      jugo: 'A warm and humid wind from the sea. It builds gradually, raises long high waves, brings cloud and rain, strongest in the southern Adriatic. Signs: falling pressure, sultry air, a hazy horizon, swell from the south before the wind.',
      ostro: 'A southerly wind, similar to jugo, brings waves and rain.',
      // REVIEW(en): lebić kept as the Croatian name (glossary: "lebić (southwest wind)", marked uncertain).
      lebic:
        'Sudden and dangerous, raises big waves in harbours and coves open to the southwest. It often sets in when jugo veers. Do not stay at an anchorage open to the southwest.',
      pulenat: 'A westerly wind, in summer often in the evening and short-lived, can bring a storm.',
      maestral:
        'A summer daytime wind from the sea. It starts in the late morning, is strongest in the afternoon and dies down by evening. A sign of settled fair weather, pleasant for sailing.',
    },
    caption:
      'The name of a wind tells you where it blows from. Bura blows from the northeast out to sea, jugo from the southeast.',
  },
  compare: {
    title: 'Bura and jugo',
    headers: ['Feature', 'Bura', 'Jugo'],
    rows: [
      ['Direction', 'Northeast, from the land', 'Southeast, from the sea'],
      ['How it blows', 'In gusts (refuli), starts suddenly', 'Steadily, builds gradually over a day or two'],
      ['Weather', 'Clear, dry, cold, good visibility', 'Overcast, humid, rain, hazy horizon'],
      // REVIEW(en): "spindrift" for posolica (salt spray blown off the crests).
      ['Sea', 'Short steep waves, foam and spindrift', 'Long high waves, swell even after it stops'],
      ['Air pressure', 'Rising', 'Falling'],
      [
        'Warning signs',
        'A “cap” cloud on Velebit and Biokovo, cold air',
        'Sultry air, headache, longer waves from the south, falling pressure',
      ],
      [
        'Shelter',
        'No shelter on the coast under the wind, look for a small harbour open to the southwest',
        'Harbours and coves open to the north',
      ],
    ],
  },
  beaufort: {
    title: 'Beaufort scale',
    headers: ['Force', 'Name', 'Speed (knots)', 'Sea state'],
    rows: {
      f0: { name: 'Calm', sea: 'Smooth as a mirror' },
      f1to2: { name: 'Light air, light breeze', sea: 'Ripples, small wavelets' },
      f3: { name: 'Gentle breeze', sea: 'Wavelets begin to break' },
      f4: { name: 'Moderate breeze', sea: 'Frequent white horses' },
      f5: { name: 'Fresh breeze', sea: 'Moderate waves, many white horses, some spray' },
      f6: { name: 'Strong breeze', sea: 'Large waves, foam. Dangerous for a small boat.' },
      f7: { name: 'Near gale', sea: 'Sea heaps up, foam in streaks' },
      f8to9: { name: 'Gale, strong gale', sea: 'High waves, dense foam, reduced visibility' },
      f10to12: { name: 'Storm to hurricane', sea: 'Exceptionally high waves, sea completely white' },
    },
    pair: '{a} and {b}',
    range: '{a} to {b}',
    lessThan: 'less than {n}',
    orMore: '{n} or more',
  },
  cards: [
    {
      title: 'Where to follow the forecast',
      text: 'DHMZ (Croatian Meteorological and Hydrological Service) publishes the forecast for the Adriatic on meteo.hr. The coastal radio stations Rijeka, Split and Dubrovnik broadcast it on VHF (very high frequency) radio.',
    },
    {
      title: 'Thundercloud',
      text: 'A cumulonimbus grows upwards like an anvil. Under it there are sudden gusts from all directions, downpours and lightning. Look for shelter as soon as you can.',
    },
    {
      title: 'Barometer',
      text: 'A fast drop in pressure means worsening weather and stronger wind, most often jugo. Rising pressure with cold air can announce bura.',
    },
  ],
};

export const safety: Messages['safety'] = {
  intro: 'What to do when something goes wrong: distress call, man overboard, fire and water ingress.',
  calls: {
    mayday: {
      title: 'MAYDAY',
      text: 'Distress call. Grave and imminent danger to people’s lives or the boat: sinking, fire, man overboard.',
    },
    panPan: {
      title: 'PAN-PAN',
      text: 'Urgency. A serious problem without imminent danger to life: engine failure close to the shore, a minor injury.',
    },
    securite: {
      title: 'SÉCURITÉ',
      text: 'Safety. A warning to others: a floating object, a light that is out, a storm warning.',
    },
  },
  numbers: {
    title: 'Numbers and channels',
    items: [
      'Channel 16 on VHF (very high frequency) radio: distress and general calling. Channel 70 is for DSC (Digital Selective Calling) and is not used for voice.',
      // REVIEW(en): "National Maritime Search and Rescue Coordination Centre" for Nacionalna središnjica za usklađivanje traganja i spašavanja na moru, the official English name may differ (MRCC Rijeka).
      'Telephone 195: the National Maritime Search and Rescue Coordination Centre in Rijeka.',
      'Telephone 112: the single emergency number.',
    ],
  },
  mayday: {
    title: 'How to give a MAYDAY call',
    steps: [
      '“MAYDAY, MAYDAY, MAYDAY”',
      '“This is boat Galeb, Galeb, Galeb” (the boat’s name or registration three times)',
      '“MAYDAY, boat Galeb”',
      'Position: “two miles southwest of Pokonji dol lighthouse” or coordinates',
      'Nature of distress: “taking on water, sinking”',
      'Assistance required: “require immediate assistance”',
      'Number of persons on board: “four persons”',
      'Other information: “abandoning the boat, we have life jackets”',
      // REVIEW(en): "Over" for "Prijem", the standard radio procedure word.
      '“Over” and release the push-to-talk button',
    ],
  },
  overboard: {
    title: 'Man overboard',
    ariaLabel:
      'Man overboard manoeuvre: turn towards the side the person fell from, come back and approach into the wind with the person at the bow',
    wind: 'wind',
    person: 'person and lifebuoy',
    turn: 'turn',
    approach: ['approach slowly, into the wind,', 'person at the bow, engine in neutral'],
    steps: [
      'Shout “man overboard” and throw the lifebuoy or anything that floats at once.',
      'Assign one person who only watches and points at the person in the water. They must never lose sight of them.',
      'Turn the stern and propeller away from the person in the water by turning towards the side they fell from.',
      'Press the position memory button on the satellite navigation receiver if you have one. Send a MAYDAY if needed.',
      'Approach slowly, into the wind or waves, so that the person is alongside at the bow, not at the stern.',
      'Close to the person put the engine in neutral so the propeller cannot injure them, then get them on board.',
    ],
  },
  cards: [
    {
      title: 'Fire',
      text: 'Shut off the fuel supply and stop the engine. Turn the boat so the wind carries flames and smoke away from people. Aim the extinguisher at the base of the flames. Never pour water on burning fuel.',
    },
    {
      title: 'Water ingress',
      text: 'Find where the water comes in and plug it (bungs, rags, cushions). Start the pump, bail with a bucket, everyone into life jackets. If that fails, send a distress call.',
    },
    {
      title: 'Grounding',
      text: 'Stop the engine or put it in neutral at once. Check for water ingress and injuries. Do not drive harder ahead. Try to get off astern, by shifting weight or with help from another vessel.',
    },
    {
      title: 'Hypothermia',
      text: 'A person pulled from the sea: remove wet clothing, warm them with blankets, give a warm sweet drink if they are conscious. Do not rub the skin and do not give alcohol.',
    },
  ],
  signals: {
    title: 'Distress signals',
    intro: 'Each of these signals means someone is in danger and needs help:',
    items: [
      'a red hand flare or a parachute rocket',
      'orange smoke',
      'slowly raising and lowering outstretched arms',
      'a continuous sound from a horn',
      'SOS (Morse distress signal) by light or sound',
      'the word MAYDAY by radio',
      'flags N and C, one above the other',
      'a square flag with a ball above or below it',
    ],
  },
};
