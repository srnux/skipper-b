import type { Messages } from '../messages';

/** Labels on the practice charts, from the prototype chart generator (vk.py, charts.py, gen.py). */
export const chartFile: Messages['chartFile'] = {
  titles: {
    chart1: 'ÜBUNGSKARTE 1',
    chart2: 'ÜBUNGSKARTE 2',
    chart3: 'ÜBUNGSKARTE 3',
    chart4: 'ÜBUNGSKARTE 4',
  },
  subtitles: {
    chart1: 'Inseln Lastovac und Mrkan (erfundenes Gebiet)',
    chart2: 'Luka Zaton und Einfahrtskanal (erfunden)',
    chart3: 'Prolaz Vratnik (erfunden)',
    chart4: 'Rt Oštri und offene See (erfunden)',
  },
  scale: 'Maßstab etwa 1 : 50 000. Tiefen in Metern.',
  shallow: 'Blau: flaches Wasser bis 5 und bis 10 Meter',
  milesScale: '2 Seemeilen',
  notForNavigation: 'Nicht zur Navigation. Nur zum Üben erstellt.',
  // REVIEW(de): "Niedrigwasser" here stands for the Croatian chart datum (very low water), maybe "Seekartennull"?
  datums:
    'Höhen und Tiefen in Metern. Tiefen beziehen sich auf Niedrigwasser, Höhen auf mittleren Meeresspiegel.',
  east: '{v} Ost',
  north: '{v} Nord',
  mainland: 'FESTLAND',
  channel: 'KANAL',
  submarineCable: 'Seekabel',
  anchorage: 'Ankerplatz',
  wreck: 'Wrack',
  newWreck: 'neues Wrack',
  fishFarm: ['Fischzucht-', 'anlage'],
  restricted: ['Sperrgebiet', 'militärisches Übungsgebiet'],
  // REVIEW(de): "Leitlinie" for pokriveni smjer (glossary uncertain, alternative "Richtfeuerlinie" or "Deckpeilung").
  leadingLine: 'Leitlinie {deg}',
  // REVIEW(de): Croatian "Nauto" (nautophone) printed as INT 1 "Horn", which covers nautophones.
  fogSignal: 'Horn 30s 2M',
  sectors: { W: 'Weiß', R: 'Rot', G: 'Grün' },
  // REVIEW(de): international seabed abbreviations S (sand), M (mud), R (rock), G (gravel). "SM" for sand and mud follows the Croatian "PM", INT 1 may prefer "S.M" or "SM".
  seabed: { sand: 'S', mud: 'M', rock: 'R', gravel: 'G', sandMud: 'SM' },
};
