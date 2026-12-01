import type { Messages } from '../messages';

export const collisions: Messages['collisions'] = {
  intro:
    'The COLREG rules (International Regulations for Preventing Collisions at Sea) apply on all waters at sea. At the exam you almost always get a “who has right of way” question.',
  basics: {
    title: 'Three basic situations between two power-driven vessels',
    headOn: {
      tab: 'Head-on',
      ariaLabel: 'Two vessels heading towards each other, both turn to starboard and pass port to port',
      boatA: 'vessel A',
      boatB: 'vessel B',
      note: 'Both turn to starboard and pass port to port (red to red).',
    },
    crossing: {
      tab: 'Crossing',
      ariaLabel:
        'Vessel A sees vessel B on her starboard side and must give way by turning to starboard and passing astern of vessel B',
      giveWay: 'vessel A gives way',
      standOn: ['vessel B keeps', 'her course and speed'],
      seesRed: 'A sees the red light of vessel B',
    },
    overtaking: {
      tab: 'Overtaking',
      ariaLabel:
        'The overtaking vessel comes up from the stern sector and must keep clear, whichever side she overtakes on',
      overtaken: 'vessel being overtaken',
      overtaking: 'overtaking vessel',
      sector: 'stern sector: 22.5° abaft the beam on each side',
      note: 'The overtaking vessel always keeps clear, even when she is a sailing vessel.',
    },
  },
  redGreen: {
    title: 'The red and green rule',
    text: 'If you see the red sidelight (port side) of another vessel, she is on your starboard side and you give way. If you see her green light, you keep your course and speed. In short: red, stop and let her pass, green, carry on with care.',
  },
  priority: {
    title: 'Order of priority',
    intro:
      'A vessel lower on the list gives way to a vessel higher on the list, except when overtaking and in narrow channels.',
    headers: ['Priority', 'Vessel', 'Example'],
    rows: {
      notUnderCommand: { vessel: 'Vessel not under command', example: 'Rudder or engine failure' },
      restrictedManoeuvre: {
        vessel: 'Vessel restricted in her ability to manoeuvre',
        example: 'Cable laying, dredging, diving operations',
      },
      constrainedByDraught: {
        vessel: 'Vessel constrained by her draught',
        example: 'A large ship that cannot leave a deep channel',
      },
      fishing: { vessel: 'Vessel engaged in fishing', example: 'A trawler or a vessel with nets' },
      sailing: { vessel: 'Sailing vessel', example: 'A sailing boat without the engine running' },
      power: {
        vessel: 'Power-driven vessel',
        example: 'Your motor boat, and also a sailing boat under engine',
      },
    },
  },
  examples: {
    title: 'Examples: who passes first?',
    askedNote:
      'At the exam they asked about three pairs: two power-driven vessels, a sailing vessel and a power-driven vessel, a fishing vessel and a sailing vessel.',
    intro:
      'Choose a situation, decide which vessel passes first, then check. The solution shows the order, who gives way and how. When more than two vessels are involved, the rule is applied to each pair separately.',
    legend:
      'Click the vessel that passes first, then the next one. Each vessel you pick correctly moves off and leaves a track: green for the vessel with right of way, purple for vessels that give way, red for a vessel that breaks the rules. The dashed line is the planned course.',
    chooseScenario: 'Choose a situation',
    textbook: 'from the textbook',
    firstPrompt: 'Click the vessels in the order they pass: who passes first?',
    nextPrompt: 'Who passes next?',
    allPassed: 'Everyone has passed.',
    notYet: 'It is not vessel {label}’s turn yet.',
    defaultHint: 'Look at who is on whose starboard side and who is higher in the order of priority.',
    restart: 'Start again',
    showSolution: 'Show the full solution',
    boat: 'Vessel {label}',
    doneClean: 'Correct order at the first try!',
    doneWithErrors: {
      one: 'Done, with {n} wrong click.',
      few: 'Done, with {n} wrong clicks.',
      other: 'Done, with {n} wrong clicks.',
    },
    allSolutions: 'All situations with solutions',
    kinds: {
      power: 'power',
      sailing: 'sailing',
      fishing: 'fishing',
      notUnderCommand: 'not under command',
      large: 'large ship',
    },
    channel: 'marked channel',
    port: { shore: 'shore, harbour', basin: 'harbour basin', sea: 'open sea', breakwater: 'breakwater' },
    scenarios: {
      threePower: {
        title: 'Three power-driven vessels',
        question: 'Three power-driven vessels are heading for the same point. Which one passes first?',
        why: [
          'A has nobody on her starboard side: B and C are on her port side. She keeps her course and speed.',
          'B had A on her starboard side and waited for her. C is on her port side, so now B passes.',
          'C had both A and B on her starboard side, so she passes last.',
        ],
        answerTitle: 'Starboard rule: A passes first, then B, and C last',
        answer: [
          'A has nobody on her starboard side. B and C are on her port side, so A keeps her course and speed.',
          'B has A on her starboard side and gives way to her by turning to starboard, passing astern of A. C is on her port side, so B has right of way over C.',
          'C has both A and B on her starboard side and gives way to both: she turns to starboard or slows down until they have passed.',
          'With several vessels, ask for each pair: “Is she on my starboard side?” The first to pass is the one with nobody on her starboard side.',
        ],
      },
      sailingTwoPower: {
        title: 'A sailing vessel and two power-driven vessels',
        question: 'A sailing vessel and two power-driven vessels. Which vessel passes first?',
        why: [
          'A sailing vessel under sail has right of way over both power-driven vessels.',
          'Between the two power-driven vessels: B is on C’s starboard side, so B passes before C. She turns to starboard, astern of the sailing vessel.',
          'C has given way to both the sailing vessel and B. Now she passes last.',
        ],
        answerTitle: 'The sailing vessel has right of way, then the starboard rule',
        answer: [
          'A is a sailing vessel under sail and both power-driven vessels give way to her. A keeps her course and speed.',
          'Between the two power-driven vessels the starboard rule applies: B is on C’s starboard side, so B passes before C.',
          'B turns to starboard and passes astern of the sailing vessel.',
          'C gives way to both the sailing vessel and B: she slows down or stops until both have passed.',
        ],
        trackLabels: { C: 'slow down, passes last' },
      },
      sailingFromPort: {
        title: 'Sailing vessel on your port side',
        question:
          'A sailing vessel approaches from your port side. Your power-driven vessel (A) is heading north. Who passes first?',
        why: [
          'A sailing vessel has right of way over a power-driven vessel, whichever side she comes from.',
          'A turned to starboard and passed astern of the sailing vessel.',
        ],
        answerTitle: 'B (the sailing vessel) passes first',
        answer: [
          'The starboard rule only applies between two vessels of the same kind. A power-driven vessel always gives way to a sailing vessel under sail, whichever side she comes from.',
          'A turns to starboard and passes astern of the sailing vessel. She never crosses ahead of her bow.',
        ],
      },
      fishing: {
        title: 'Vessel engaged in fishing',
        question: 'A trawling fishing vessel, a power-driven vessel and a sailing vessel. Who passes first?',
        why: [
          'A vessel engaged in fishing has right of way over both the sailing vessel and the power-driven vessel.',
          'The sailing vessel (C) gives way to the fishing vessel, but has right of way over the power-driven vessel.',
          'The power-driven vessel (B) gives way to both the fishing vessel and the sailing vessel, so she passes last.',
        ],
        answerTitle: 'A (the vessel engaged in fishing) passes first',
        answer: [
          'A vessel engaged in fishing (trawling or with nets) can hardly manoeuvre. Both the power-driven vessel and the sailing vessel give way to her.',
          'B (power-driven) turns to starboard, away from the fishing vessel and her nets. A trawler tows her net far astern, so never pass close to her stern.',
          'C (sailing) has right of way over the power-driven vessel, but she too gives way to the fishing vessel.',
        ],
      },
      notUnderCommand: {
        title: 'Vessel not under command',
        question:
          'A vessel with a rudder failure (two black balls), a sailing vessel and a power-driven vessel. Who passes first?',
        why: [
          'A vessel not under command is at the top of the order of priority.',
          'The sailing vessel (B) has right of way over the power-driven vessel.',
          'The power-driven vessel (C) passes last.',
        ],
        answerTitle: 'A (not under command) passes first',
        answer: [
          'A vessel not under command is at the top of the order of priority. Everyone gives way to her.',
          'B (sailing) turns to starboard and passes astern of her. C (power-driven) slows down and waits for her to pass.',
          'You recognise her by day by two black balls, by night by two red lights in a vertical line.',
        ],
        trackLabels: { C: 'slow down, wait' },
      },
      sailingOvertakes: {
        title: 'A sailing vessel overtakes',
        question: 'A sailing vessel (A) is faster than a motor boat (B) and overtakes her. Who keeps clear?',
        why: [
          'The vessel being overtaken (B) keeps her course and speed.',
          'The overtaking sailing vessel (A) keeps clear and only passes her when it is safe.',
        ],
        answerTitle: 'B (the vessel being overtaken) keeps her course, A keeps clear',
        answer: [
          'An overtaking vessel always gives way, also when she is a sailing vessel and also when the vessel being overtaken would otherwise not have right of way.',
          'You are overtaking when you come up from the sector behind a vessel, more than 22.5° abaft her beam. At night you then see only her sternlight.',
          'The overtaking vessel stays the overtaking vessel until she is finally past and clear.',
        ],
      },
      narrowChannel: {
        title: 'Narrow channel',
        question:
          'A large ship is in a narrow channel, and you want to cross the channel in your motor boat (B). Who passes first?',
        why: [
          'The large ship that can only navigate within the channel has right of way.',
          'The boat crosses the channel only when it is clear, as close to a right angle to the channel as possible.',
        ],
        answerTitle: 'A (the large ship in the channel) passes first',
        answer: [
          'Small boats and sailing vessels must not impede a vessel that can only navigate within a narrow channel.',
          'Cross the channel only when it is clear, as close to a right angle to the channel as possible.',
          'When you travel along the channel, keep as close to its starboard side as you can.',
        ],
        trackLabels: { B: 'waits for the large ship to pass' },
      },
      noReaction: {
        title: 'The other vessel does not react',
        question:
          'You are A, heading north. Power-driven vessel B approaches from your port side and should give way to you, but she does not react and carries straight on.',
        hint: 'A has right of way under the rules, but B ignores it and carries straight on. Who will actually pass first?',
        why: [
          'B should have given way, but she ignores A’s right of way and carries straight on. In reality she passes first.',
          'A has right of way, but must avoid the collision: she gives five short blasts, turns to starboard or slows down, and carries on only when B has passed. She never turns to port, towards B.',
        ],
        answerTitle:
          'B passes first because she ignores the right of way. A has right of way, but must avoid the collision.',
        answer: [
          'Under the rules A has right of way: B approaches from her port side, so B should give way. So at first A keeps her course and speed.',
          'When A sees that B is not reacting, she gives at least five short blasts (doubt about the other vessel’s intentions) and may manoeuvre herself.',
          'When the collision can no longer be avoided by B’s action alone, A **must** do everything she can to avoid it. Right of way gives no right to collide.',
          'In doing so A does not turn to port, towards a vessel coming from her port side. She turns to starboard or reduces speed and stops, then carries on once B has passed.',
          'B broke the rules and is responsible, but A would also be liable if she did not do what she could to avoid the collision.',
        ],
        trackLabels: { A: 'five short, starboard or slow down', B: 'B ignores right of way' },
      },
      harbourExit: {
        title: 'Leaving the harbour',
        question:
          'Vessel A is leaving the harbour and vessel B is entering. The entrance between the breakwaters is narrow.',
        hint: 'A special rule applies at a harbour entrance: who is leaving and who is entering?',
        why: [
          'A vessel leaving the harbour has right of way over a vessel entering it.',
          'B waited outside the entrance, moved off to starboard, and enters only when the entrance is clear.',
        ],
        answerTitle: 'A (leaving) passes first, B (entering) waits',
        answer: [
          'A vessel leaving the harbour has right of way over a vessel entering the harbour. This rule comes from port regulations, not from the COLREG rules.',
          'The reason: a vessel inside the harbour has little room to manoeuvre and cannot stop or turn, while a vessel outside can wait in open water.',
          'B moves off to starboard of the entrance without blocking it, slows down or stops, and enters only when the entrance is clear.',
          'In the entrance itself and in the channel both vessels keep to their starboard side and go at the lowest speed needed to steer.',
        ],
        trackLabels: { B: 'waits outside, starboard of the entrance' },
      },
    },
  },
  sailing: {
    title: 'Two sailing vessels',
    ariaLabel:
      'Rules for two sailing vessels: port tack gives way to starboard tack, and windward gives way to leeward',
    wind: 'wind',
    differentTacks: 'Different tacks',
    sameTack: 'Same tack',
    portTack: ['A: port tack, gives way', 'wind comes from her port side'],
    starboardTack: ['B: starboard tack', 'keeps course and speed'],
    windward: ['A: windward', 'closer to the wind, gives way'],
    leeward: ['B: leeward', 'keeps her course'],
    caption: 'The purple line is the mainsail. It is always on the leeward side, opposite to the wind.',
    cards: [
      {
        title: 'Different tacks',
        text: 'A sailing vessel with the wind on her port side (port tack) gives way to a sailing vessel with the wind on her starboard side (starboard tack).',
      },
      {
        title: 'Same tack',
        text: 'The windward sailing vessel (closer to the wind) gives way to the leeward one.',
      },
      {
        title: 'Which side is windward',
        text: 'Under the rules, the windward side is the side opposite to the one on which the mainsail is carried. In a square-rigged vessel it is the side opposite to the largest fore-and-aft sail.',
      },
      {
        title: 'If you are not sure',
        text: 'If you have the wind on your port side and cannot tell which side a sailing vessel to windward of you has the wind on, give way to her.',
      },
      {
        title: 'Sailing vessel under engine',
        text: 'As soon as her engine is running, even with the sails up, a sailing vessel is a power-driven vessel. She loses her right of way over sailing vessels and fishing vessels.',
      },
      {
        title: 'Narrow channel',
        text: 'Keep as close to the starboard side of the channel as you can. Small boats and sailing vessels must not impede a large ship that can only navigate within the channel.',
      },
      {
        title: 'The give-way vessel',
        text: 'Manoeuvres early and decisively, with a large change of course the other vessel can see clearly. Does not cross ahead of the other vessel’s bow.',
      },
    ],
  },
};
