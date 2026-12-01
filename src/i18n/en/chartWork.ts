import type { Messages } from '../messages';

/** Topic 11 of the prototype, lines 785 to 970 and 1597 to 1672. */
export const chart: Messages['chart'] = {
  intro:
    'Chart reading, course, distance and position on four practice charts. The areas are fictional, but the charts have everything a real nautical chart has: a grid and edge scales, depths, marks, lights and a compass rose.',
  cards: [
    { title: 'Reading the chart', text: 'Title block, scale, depths, dangers, lights and abbreviations.' },
    {
      title: 'Distance',
      text: 'With dividers on the latitude scale at the side, one minute is one nautical mile.',
    },
    {
      title: 'Course and bearing',
      text: 'True course from the compass rose on the chart, then converted to compass course using variation and deviation.',
    },
    { title: 'Position', text: 'Reading the coordinates of a point and plotting given coordinates.' },
    {
      title: 'Coastal navigation',
      text: 'A position from two bearings on objects, and a dead reckoning position from course, speed and time.',
    },
  ],
  charts: {
    chart1: {
      short: 'Chart 1',
      full: 'Practice chart 1, Lastovac and Mrkan islands, scale about 1:50,000',
    },
    chart2: {
      short: 'Chart 2',
      full: 'Practice chart 2, Luka Zaton and entrance channel, scale about 1:50,000',
    },
    chart3: { short: 'Chart 3', full: 'Practice chart 3, Prolaz Vratnik, scale about 1:50,000' },
    chart4: { short: 'Chart 4', full: 'Practice chart 4, Rt Oštri and the open sea, scale about 1:50,000' },
  },
  objects: {
    named: '{place}',
    breakwaterPort: 'port breakwater',
    breakwaterStarboard: 'starboard breakwater',
    harbourLightPort: 'Harbour light, port breakwater',
    harbourLightStarboard: 'Harbour light, starboard breakwater',
    lateralPort: 'Port lateral mark',
    lateralStarboard: 'Starboard lateral mark',
    cardinalN: 'North cardinal mark',
    cardinalE: 'East cardinal mark',
    cardinalS: 'South cardinal mark',
    cardinalW: 'West cardinal mark',
    isolatedDanger: 'Isolated danger mark',
    safeWater: 'Safe water mark',
    special: 'Special mark',
    // REVIEW(en): "emergency wreck marking buoy" for oznaka nove opasnosti, glossary marks it uncertain.
    newDanger: 'Emergency wreck marking buoy',
  },
  objectWithPlace: '{place}, {object}',
  latLon: '{lat} north, {lon} east',
  header: {
    title: 'Chart title block',
    titleAlt: 'Title block of practice chart 1 with title, scale and a scale bar in nautical miles',
    titleText: [
      '**Title and scale.** The practice charts are at a scale of about 1:50,000. Croatian coastal charts for coastal passages are most often at 1:100,000, where 1 centimetre on the chart is 1 kilometre in reality. Harbour plans have a larger scale, so they show more detail.',
      '**Depths** refer to a very low water level (mean lower low water springs). The real depth is therefore almost always equal to or greater than the charted one. **Heights** of lighthouses and summits are measured from mean sea level.',
      '**The scale bar** in the title block shows nautical miles, but at the exam distance is measured with dividers on the latitude scale at the side.',
    ],
    roseAlt: "Compass rose of practice chart 1 with variation 2°20'E 2016 (6'E)",
    roseText: [
      '**The compass rose** is used to read the true course. The outer ring has degrees from 000° to 360°, and the north of the rose is true (geographic) north.',
      "Along the vertical line the **variation** is written: on practice chart 1 “2°20'E 2016 (6'E)”. This means that in 2016 the variation was 2°20' east and that it increases by 6' a year.",
      '**Positions from a satellite receiver.** The receiver works in WGS-84 (World Geodetic System 1984). Older charts were made in a different system and state how far a position from the receiver must be shifted before plotting, usually about 0.3 minutes. The practice charts have no shift.',
    ],
  },
  variationKey: {
    title: 'Variation for this year',
    text: "Between the year on the chart and {year}, {years} {yearsWord} have passed. Change: {years} × 6' = {change}' = {changeDm}. Variation for practice chart 1 in {year}: 2°20' + {changeDm} = **{result} east**. At the exam you always calculate with the current year.",
    years: { one: 'year', few: 'years', other: 'years' },
  },
  depths: {
    title: 'Depths, coastline and dangers',
    soundingsAlt: 'Section of practice chart 1 with depths, depth contours and shallow water shaded blue',
    soundingsText: [
      '**Numbers in the sea are depths in metres.** A small digit at the lower right gives tenths: 12 with a small 8 means 12.8 metres.',
      '**Depth contours** join points of equal depth (5, 10, 20, 50 metres). Water shaded blue is shallow: darker to 5 metres, lighter to 10 metres. The closer the contours, the steeper the seabed drops.',
      '**Letters in the sea** describe the seabed: S sand, M mud, R rock, G gravel. For anchoring look for S or M.',
    ],
    shoalAlt: 'Isolated 3 metre shoal with a north cardinal mark',
    shoalText: [
      '**A number inside a dashed circle** is an isolated shoal with that depth: (3) is a shoal of 3 metres. Here it is also marked with a north cardinal mark, so you pass north of it.',
      // REVIEW(en): Croatian name abbreviations stay because the names on the charts stay Croatian. Publication title kept in Croatian with an English translation.
      '**Abbreviations in names**: Rt (cape), U (uvala, cove), L (luka, harbour), Hr (hrid, rock), Plič (plićina, shoal), Gr (greben, reef). The full list of symbols is in the HHI (Croatian Hydrographic Institute) publication “Znaci i kratice na hrvatskim pomorskim kartama” (Symbols and Abbreviations on Croatian Nautical Charts, Chart 1).',
    ],
  },
  symbols: {
    title: 'Other symbols',
    items: {
      cable: {
        alt: 'Submarine cable and no anchoring area on practice chart 2',
        // REVIEW(en): "magenta" for ljubičasta (literally purple), the usual English word for this chart colour.
        text: '**Submarine cable and no anchoring.** The wavy magenta line is the cable, and crossed out anchors mean you must not anchor there.',
      },
      harbourEntry: {
        alt: 'Entrance to Luka Zaton with lateral marks, harbour lights and a leading line',
        // REVIEW(en): "leading line" for pokriveni smjer, glossary marks it uncertain.
        text: '**Harbour entrance.** Lateral marks (red to port, green to starboard when entering), harbour lights on the breakwaters and the leading line 090°: when two marks ashore are in line, one behind the other, the vessel is on the safe line.',
      },
      sectorLight: {
        alt: 'Sector light Rt Vrata with white and red sectors',
        text: '**Sector light.** Dashed lines from the lighthouse divide the sectors. While you see white, you are on the safe line through the passage. Red means you have strayed towards danger.',
      },
      fishFarm: {
        alt: 'Fish farm bounded by special marks',
        text: '**Special area.** A fish farm is bounded by special marks: yellow, with a yellow cross, yellow light.',
      },
      newDanger: {
        alt: 'Blue and yellow emergency wreck marking buoy next to a wreck',
        text: '**New danger.** A blue and yellow mark next to a wreck that is not yet shown on charts and in publications.',
      },
      restricted: {
        alt: 'Restricted area bounded by a dashed magenta line',
        text: '**Restricted area.** A dashed magenta boundary with a label, for example a military exercise area. Do not enter it.',
      },
    },
  },
  lightsOnChart: {
    title: 'Lights on the chart',
    alt: 'Rt Oštri lighthouse on practice chart 4 with its light character',
    intro:
      'A lighthouse is a star with a magenta “flame”. Next to it is the light character, for example Rt Oštri on practice chart 4:',
    example: 'Fl(3) 15s 45m 20M',
    parts: [
      'no colour letter = white',
      'Fl(3) = group of 3 flashes',
      '15s = the sequence repeats every 15 seconds',
      '45m = height of the light 45 metres',
      '20M = range 20 nautical miles',
    ],
    // REVIEW(en): "Horn" for Nauto (nautophone), the INT 1 abbreviation. Must match chartFile.fogSignal.
    fog: 'Below it reads “Horn 30s 2M”: a horn (here a nautophone), a sound signal for fog, every 30 seconds, audible up to 2 miles.',
  },
  rhythm: {
    title: 'Light character (rhythm)',
    intro:
      'Bright parts of the strip are light, dark parts are darkness. The line below shows one period. The ▶ button runs that light in the simulator below the table.',
    headers: ['Light sequence', 'Abbreviation', 'Description', 'Where you meet it'],
    play: 'Show in the simulator: {character}',
    rows: {
      fixed: {
        description: 'Fixed light: burns without interruption.',
        where: 'Harbour lights, breakwater lighting',
      },
      flash: {
        description: 'Flashing: light shorter than darkness, one flash per period.',
        where: 'Most lighthouses, for example Rt Vir Fl 5s (chart 1)',
      },
      occulting: {
        description: 'Occulting: light lasts longer than darkness.',
        where: 'Harbour and coastal lights',
      },
      isophase: {
        description: 'Isophase: light and darkness last equally long.',
        where: 'Safe water mark Iso 4s (chart 3)',
      },
      groupFlash: {
        description: 'Group flashing: in every period a group of 3 flashes, then a longer darkness.',
        where: 'Rt Oštri Fl(3) 15s (chart 4)',
      },
      quick: {
        description: 'Quick flashing: continuous, 50 to 80 per minute.',
        where: 'North cardinal mark (chart 3)',
      },
      veryQuick: {
        description: 'Very quick flashing: continuous, 80 to 160 per minute.',
        where: 'North cardinal mark (other variant)',
      },
      interruptedQuick: {
        description: 'Interrupted quick flashing: a series of quick flashes, then darkness, then again.',
        where: 'Rare, special lights',
      },
      groupOcculting: {
        // REVIEW(en): the Croatian text mentions the textbook variant "Pk 2 Gp". Replaced with the older English form "Gp Oc(2)", please confirm it is worth mentioning.
        description:
          'Group occulting: the light is interrupted twice in a row in each period. Some older publications write Gp Oc(2).',
        where: 'Coastal lights',
      },
      alternating: {
        description: 'Alternating: the light changes colour, for example white then red.',
        where: 'Lights that need to stand out, emergency wreck marking buoy (chart 3)',
      },
      morse: {
        description: 'Morse code light: the flashes form a letter. The letter K is long, short, long.',
        where: 'Safe water marks (Mo (A)), radar beacons',
      },
      longFlash: {
        description: 'Long flash: the flash lasts 2 seconds or longer.',
        where: 'South cardinal Q(6)+LFl 15s (chart 2)',
      },
    },
  },
  notation: {
    headers: ['Notation', 'Meaning', 'Example from the practice charts'],
    rows: [
      [
        'W, R, G, Y',
        'Colour: white, red, green, yellow (Bu is blue). If there is no colour next to the rhythm, the light is white.',
        'Luka Brižna harbour lights: Fl R 3s and Fl G 3s (chart 1)',
      ],
      [
        'WR',
        'Sector light: seen in different colours from different directions. The sector limits are dashed lines on the chart.',
        'Rt Vrata: Fl WR 4s 18m 8/5M, white visible 8, red 5 miles (chart 3)',
      ],
      [
        'Obscd',
        'Obscured sector: the light cannot be seen from that direction.',
        'Not on the practice charts',
      ],
      [
        'Number with s',
        'Period: time in seconds from the start of one sequence to the start of the next.',
        'Rt Kosa: Fl(2) 10s (chart 1)',
      ],
      ['Number with m', 'Height of the light above mean sea level, in metres.', 'Rt Pećina: 22m (chart 2)'],
      ['Number with M', 'Range of the light in nautical miles.', 'Rt Oštri: 20M (chart 4)'],
      [
        'Horn, Siren, Racon',
        'Horn (including the nautophone) and siren are sound signals for fog. A racon (radar beacon) shows on the radar screen as a Morse character.',
        'Rt Oštri: Horn 30s 2M (chart 4)',
      ],
    ],
  },
  lamp: {
    title: 'Light simulator',
    select: 'A light from your charts',
    fromCharts: 'Practice chart {n}',
    fromTable: 'Rhythms from the table',
    start: '0 s',
    periodLabel: '{s} s (period)',
    staticNote:
      'Your system asks for reduced motion, so the light does not flash. The strip shows the whole sequence.',
    colours: { W: 'white', R: 'red', G: 'green', Y: 'yellow', Bu: 'blue' },
    sectored: 'white and red by sector',
    alternating: '{colours} alternating',
    rhythms: {
      F: 'fixed light',
      Fl: 'flashing',
      LFl: 'long flash',
      Q: 'quick flashing',
      VQ: 'very quick flashing',
      IQ: 'interrupted quick flashing',
      Oc: 'occulting, light longer than darkness',
      Iso: 'isophase, light and darkness equal',
      Mo: 'Morse letter {letter}',
    },
    group: '{rhythm} in groups of {n}',
    plusLongFlash: 'then a long flash',
    period: 'period {n} {unit}',
    height: 'height {n} {unit}',
    range: 'range {n} {unit}',
    rangeSectored: 'range {white} white and {red} red',
    seconds: { one: 'second', few: 'seconds', other: 'seconds' },
    metres: { one: 'metre', few: 'metres', other: 'metres' },
    miles: { one: 'nautical mile', few: 'nautical miles', other: 'nautical miles' },
  },
  plotting: {
    title: 'Course on the chart, step by step',
    ariaLabel: 'Transferring a course to the compass rose with a parallel rule',
    start: 'A (departure)',
    end: 'B (destination)',
    ruler: [
      'a parallel rule (or two set squares) transfers the direction',
      'the line from A to B into the centre of the rose, without changing the angle',
    ],
    steps: [
      'Join the departure point and the destination with a straight line. Check that the line does not cross land, shoals or rocks.',
      'With a parallel rule or two set squares, transfer the direction of the line to the centre of the nearest compass rose.',
      'On the outer ring of the rose read the **true course** in the direction of travel, from A to B. Take care not to read the opposite direction (a difference of 180°).',
      'Measure the distance with dividers on the latitude scale at the side, at the height of your line.',
      'Calculate the variation for this year and convert: MC (magnetic course) = TC (true course) − variation, CC (compass course) = MC − deviation. Easterly values are subtracted when you go from chart to compass.',
      'Passage time = distance ÷ speed.',
    ],
    exampleTitle: 'Worked example on practice chart 4',
    example:
      "From Rt Oštri lighthouse ({from}) to the safe water mark south of it ({to}). True course **{pk}**, distance **{distance} nautical miles**. The chart gives the variation as 2°30'E 2012 (5'E), so the variation in {year} is {variation} east. Let the deviation on this course be 1° east. MC = {pk} − {variation} = {mkExact}, rounded {mk}. CC = {mk} − 1° = **{kk}**. At 8 knots the passage takes about {minutes} minutes.",
    deviationNote:
      'At the exam the deviation is given by the examiner or by the deviation table of the boat. Here it is made up so the example is complete.',
  },
  position: {
    title: 'Reading and plotting a position',
    cards: [
      {
        title: 'Reading',
        text: 'With a ruler draw a horizontal line from the point to the side edge of the chart and read the latitude. Then a vertical line to the top or bottom edge and read the longitude. Or with dividers: one point on the position, the other on the nearest grid line, then transfer that distance to the edge.',
      },
      {
        title: 'Plotting',
        text: 'On the side edge find the given latitude and draw a horizontal line. On the top edge find the longitude and draw a vertical one. The position is where they cross. Write the time next to the point.',
      },
      {
        title: 'Chart edge',
        text: 'The edge is divided into minutes (black and white fields) and tenths of a minute (ticks). On harbour plans the edge is often divided into seconds: 6 seconds is one tenth of a minute.',
      },
    ],
  },
  bearings: {
    title: 'Position from two bearings',
    ariaLabel: 'Position at the intersection of two bearings on lighthouses',
    lighthouse: 'lighthouse {n}',
    position: 'position',
    bearing: 'bearing {deg}',
    steps: [
      'With the compass, measure at the same time the direction (bearing) to two objects you can identify on the chart. Ideally the lines cross at an angle close to 90°.',
      'Convert the compass bearings to true: true bearing = compass bearing + deviation + variation (east plus, west minus).',
      'Through each object draw the line of the true bearing. The line runs from the object out to sea, opposite to the measured direction (bearing ± 180°).',
      'The position is at the intersection. With three bearings you get a small triangle, and the position is at its centre.',
    ],
    cards: [
      {
        title: 'Bearing and distance',
        text: 'If you know the direction and distance to one object (radar, known height), the position is on the bearing line, at that distance from the object.',
      },
      {
        title: 'Dead reckoning position',
        text: 'From the last reliable position, the course, the speed and the time elapsed you work out where you should be. Wind and current change this, so check it by observation.',
      },
    ],
  },
  workbench: {
    title: 'Workbench: practise on a real chart',
    intro:
      'Drag the chart to move it, use the mouse wheel or two fingers to zoom. A click on the chart does whatever tool is selected. The chart’s variation for this year is shown next to it.',
    keyboard:
      'With the keyboard: select the chart with Tab, the arrow keys move it, + and − zoom in and out, Enter places a point at the crosshair in the centre.',
    noScript:
      'The workbench needs JavaScript. Without it you see the chart here, and the sections above show all the symbols.',
    fullscreen: 'Expand to full screen',
    closeFullscreen: 'Close full screen',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fit: 'Whole chart',
    loading: 'Loading the chart…',
    loadError: 'The chart did not load. Refresh the page.',
    liveCursor: 'Pointer coordinates',
    chooseChart: 'Chart',
    chooseTool: 'Tool',
    viewer: '{chart}. Arrow keys move the chart, + and − zoom, Enter places a point in the centre.',
    info: "**{full}**. Variation on the chart {base} east {year} ({change}' a year), for {now}: **{variation} east**.",
    modes: {
      pos: 'Read position',
      course: 'Course and distance',
      plot: 'Plot position',
      brg: 'Two bearings',
      dr: 'Dead reckoning',
    },
    // REVIEW(en): "DR" would be usual on a chart, but "dead reckoning" written out avoids an unexplained abbreviation.
    marks: { position: 'position', start: 'start', dr: 'dead reckoning', you: 'you', exact: 'exact' },
    clear: 'Clear',
    cleared: 'Cleared.',
    pos: { prompt: 'Click anywhere on the chart to read the position.', result: 'Position: **{pos}**' },
    course: {
      deviation: 'Deviation (°, east +)',
      speed: 'Speed (knots)',
      promptA: 'Click the departure point A, then the destination B.',
      promptB: 'Now click the destination B.',
      result: 'True course **{pk}**, distance **{distance}** nautical miles ({metres} metres).',
      resultCompass:
        'MC (magnetic course) = {pk} − {variation} variation = {mk}, CC (compass course) = {mk} − {deviation}° deviation = **{kk}**.',
      resultTime: 'At {speed} knots the passage takes {duration}.',
      endpoints: 'A: {a}. B: {b}.',
    },
    plot: {
      latDeg: 'Latitude, degrees',
      latMin: 'Minutes',
      lonDeg: 'Longitude, degrees',
      lonMin: 'Minutes',
      go: 'Plot',
      prompt: 'Enter the coordinates, then plot. You can enter minutes with decimals, for example 12.5.',
      missing: 'Enter all four values.',
      outside: 'That position is outside this chart.',
      result: 'Plotted: **{pos}**',
    },
    brg: {
      bearing1: 'Bearing on object 1 (°)',
      bearing2: 'Bearing on object 2 (°)',
      deviation: 'Deviation (°, east +)',
      compass: 'I am entering compass bearings',
      go: 'Plot',
      prompt:
        'Click the first and then the second object on the chart (lighthouse, cape, summit), enter the bearings and plot.',
      second: 'Now click the second object.',
      ready: 'Enter the bearings and click Plot.',
      needObjects: 'First click two objects on the chart.',
      needBearings: 'Enter both bearings.',
      trueBearings: 'True bearings: {b1} and {b2}.',
      parallel: 'The bearings are parallel, there is no intersection.',
      behind:
        'The lines cross behind the object. Check the bearings: a bearing is the direction from the boat to the object.',
      result:
        'Position: **{pos}**. Distance from object 1: {d1} nautical miles, from object 2: {d2} nautical miles.',
    },
    dr: {
      course: 'True course (°)',
      speed: 'Speed (knots)',
      time: 'Time (minutes)',
      go: 'Calculate',
      prompt: 'Click the last reliable position, enter course, speed and time.',
      start: 'Starting position: {pos}. Click Calculate.',
      needStart: 'First click the starting position.',
      needValues: 'Enter course, speed and time.',
      result: 'Distance run {distance} nautical miles. Dead reckoning position: **{pos}**',
    },
    tasks: {
      title: 'Tasks',
      intro:
        'Choose a type of task. The task is set on the selected chart, and the pointer coordinates are hidden while you solve it.',
      types: {
        read: 'Read position',
        plot: 'Plot position',
        course: 'Course and distance',
        light: 'Light character',
        variation: 'Variation',
        compass: 'Compass course',
      },
      check: 'Check',
      next: 'New task',
      end: 'Finish',
      correct: 'Correct.',
      wrong: 'Not correct.',
      degrees: 'Degrees',
      minutes: 'Minutes',
      read: {
        prompt: 'Read the position of the marked point on {chart}. Use the edge scales of the chart.',
        latDeg: 'Latitude, degrees',
        latMin: 'Minutes',
        lonDeg: 'Longitude, degrees',
        lonMin: 'Minutes',
        result:
          "The position is {pos}. Your error: {e1}' in latitude and {e2}' in longitude (allowed {tol}').",
      },
      plot: {
        prompt: 'On {chart}, click the position **{pos}**.',
        result:
          'You are {distance} nautical miles ({metres} metres) from the given position. Allowed {tol} nautical miles.',
      },
      course: {
        prompt:
          'Find the true course and distance from **{a}** to **{b}**, as if you sailed directly (ignore whether the line crosses land). Measure on a paper chart or estimate from the grid.',
        course: 'True course (°)',
        distance: 'Distance (miles)',
        result: 'The true course is {pk}, distance {distance} nautical miles. Your course error: {error}°.',
      },
      light: {
        prompt: 'Read the character of the marked light ({name}) from the chart.',
        result: '{name}: {character}. This means: {meaning}.',
      },
      variation: {
        prompt:
          "On {chart} the variation is given as {base} east {year} ({change}'E a year). What is the variation in {now}?",
        result:
          "{now} − {year} = {years} {yearsWord} × {change}' = {total}'. {base} + {totalDm} = {variation} east.",
      },
      compass: {
        prompt:
          'On {chart} you measured the true course **{pk}**. The variation for {now} is {variation} east, and the deviation on this course is {deviation}. What compass course do you steer?',
        answer: 'Compass course (°)',
        east: '{n}° east',
        west: '{n}° west',
        result:
          'MC (magnetic course) = {pk} − {variation} = {mk}. CC (compass course) = MC − ({deviation}°) = {kk}.',
      },
    },
  },
};
