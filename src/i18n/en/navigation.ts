import type { Messages } from '../messages';

export const navigation: Messages['navigation'] = {
  intro:
    'Position, distance and speed. This is the part where the examiners like to ask you to measure or calculate something.',
  globe: {
    ariaLabel: 'Latitude and longitude on the globe',
    equator: 'equator (0° latitude)',
    pole: 'North Pole',
    meridian: 'prime meridian (Greenwich, 0° longitude)',
    position: 'your position',
    latitude: [
      'Latitude',
      'from 0° at the equator to 90° at the pole',
      'north or south. Adriatic: about 42° to 45.5° north.',
    ],
    longitude: [
      'Longitude',
      'from 0° at Greenwich to 180°',
      'east or west. Adriatic: about 13° to 19.5° east.',
    ],
    notation: [
      'Writing a position',
      "43° 30.5' north, 16° 26.2' east",
      '1° = 60 minutes, 1 minute = 60 seconds',
    ],
  },
  cards: [
    {
      title: 'Nautical mile',
      text: '1 nautical mile = 1852 metres = one minute of latitude. A cable is a tenth of a mile, about 185 metres.',
    },
    {
      title: 'Knot',
      text: 'The unit of speed: one nautical mile per hour. A boat making 10 knots covers 10 miles in an hour, or about 18.5 kilometres.',
    },
    {
      title: 'Measuring on the chart',
      text: 'Measure distance with dividers on the latitude scale at the side (left or right edge of the chart), at the height of the place you are measuring. Never on the longitude scale at the top or bottom.',
    },
    {
      title: 'Course and direction',
      text: 'Given in degrees from 000° to 360°, clockwise from north. East is 090°, south 180°, west 270°.',
    },
  ],
  chart: {
    ariaLabel: 'Section of a nautical chart with depths, depth contours, a rock, a wreck and a lighthouse',
    rock: 'submerged rock',
    wreck: 'wreck',
    lighthouse: 'lighthouse',
    isobath: 'depth contour (line of equal depth)',
    depths: 'depths in metres',
    note: 'Simplified drawing. The real charts of the Adriatic are published by the HHI (Croatian Hydrographic Institute).',
  },
  calculator: {
    title: 'Distance, speed and time calculator',
    speed: 'Speed (knots)',
    time: 'Time (minutes)',
    distance: 'Distance (nautical miles)',
    solveFor: 'Solve for',
    options: { d: 'distance', t: 'time', v: 'speed' },
    calculating: 'calculating',
    enterTwo: 'Enter the two values you know.',
    resultDistance: 'Distance: **{d}** nautical miles',
    resultTime: 'Time: **{duration}**',
    resultSpeed: 'Speed: **{v}** knots',
    stepsDistance: [
      'Basic formula: distance = speed × time. Speed is in knots (miles per hour), so time must be in hours.',
      'Minutes to hours: {t} minutes ÷ 60 = {h} hours.',
      'Distance: {v} knots × {h} hours = **{d} miles**.',
      'Quicker in your head (the rule of sixty): {v} × {t} ÷ 60 = {d} miles.',
      'In kilometres: {d} × 1.852 = {km} kilometres.',
    ],
    stepsTime: [
      'From distance = speed × time it follows that time = distance ÷ speed.',
      'Time: {d} miles ÷ {v} knots = {h} hours.',
      'Hours to minutes: {h} × 60 = {m} minutes.',
    ],
    stepsTimeSplit: 'Split into hours and minutes: {m} minutes ≈ {hh} × 60 + {mm} = **{duration}**.',
    stepsTimeRound: 'Rounded: **{duration}**.',
    stepsTimeQuick: 'Quicker in your head: {d} × 60 ÷ {v} = {m} minutes.',
    stepsSpeed: [
      'From distance = speed × time it follows that speed = distance ÷ time. Time must be in hours.',
      'Minutes to hours: {t} minutes ÷ 60 = {h} hours.',
      'Speed: {d} miles ÷ {h} hours = **{v} knots**.',
      'Quicker in your head: {d} × 60 ÷ {t} = {v} knots.',
    ],
    hours: { one: 'hour', few: 'hours', other: 'hours' },
    minutes: { one: 'minute', few: 'minutes', other: 'minutes' },
    duration: '{h} {hours} and {m} {minutes}',
    durationMinutes: '{m} {minutes}',
    caption:
      'Distance = speed × time. Rule of sixty: speed in knots × minutes ÷ 60 = miles. At 12 knots you cover 1 mile every 5 minutes.',
  },
  chartWorkLink: 'Practise chart reading, course and position on the practice charts',
  publications: {
    title: 'Nautical publications',
    // REVIEW(en): Croatian publication titles kept with English names in brackets. "Notices to Mariners" for Oglas za pomorce, "sailing directions" for Peljar.
    text: 'Alongside the chart you use the Peljar (sailing directions: description of the coast, harbours and anchorages), the Popis svjetala i signala (List of Lights and Signals) and the Oglas za pomorce (Notices to Mariners), which publishes chart corrections and temporary dangers.',
  },
};

export const compass: Messages['compass'] = {
  intro:
    'A magnetic compass does not point to true north. You need to tell two errors apart and know how to add them up.',
  direction: 'Direction of calculation',
  directions: { k2p: 'compass to true', p2k: 'true to compass' },
  inputCompass: 'Compass course (°)',
  inputTrue: 'True course (°)',
  deviation: 'Deviation (°, east +)',
  variation: 'Variation (°, east +)',
  givenK2p:
    'Given: CC (compass course) {kk}, deviation {dev}, variation {var}. From compass to chart the corrections are **added** with their sign.',
  stepsK2p: [
    'Compass → magnetic: MC (magnetic course) = CC + deviation = {kk} {devSigned} = {mkResult}',
    'Magnetic → true: TC (true course) = MC + variation = {mk} {varSigned} = {pkResult}',
    'Check in one step: TC = CC + deviation + variation = {kk} {devSigned} {varSigned} = {pk}',
  ],
  resultK2p: 'TC (true course) = {pk}',
  givenP2k:
    'Given: TC (true course) {pk} measured on the chart, variation {var}, deviation {dev}. From chart to compass the corrections are **subtracted** with their sign.',
  stepsP2k: [
    'True → magnetic: MC (magnetic course) = TC − variation = {pk} {varSigned} = {mkResult}',
    'Magnetic → compass: CC (compass course) = MC − deviation = {mk} {devSigned} = {kkResult}',
    'Check in one step: CC = TC − variation − deviation = {pk} {varSigned} {devSigned} = {kk}',
  ],
  resultP2k: 'CC (compass course) = {kk}',
  wrapAdd: '{raw} → add 360° → **{v}**',
  wrapSub: '{raw} → subtract 360° → **{v}**',
  east: '{v}° east (+)',
  west: '{v}° west (−)',
  hint: 'In the drawing each course is measured clockwise from its own north to the yellow course line: TC (true course) from true north, MC (magnetic course) from magnetic north, CC (compass course) from compass north. Easterly variation and deviation move north to the right, so the angle from that north to the course gets smaller.',
  drawing: {
    ariaLabel: 'True, magnetic and compass north and the boat’s course with angles',
    trueNorth: 'true north',
    magneticNorth: 'magnetic north',
    compassNorth: 'compass north',
    course: 'boat’s course',
    variation: 'var',
    deviation: 'dev',
  },
  captionScaled:
    'The variation and deviation angles in the drawing are enlarged about {k} times so you can tell them apart. The course is drawn in its true direction. The numbers by the arcs are exact.',
  captionExact: 'The numbers by the arcs are exact.',
  formula: {
    title: 'Formula',
    items: [
      'MC (magnetic course) = CC (compass course) + deviation',
      'TC (true course) = MC (magnetic course) + variation',
      'The other way, from chart to compass: CC (compass course) = TC (true course) − variation − deviation',
    ],
    note: 'In the Adriatic the variation today is small and easterly, a few degrees. Read the exact value and the annual change from the compass rose on the chart.',
  },
};
