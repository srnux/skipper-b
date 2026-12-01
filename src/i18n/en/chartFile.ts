import type { Messages } from '../messages';

/** Labels on the practice charts, from the prototype chart generator (vk.py, charts.py, gen.py). */
export const chartFile: Messages['chartFile'] = {
  titles: {
    chart1: 'PRACTICE CHART 1',
    chart2: 'PRACTICE CHART 2',
    chart3: 'PRACTICE CHART 3',
    chart4: 'PRACTICE CHART 4',
  },
  subtitles: {
    chart1: 'Lastovac and Mrkan islands (fictional area)',
    chart2: 'Luka Zaton and entrance channel (fictional)',
    chart3: 'Prolaz Vratnik (fictional)',
    chart4: 'Rt Oštri and the open sea (fictional)',
  },
  scale: 'Scale about 1:50,000. Depths in metres.',
  shallow: 'Blue: shallow water to 5 and to 10 metres',
  milesScale: '2 nautical miles',
  notForNavigation: 'Not for navigation. Made for practice only.',
  datums: 'Heights and depths in metres. Depths refer to low water, heights to mean sea level.',
  east: '{v} east',
  north: '{v} north',
  mainland: 'MAINLAND',
  channel: 'CHANNEL',
  submarineCable: 'submarine cable',
  anchorage: 'anchorage',
  wreck: 'wreck',
  newWreck: 'new wreck',
  fishFarm: ['fish', 'farm'],
  restricted: ['restricted area', 'military exercise area'],
  // REVIEW(en): "leading line" for pokriveni smjer, glossary marks it uncertain.
  leadingLine: 'leading line {deg}',
  // REVIEW(en): "Horn 30s 2M" for Nauto 30s 2M. INT 1 writes a nautophone as Horn. A range is not usually printed for fog signals on English charts, kept because the Croatian chart has it.
  fogSignal: 'Horn 30s 2M',
  // REVIEW(en): international charts usually label sectors with the letters W, R, G. Full words kept as in the Croatian chart.
  sectors: { W: 'White', R: 'Red', G: 'Green' },
  // REVIEW(en): INT 1 seabed letters S sand, M mud, R rock, G gravel. "SM" for sand and mud as requested, INT 1 would also allow "S.M".
  seabed: { sand: 'S', mud: 'M', rock: 'R', gravel: 'G', sandMud: 'SM' },
};
