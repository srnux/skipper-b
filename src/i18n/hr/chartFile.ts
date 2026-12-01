import type { Messages } from '../messages';

/** Labels on the practice charts, from the prototype chart generator (vk.py, charts.py, gen.py). */
export const chartFile: Messages['chartFile'] = {
  titles: {
    chart1: 'VJEŽBOVNA KARTA 1',
    chart2: 'VJEŽBOVNA KARTA 2',
    chart3: 'VJEŽBOVNA KARTA 3',
    chart4: 'VJEŽBOVNA KARTA 4',
  },
  subtitles: {
    chart1: 'Otoci Lastovac i Mrkan (izmišljeno područje)',
    chart2: 'Luka Zaton i ulazni kanal (izmišljeno)',
    chart3: 'Prolaz Vratnik (izmišljeno)',
    chart4: 'Rt Oštri i otvoreno more (izmišljeno)',
  },
  scale: 'Mjerilo približno 1 : 50 000. Dubine u metrima.',
  shallow: 'Plavo: plitko more do 5 i do 10 metara',
  milesScale: '2 nautičke milje',
  notForNavigation: 'Nije za navigaciju. Izrađeno samo za vježbu.',
  datums: 'Visine i dubine u metrima. Dubine se odnose na nisku vodu, visine na srednju razinu mora.',
  east: '{v} istočno',
  north: '{v} sjeverno',
  mainland: 'KOPNO',
  channel: 'KANAL',
  submarineCable: 'podmorski kabel',
  anchorage: 'sidrište',
  wreck: 'podrtina',
  newWreck: 'nova podrtina',
  fishFarm: ['uzgajalište', 'ribe'],
  restricted: ['zabranjeno područje', 'vojno vježbalište'],
  leadingLine: 'pokriveni smjer {deg}',
  fogSignal: 'Nauto 30s 2M',
  sectors: { W: 'Bijelo', R: 'Crveno', G: 'Zeleno' },
  seabed: { sand: 'P', mud: 'M', rock: 'K', gravel: 'Š', sandMud: 'PM' },
};
