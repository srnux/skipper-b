import type { Messages } from '../messages';

/**
 * Topic 16 of the prototype, the question bank Q (lines 1511 to 1560).
 * The first answer of every question is the right one. Abbreviations are
 * written out in each question that uses them, because the order is random.
 */
export const quiz: Messages['quiz'] = {
  intro:
    'Questions from all topics in random order. After you answer you see an explanation and a link to the page where the topic is covered.',
  roundSize: 'Questions per round',
  sizes: { ten: '10 questions', twenty: '20 questions', all: 'All questions ({n})' },
  newRound: 'New round',
  score: '{ok} of {answered} correct, {answered} of {total} answered',
  result: 'Result: {ok} of {total} ({percent}%)',
  resultNotes: {
    great: 'Excellent. That is the kind of answer the examiners want to hear.',
    good: 'Good. Read the explanations for the wrong answers and try another round.',
    again: 'Go back to the topics of the wrong answers, then try again.',
  },
  showAnswer: 'Show answer',
  rightAnswer: 'Correct answer',
  correct: 'Correct.',
  wrong: 'Wrong.',
  more: 'More on this: {page}',
  staticNote:
    'Without JavaScript the quiz does not keep score, but you can open the answer to each question below it.',
  years: { one: 'year', few: 'years', other: 'years' },
  questions: {
    speed200m: {
      question: 'What is the maximum speed allowed 200 metres from the shore?',
      answers: ['8 knots', '5 knots', '12 knots', 'No limit'],
      explanation: 'From 150 to 300 metres from the shore at most 8 knots, closer than 150 metres at most 5.',
    },
    planing: {
      question: 'From what distance from the shore are you allowed to plane?',
      answers: [
        'More than 300 metres',
        'More than 150 metres',
        'More than 100 metres',
        'More than 50 metres',
      ],
      explanation:
        'Planing is only allowed beyond 300 metres from the shore, unless it is prohibited locally.',
    },
    diver: {
      question: 'What is the minimum distance at which you pass a buoy marking a diver?',
      answers: ['50 metres', '10 metres', '25 metres', '150 metres'],
      explanation: 'Every vessel keeps at least 50 metres away from a diver’s marker.',
    },
    headOn: {
      question: 'Two power-driven vessels meet head-on. What do they do?',
      answers: [
        'Both alter course to starboard',
        'Both alter course to port',
        'The smaller vessel stops',
        'The larger vessel alters course',
      ],
      explanation: 'Both alter course to starboard and pass port side to port side.',
    },
    redSidelight: {
      question:
        'You see the red sidelight of another power-driven vessel and your courses cross. Who gives way?',
      answers: ['You', 'The other vessel', 'The faster one', 'The smaller one'],
      explanation:
        'Red means the other vessel is on your starboard side. The vessel that has the other on her starboard side gives way.',
    },
    overtakingSail: {
      question: 'A sailing vessel under sail is overtaking your motorboat. Who keeps clear?',
      answers: ['The sailing vessel', 'Your boat', 'Nobody', 'The one closer to the shore'],
      explanation: 'The overtaking vessel always keeps clear, whatever kind of vessel it is.',
    },
    mastheadArc: {
      question: 'What arc of the horizon does a masthead light cover?',
      answers: ['225°', '112.5°', '135°', '360°'],
      explanation: 'Masthead 225°, sidelights 112.5° each, sternlight 135°.',
    },
    twoRed: {
      question: 'At night you see two red lights in a vertical line. What is it?',
      answers: ['A vessel not under command', 'A vessel at anchor', 'A pilot vessel', 'A trawler'],
      explanation: 'Two red all-round lights mark a vessel not under command.',
    },
    greenOverWhite: {
      question: 'A green light above a white light marks:',
      answers: [
        'A trawler engaged in fishing',
        'A pilot vessel',
        'A vessel constrained by her draught',
        'A sailing vessel',
      ],
      explanation:
        'Green over white is a trawler. Red over white is a vessel engaged in fishing other than trawling.',
    },
    anchorShape: {
      question: 'Which day shape does a vessel at anchor show?',
      answers: ['A black ball', 'A cone apex down', 'A cylinder', 'Two balls'],
      explanation: 'By day a vessel at anchor shows one black ball at the bow.',
    },
    motorSailingShape: {
      question: 'A sailing vessel is under engine. What does she show by day?',
      answers: ['A cone apex downwards', 'A black ball', 'Flag A', 'Nothing'],
      explanation:
        'A sailing vessel under engine is a power-driven vessel and by day shows a cone with its apex downwards.',
    },
    threeShort: {
      question: 'What do three short blasts mean?',
      answers: [
        'I am operating astern propulsion',
        'I am altering my course to starboard',
        'I am altering my course to port',
        'I do not understand your intentions',
      ],
      explanation: 'One short for starboard, two for port, three for going astern.',
    },
    fogUnderway: {
      question: 'Which sound signal does a power-driven vessel making way through the water give in fog?',
      answers: [
        'One prolonged blast every two minutes',
        'Two prolonged blasts every two minutes',
        'Five short blasts',
        'A bell every minute',
      ],
      explanation:
        'One prolonged blast at intervals of not more than two minutes. Two prolonged blasts are given by a power-driven vessel underway but stopped.',
    },
    redMarks: {
      question: 'You are entering a harbour. On which side do you leave the red marks?',
      answers: ['To port', 'To starboard', 'It does not matter', 'You pass between two red marks'],
      explanation:
        'In the IALA A system (International Association of Marine Aids to Navigation and Lighthouse Authorities, region A), entering a harbour red is to port and green to starboard.',
    },
    northCardinal: {
      question: 'You see a cardinal mark: black above yellow, both cones pointing up. Where do you pass?',
      answers: ['North of it', 'South of it', 'East of it', 'Anywhere'],
      explanation: 'That is a north cardinal mark, the safe water is to the north.',
    },
    isolatedDanger: {
      question: 'A black mark with a red band and two black balls marks:',
      answers: ['An isolated danger', 'Safe water', 'A special area', 'A new danger'],
      explanation: 'An isolated danger mark stands on the danger itself, with navigable water all around it.',
    },
    specialMark: {
      question: 'A yellow mark with a yellow X cross is:',
      answers: ['A special mark', 'A starboard lateral mark', 'A west cardinal mark', 'A safe water mark'],
      explanation: 'A special mark indicates a bathing area, a fish farm, a pipeline and similar areas.',
    },
    nauticalMile: {
      question: 'How many metres are there in one nautical mile?',
      answers: ['1852', '1609', '1000', '1500'],
      explanation:
        'A nautical mile is 1852 metres, that is one minute of latitude. 1609 metres is a statute mile.',
    },
    measureDistance: {
      question: 'Where on the chart do you measure distance?',
      answers: [
        'On the latitude scale at the side',
        'On the longitude scale at the top',
        'On the longitude scale at the bottom',
        'With a ruler in centimetres',
      ],
      explanation: 'On the latitude scale, level with the place where you measure.',
    },
    distance12kn: {
      question: 'You are making 12 knots. How far do you go in 30 minutes?',
      answers: ['6 nautical miles', '12 nautical miles', '3 nautical miles', '24 nautical miles'],
      explanation: '12 × 30 ÷ 60 = 6 nautical miles.',
    },
    compassToTrue: {
      question: 'The compass course is 090°, deviation +2°, variation +3°. What is the true course?',
      answers: ['095°', '085°', '091°', '089°'],
      explanation: 'MC (magnetic course) = 090 + 2 = 092°, TC (true course) = 092 + 3 = 095°.',
    },
    deviation: {
      question: 'What is deviation?',
      answers: [
        'The compass error caused by iron and electric current on board',
        'The difference between true and magnetic north',
        'The drift of the boat caused by the wind',
        'An error of the chart',
      ],
      explanation: 'The difference between true and magnetic north is variation (declination).',
    },
    bura: {
      question: 'Which wind blows in gusts from the land, from the northeast?',
      answers: ['Bura (bora)', 'Jugo', 'Maestral', 'Lebić'],
      explanation: 'Bura blows from the northeast in gusts (refuli), with clear and cold weather.',
    },
    maestral: {
      question: 'Which wind is a sign of fair summer weather?',
      answers: ['Maestral', 'Jugo', 'Lebić', 'Levant'],
      explanation: 'Maestral is a summer daytime wind from the northwest that comes with settled weather.',
    },
    jugo: {
      question: 'What most often announces jugo?',
      answers: [
        'Falling pressure and sultry air',
        'Rising pressure and cold',
        'A cap cloud on Velebit',
        'Very good visibility',
      ],
      explanation:
        'Jugo comes with falling pressure, sultry air and a hazy horizon. A cap cloud on Velebit announces bura.',
    },
    // REVIEW(en): "Over" for "Prijem" as the fourth distractor, the radio procedure word.
    sinking: {
      question: 'Which call do you use when your boat is sinking?',
      answers: ['MAYDAY', 'PAN-PAN', 'SÉCURITÉ', 'Over'],
      explanation: 'MAYDAY is the distress call for imminent danger to life or the boat.',
    },
    channel16: {
      question: 'On which VHF (very high frequency) channel is a distress call sent by voice?',
      answers: ['16', '70', '9', '72'],
      explanation: 'Channel 16. Channel 70 is for DSC (Digital Selective Calling) and not for voice.',
    },
    searchAndRescue: {
      question: 'What is the number of the National Maritime Search and Rescue Coordination Centre?',
      answers: ['195', '192', '194', '1987'],
      explanation: '195 is the number of the centre in Rijeka. The general number 112 works too.',
    },
    overboard: {
      question: 'Someone has fallen overboard on the starboard side. What do you do first?',
      answers: [
        'Shout and throw the lifebuoy, turn the stern away from them',
        'Go full speed ahead',
        'Jump in after them at once',
        'Switch off the lights',
      ],
      explanation:
        'Raise the alarm, throw the lifebuoy, assign a spotter who never loses sight of them, keep the stern and propeller away from the person.',
    },
    anchorChain: {
      question: 'How much chain do you pay out when anchoring?',
      answers: ['3 to 5 times the depth', 'As much as the depth', '2 times the depth', 'Always 10 metres'],
      explanation: 'Chain 3 to 5 times the depth, rope 5 to 7 times, and even more in strong wind.',
    },
    coolingWater: {
      question: 'No cooling water jet comes out of a sea-water cooled engine. What do you do?',
      answers: [
        'Stop the engine at once and check the intake',
        'Open the throttle',
        'Carry on to the harbour',
        'Top up the oil',
      ],
      explanation:
        'Without cooling the engine overheats. Check the intake (a plastic bag, seaweed) and the pump impeller.',
    },
    petrolVapour: {
      question: 'Why do you ventilate a petrol engine compartment before starting?',
      answers: [
        'Petrol vapour is heavier than air and can explode',
        'To cool the engine down',
        'Because of humidity',
        'It is not necessary',
      ],
      explanation: 'The vapour collects at the bottom of the boat, a single spark can cause an explosion.',
    },
    lightRange: {
      question: 'The chart says “Fl(2) 10s 25m 10M”. What is 10M?',
      answers: [
        'The range of the light, 10 nautical miles',
        'A height of 10 metres',
        'A period of 10 seconds',
        'A depth of 10 metres',
      ],
      explanation:
        'M is the range in nautical miles. The height is 25m and the period 10s. Fl(2) means group flashing, two flashes.',
    },
    soundingTenths: {
      question: 'A depth on the chart written as 18 with a small 3 at the lower right means:',
      answers: ['18.3 metres', '18 metres, rocky bottom', '183 metres', '18 metres or 3 fathoms'],
      explanation: 'The small digit is tenths of a metre.',
    },
    chartDatum: {
      question: 'Which level do the depths on Croatian charts refer to?',
      answers: [
        'Mean lower low water springs',
        'Mean sea level',
        'Highest high water',
        'The level at the time of measurement',
      ],
      explanation: 'A very low water level, so the actual depth is usually the same as charted or more.',
    },
    // REVIEW(en): rewritten for the international "Obscd" (hr asks about "Pot").
    obscuredSector: {
      question: 'What does “Obscd” next to an arc around a lighthouse mean on a chart?',
      answers: [
        'An obscured sector where the light cannot be seen',
        'An intensified light',
        'A landing place',
        'A sunken wreck',
      ],
      explanation: 'Obscd stands for an obscured sector.',
    },
    variationYear: {
      question: "The chart gives the variation as 1°10'E 1991 (3'E). What is it in {year}?",
      answers: ['{result} east', '{oneYear} east', '{base} east', '{double} east'],
      explanation: "{years} {yearsWord} × 3' = {change}' = {changeDm}, added to 1°10' gives {result}.",
    },
    trueToCompass: {
      question: 'The true course is 120°, variation 3° east, deviation 2° east. The compass course is:',
      answers: ['115°', '125°', '121°', '119°'],
      explanation: 'CC (compass course) = 120 − 3 − 2 = 115°.',
    },
    satelliteShift: {
      question:
        'The chart says positions from a satellite receiver must be shifted 0.29 minutes east. What do you do before plotting?',
      answers: [
        'Increase the longitude from the receiver by 0.29 minutes',
        'Decrease the longitude by 0.29 minutes',
        'Nothing, a position from the receiver is always correct on the chart',
        'Increase the latitude by 0.29 minutes',
      ],
      explanation:
        'The note on the chart says how far and in which direction to shift a position from the satellite system, because the chart was made in a different geodetic datum.',
    },
    bearingLine: {
      question: 'You are plotting a position from a bearing of a lighthouse. How do you draw the line?',
      answers: [
        'Through the lighthouse, along the true bearing, towards the sea (bearing ± 180°)',
        'From the boat in any direction',
        'At right angles to the shore',
        'With the compass bearing, without converting it',
      ],
      explanation:
        'A compass bearing is first converted to a true bearing, and the line goes through the object.',
    },
    airCushion: {
      question:
        'At night you see a white masthead light, sidelights and above them a flashing yellow light. What is it?',
      answers: [
        'An air-cushion vessel moving above the water',
        'A towing vessel',
        'A vessel at anchor',
        'A special mark',
      ],
      explanation:
        'An air-cushion vessel shows a flashing yellow all-round light when it is not displacing water. The yellow towing light does not flash and can only be seen from astern.',
    },
    // REVIEW(en): rewritten for international seabed letters (hr asks about P for pijesak). Distractors changed to words starting with S: shoal, slipway, pilot station.
    bottomSand: {
      question: 'The letter S in the sea on a chart means:',
      answers: ['Sand on the seabed', 'A shoal', 'A slipway', 'A pilot station'],
      explanation: 'The letters describe the seabed: S sand, M mud, R rock, G gravel.',
    },
    towing: {
      question:
        'At night you see two white masthead lights in a vertical line and, from astern, a yellow light above a white one. What is it?',
      answers: ['A vessel towing', 'A vessel at anchor', 'A pilot vessel', 'A sailing vessel under engine'],
      explanation:
        'The yellow towing light is above the sternlight. Two masthead lights in a vertical line mean a tow of up to 200 metres.',
    },
    towedLights: {
      question: 'Which lights does a vessel being towed show?',
      answers: [
        'Sidelights and a sternlight',
        'Masthead light, sidelights and sternlight',
        'Only a white all-round light',
        'Red over white',
      ],
      explanation: 'A vessel being towed has no masthead light, only sidelights and a sternlight.',
    },
    towShape: {
      question:
        'Which day shape do the towing vessel and the vessel being towed show when the tow is longer than 200 metres?',
      answers: ['A diamond', 'A ball', 'A cylinder', 'A cone apex down'],
      explanation: 'A diamond on both vessels.',
    },
    sailingLights: {
      question: 'At night a sailing vessel under sail shows:',
      answers: [
        'Sidelights and a sternlight, no masthead light',
        'Masthead light, sidelights and sternlight',
        'Only a masthead light',
        'Two red lights in a vertical line',
      ],
      explanation:
        'She only shows a masthead light when under engine. Under 20 metres she may show a tricoloured lantern at the top of the mast instead.',
    },
    sameTack: {
      question: 'Two sailing vessels have the wind on the same side. Which one gives way?',
      answers: [
        'The windward one (closer to the wind)',
        'The leeward one',
        'The larger one',
        'The one on the starboard side',
      ],
      explanation:
        'On the same tack the windward vessel gives way to the leeward one. On different tacks the one with the wind on her port side gives way.',
    },
    categoryB: {
      question: 'Up to how many gross tonnes may you command with a category B certificate?',
      answers: ['30', '15', '50', '100'],
      explanation: 'Category B: boats and yachts for personal use up to 30 gross tonnes.',
    },
    killCord: {
      question: 'Above what speed must the skipper wear the kill cord?',
      answers: ['Above 20 knots', 'Above 8 knots', 'Above 5 knots', 'Always'],
      explanation:
        'Above 20 knots the skipper wears the kill cord (engine cut-off switch) and people in the open part of the boat wear life jackets.',
    },
  },
};
