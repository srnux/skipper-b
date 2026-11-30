import type { Messages } from '../messages';

export const buoyage: Messages['buoyage'] = {
  intro:
    'Europa i Jadran koriste sustav IALA A (Međunarodno udruženje za pomorska navigacijska pomagala i svjetionike, regija A). Plutače i stupovi pokazuju gdje je sigurna voda, a gdje opasnost.',
  harbour: {
    ariaLabel: 'Ulazak u luku: crvene oznake lijevo, zelene desno',
    harbour: 'luka',
    port: 'lijeva strana: crveno, valjak',
    starboard: 'desna strana: zeleno, stožac',
    caption:
      'Smjer oznaka određen je dolaskom s mora prema luci. Pri izlasku iz luke crvene su ti s desne strane.',
  },
  cardinal: {
    title: 'Kardinalne oznake: stošci pokazuju gdje je crno',
    items: [
      'Sjeverna: oba stošca prema gore, crno iznad žutog. Sigurna voda je sjeverno od oznake.',
      'Južna: oba stošca prema dolje, žuto iznad crnog. Prođi južno.',
      'Istočna: stošci spojeni bazama (romb), crno-žuto-crno. Prođi istočno.',
      'Zapadna: stošci spojeni vrhovima (pješčani sat), žuto-crno-žuto. Prođi zapadno.',
      'Svjetlo je uvijek bijelo, kratki (K Bl) ili vrlo kratki (VK Bl) bljeskovi. Broj bljeskova odgovara satu: istok K Bl (3), jug K Bl (6) i jedan D Bl (dugi bljesak), zapad K Bl (9), sjever neprekidno.',
    ],
  },
  cardsTitle: 'Sve oznake na karticama',
  legend:
    'Oznake svjetala na karticama: B (bijelo), C (crveno), Z (zeleno), Ž (žuto), P (plavo), Bl (bljesak), K Bl (kratki bljeskovi), VK Bl (vrlo kratki bljeskovi), D Bl (dugi bljesak), Izo (izofazno), Pk (svjetlo s prekidima), Mo (Morseov znak), Pm (promjenjivo, boje se izmjenjuju). Broj u zagradi je broj bljeskova u skupini, s su sekunde trajanja cijelog ciklusa.',
  lightRule: 'Svjetlo',
  lightExample: 'Primjer svjetla',
  marks: {
    lateralPort: {
      name: 'Lateralna lijeva',
      description:
        'Crvena, vršna oznaka valjak. Ulazeći u luku ostavljaš je s lijeve strane. Svjetlo crveno.',
    },
    lateralStarboard: {
      name: 'Lateralna desna',
      description:
        'Zelena, vršna oznaka stožac vrhom gore. Ulazeći u luku ostavljaš je s desne strane. Svjetlo zeleno.',
    },
    cardinalNorth: {
      name: 'Sjeverna kardinalna',
      description:
        'Crno iznad žutog, stošci gore. Prođi sjeverno. Svjetlo bijelo, neprekidno brzo bljeskanje.',
    },
    cardinalEast: {
      name: 'Istočna kardinalna',
      description: 'Crno-žuto-crno, stošci spojeni bazama. Prođi istočno. Svjetlo: 3 bljeska.',
    },
    cardinalSouth: {
      name: 'Južna kardinalna',
      description: 'Žuto iznad crnog, stošci dolje. Prođi južno. Svjetlo: 6 bljeskova i jedan dugi.',
    },
    cardinalWest: {
      name: 'Zapadna kardinalna',
      description: 'Žuto-crno-žuto, stošci spojeni vrhovima. Prođi zapadno. Svjetlo: 9 bljeskova.',
    },
    isolatedDanger: {
      name: 'Osamljena opasnost',
      description:
        'Crna s crvenim pojasom, dvije crne kugle. Postavljena na samu opasnost, oko nje je plovna voda. Svjetlo bijelo, skupina od 2 bljeska.',
    },
    safeWater: {
      name: 'Sigurna voda',
      description:
        'Crveno-bijele okomite pruge, crvena kugla. Oko oznake je plovna voda, često označava sredinu kanala ili prilaz. Svjetlo bijelo, izofazno, s prekidima, dugi bljesak ili Morse A.',
    },
    special: {
      name: 'Posebna oznaka',
      description:
        'Žuta, žuti križ X. Označava posebno područje: kupalište, uzgajalište, cjevovod, vojno vježbalište. Svjetlo žuto.',
    },
    emergencyWreck: {
      name: 'Nova opasnost',
      description:
        'Plavo-žute okomite pruge, žuti uspravni križ. Nova podrtina ili opasnost još nije na kartama. Svjetlo naizmjenično plavo i žuto.',
    },
  },
};
