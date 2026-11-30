import type { Messages } from '../messages';

export const lights: Messages['lights'] = {
  intro:
    'Noću brod prepoznaješ samo po svjetlima. Iz njihovog rasporeda znaš što je, kamo plovi i tko ima prednost.',
  arcs: {
    ariaLabel: 'Sektori svjetala motornog broda gledano odozgo',
    masthead: 'jarbolno bijelo 225°',
    starboard: 'zeleno 112,5°',
    port: 'crveno 112,5°',
    stern: 'krmeno bijelo 135°',
    note: 'Pramac je prema gore. Granica jarbolnog i krmenog svjetla je 22,5° iza poprečnice.',
    caption:
      'Sektori svjetala motornog broda u plovidbi gledano odozgo. Bočna svjetla svijetle po 112,5°, jarbolno 225°, krmeno 135°, a ukupno pokrivaju puni krug od 360°.',
  },
  table: {
    headers: ['Svjetlo', 'Boja i luk', 'Vidljivost za brodice kraće od 12 metara'],
    rows: [
      { light: 'Jarbolno (prednje)', colourArc: 'Bijelo, 225°, prema naprijed', range: '2 nautičke milje' },
      { light: 'Bočna', colourArc: 'Lijevo crveno, desno zeleno, po 112,5°', range: '1 nautička milja' },
      { light: 'Krmeno', colourArc: 'Bijelo, 135°, prema natrag', range: '2 nautičke milje' },
      { light: 'Sveokolno', colourArc: 'Jedna boja, 360°', range: '2 nautičke milje' },
    ],
  },
  cardsTitle: 'Svjetla i znakovi koje moraš znati',
  cardsNote:
    'Dodirni karticu da vidiš opis. Na karticama su nacrtana svjetla po kojima se brod prepoznaje, a par crveno-zeleno znači bočna svjetla gledana od pramca. Dnevni znak se podiže danju na mjesto gdje se najbolje vidi.',
  night: 'noć',
  day: 'dan',
  cards: {
    anchored: {
      name: 'Brod na sidru',
      text: 'Noću jedno sveokolno bijelo svjetlo (veći brod dva: prednje više). Danju crna kugla na pramcu.',
    },
    notUnderCommand: {
      name: 'Ne može manevrirati',
      text: 'Dva crvena sveokolna svjetla okomito. Ako ima vožnju kroz vodu, još i bočna i krmeno svjetlo. Danju dvije kugle.',
    },
    restricted: {
      name: 'Ograničena sposobnost manevriranja',
      text: 'Crveno-bijelo-crveno okomito. Danju kugla, romb, kugla. Na primjer brod koji polaže kabel ili jaruža.',
    },
    constrainedByDraught: {
      name: 'Ograničen gazom',
      text: 'Tri crvena sveokolna svjetla okomito uz svjetla motornog broda. Danju valjak.',
    },
    trawling: {
      name: 'Ribarski brod koji koća',
      text: 'Zeleno iznad bijelog. Pamtilica: zelena livada, bijela ovca, koćarica „pase“ dno. Danju dva stošca spojena vrhovima.',
    },
    fishing: {
      name: 'Ribarski brod (ne koća)',
      text: 'Crveno iznad bijelog, na primjer brod s plivaricom ili parangalom. Danju isti znak kao koćarica.',
    },
    aground: { name: 'Nasukan brod', text: 'Sidreno svjetlo i dva crvena okomito. Danju tri kugle okomito.' },
    pilot: {
      name: 'Peljarski brod',
      text: 'Bijelo iznad crvenog. Pamtilica: bijela kapa, crveni nos peljara. Danju zastava H.',
    },
    sailing: {
      name: 'Jedrilica pod jedrima',
      text: 'Samo bočna svjetla i krmeno, bez jarbolnog. Do 20 metara smije umjesto toga imati trobojno svjetlo na vrhu jarbola. Danju nema znaka.',
    },
    sailingUnderEngine: {
      name: 'Jedrilica na motor',
      text: 'Motorni brod: jarbolno bijelo, bočna i krmeno. Danju stožac s vrhom prema dolje, i kad su jedra podignuta.',
    },
    towingShort: {
      name: 'Tegljač, tegalj do 200 metara',
      text: 'Dva jarbolna bijela okomito, bočna, krmeno i žuto svjetlo za tegljenje iznad krmenog. Danju nema znaka.',
    },
    towingLong: {
      name: 'Tegljač, tegalj dulji od 200 metara',
      text: 'Tri jarbolna bijela okomito, bočna, krmeno i žuto iznad krmenog. Danju romb.',
    },
    towed: {
      name: 'Tegljeni brod',
      text: 'Samo bočna svjetla i krmeno. Danju romb ako je tegalj dulji od 200 metara.',
    },
    hovercraft: {
      name: 'Brod na zračnom jastuku',
      text: 'Kad plovi iznad vode: žuto bljeskajuće sveokolno svjetlo, uz jarbolno, bočna i krmeno svjetlo motornog broda. Danju nema znaka.',
    },
    diving: {
      name: 'Ronioci pod vodom',
      text: 'Brod koji podržava ronioce ima ograničenu sposobnost manevriranja. Danju kruta zastava A, bijelo-plava. Drži se podalje.',
    },
  },
  hovercraft: {
    title: 'Brod na zračnom jastuku',
    text: 'Kad plovi iznad vode (ne istiskuje vodu), uz svjetla motornog broda (jarbolno, bočna i krmeno) ima i **žuto bljeskajuće svjetlo vidljivo sa svih strana**. Žuto bljeskajuće svjetlo znači da je brod brz i da se brzo približava. Danju nema posebnog znaka.',
  },
  small: {
    title: 'Male brodice',
    items: [
      'Motorna brodica kraća od 12 metara smije umjesto jarbolnog i krmenog svjetla imati jedno sveokolno bijelo uz bočna svjetla.',
      'Motorna brodica kraća od 7 metara i sporija od 7 čvorova smije imati samo jedno sveokolno bijelo svjetlo.',
      'Jedrilica pod jedrima nikad nema jarbolno svjetlo. Čim upali motor, postaje motorni brod i pali jarbolno svjetlo, a danju ističe stožac s vrhom dolje.',
      'Čamac na vesla mora imati spremnu električnu svjetiljku s bijelim svjetlom.',
    ],
  },
  sailing: {
    title: 'Svjetla jedrilice',
    ariaLabel: 'Tri mogućnosti svjetala jedrilice pod jedrima i svjetla jedrilice na motor',
    panels: [
      ['Bočna svjetla', 'i krmeno (osnovno)'],
      ['Trobojno svjetlo na vrhu', 'jarbola, samo do 20 metara'],
      ['Može dodati crveno iznad', 'zelenog, ne uz trobojno'],
      ['Na motor: plus jarbolno', 'bijelo, danju stožac dolje'],
    ],
    caption:
      'Svi prizori su gledani od pramca. Jedrilica kraća od 7 metara, ako ne može imati svjetla, mora imati spremnu svjetiljku s bijelim svjetlom.',
  },
  towing: {
    title: 'Tegljenje',
    ariaLabel: 'Svjetla tegljača i tegljenog broda s boka i s krme te dnevni znak romb',
    masthead: ['dva jarbolna bijela', '(tri ako je tegalj', 'dulji od 200 metara)'],
    tug: ['tegljač:', 'jarbolna', 'i zeleno'],
    towed: ['tegljeni brod:', 'samo bočna', 'i krmeno'],
    astern: 's krme:',
    yellow: ['žuto svjetlo', 'za tegljenje', 'iznad krmenog'],
    closer: ['bliže je krmeno svjetlo', 'tegljenog broda'],
    daytime: ['danju, tegalj dulji', 'od 200 metara:', 'romb na tegljaču i na', 'tegljenom brodu'],
    caption:
      'Žuto svjetlo za tegljenje ima isti luk kao krmeno (135°) i stoji okomito iznad njega. Duljina tegljenja mjeri se od krme tegljača do krme tegljenog broda.',
    cards: [
      {
        title: 'Tegljač',
        text: 'Dva bijela jarbolna svjetla okomito, a tri ako je tegalj dulji od 200 metara. Uz to bočna svjetla, krmeno i žuto svjetlo za tegljenje iznad krmenog.',
      },
      {
        title: 'Tegljeni brod',
        text: 'Samo bočna i krmeno svjetlo, bez jarbolnog. Danju romb ako je tegalj dulji od 200 metara.',
      },
      {
        title: 'Guranje ispred sebe i bočno',
        text: 'Tegljač koji gura ili vuče bočno ima dva jarbolna svjetla, bočna i krmeno, ali nema žuto svjetlo za tegljenje.',
      },
      {
        title: 'Tegljenje koje ograničava manevar',
        text: 'Ako tegljač ne može skrenuti s kursa, dodaje i crveno-bijelo-crveno (danju kugla, romb, kugla).',
      },
      {
        title: 'Zvuk u magli',
        text: 'Tegljač: jedan dugi i dva kratka. Tegljeni brod s posadom odmah nakon toga: jedan dugi i tri kratka.',
      },
      {
        title: 'Na moru',
        text: 'Nikad ne prolazi između tegljača i tegljenog broda: uže može biti ispod površine i ne vidi se.',
      },
    ],
  },
  trainer: {
    title: 'Trenažer svjetala i dnevnih znakova',
    modesLabel: 'Doba dana',
    modes: { night: 'Noć', day: 'Dan', mixed: 'Miješano' },
    score: 'Točno {ok} od {all}',
    nightQuestion: 'Noću: što vidiš?',
    dayQuestion: 'Danju: koji je to brod?',
    next: 'Sljedeći brod',
    right: 'Točno.',
    wrong: 'Netočno, to je: {name}.',
    nightScene: 'Noćni prizor sa svjetlima broda',
    dayScene: 'Dnevni prizor broda s dnevnim znakovima',
    aspects: {
      ahead: 'Brod ti dolazi ravno u susret, pramcem prema tebi.',
      port: 'Vidiš mu lijevi bok (crveno): plovi s tvoje desne strane ulijevo. Ako vam se kursevi križaju, ti ustupaš put.',
      starboard: 'Vidiš mu desni bok (zeleno): plovi s tvoje lijeve strane udesno.',
      astern: 'Vidiš mu krmu: udaljava se od tebe.',
      allRound: 'Sveokolna svjetla vide se iz svakog smjera.',
    },
    extra: {
      hovercraft: 'Žuto bljeskajuće sveokolno svjetlo ima brod na zračnom jastuku kad plovi iznad vode.',
      tricolour: 'Ova jedrilica ima trobojno svjetlo na vrhu jarbola (dopušteno do 20 metara).',
      redOverGreen: 'Crveno iznad zelenog na vrhu jarbola smije imati samo jedrilica pod jedrima.',
      towAstern: 'Žuto svjetlo iznad krmenog znači da taj brod tegli. Iza njega je tegljeni brod.',
      towMasthead: '{n} jarbolna svjetla okomito znače tegljenje.',
      sailNoMasthead: 'Bez jarbolnog svjetla: to je jedrilica.',
    },
    nightVessels: {
      powerUnder50: 'Motorni brod kraći od 50 metara u plovidbi',
      powerOver50: 'Motorni brod dulji od 50 metara u plovidbi',
      sailing: 'Jedrilica pod jedrima',
      towingShort: 'Tegljač, tegalj do 200 metara',
      towingLong: 'Tegljač, tegalj dulji od 200 metara',
      anchored: 'Brod na sidru',
      nucStopped: 'Brod koji ne može manevrirati, bez vožnje',
      nucMaking: 'Brod koji ne može manevrirati, s vožnjom',
      restricted: 'Brod ograničene sposobnosti manevriranja',
      constrained: 'Brod ograničen gazom',
      trawling: 'Koćarica u ribolovu',
      fishing: 'Ribarski brod u ribolovu (ne koća)',
      aground: 'Nasukan brod',
      pilot: 'Peljarski brod na dužnosti',
      hovercraft: 'Brod na zračnom jastuku',
    },
    dayVessels: {
      anchored: {
        name: 'Brod na sidru',
        explain:
          'Jedna crna kugla na pramčanom dijelu, tamo gdje se vidi najbolje. Noću sveokolno bijelo svjetlo.',
      },
      notUnderCommand: {
        name: 'Brod koji ne može manevrirati',
        explain: 'Dvije crne kugle okomito. Noću dva crvena svjetla.',
      },
      restricted: {
        name: 'Brod ograničene sposobnosti manevriranja',
        explain: 'Kugla, romb, kugla. Noću crveno-bijelo-crveno.',
      },
      constrained: { name: 'Brod ograničen gazom', explain: 'Crni valjak. Noću tri crvena svjetla okomito.' },
      fishing: {
        name: 'Ribarski brod u ribolovu',
        explain:
          'Dva stošca spojena vrhovima. Danju je znak isti za koćaricu i ostale ribarske brodove, razlikuju se tek noću po svjetlima.',
      },
      aground: {
        name: 'Nasukan brod',
        explain: 'Tri crne kugle okomito. Noću sidreno svjetlo i dva crvena.',
      },
      sailingUnderEngine: {
        name: 'Jedrilica na motor',
        explain:
          'Jedrilica koja plovi na motor (i kad su jedra podignuta) ističe stožac s vrhom prema dolje. Pravila je smatraju motornim brodom.',
      },
      sailing: {
        name: 'Jedrilica pod jedrima',
        explain: 'Jedrilica samo pod jedrima nema dnevni znak. Ima prednost pred motornim brodom.',
      },
      diving: {
        name: 'Brod koji podržava ronioce',
        explain: 'Kruta zastava A (bijelo-plava). Ronioci su pod vodom, drži se podalje i uspori.',
      },
      pilot: {
        name: 'Peljarski brod na dužnosti',
        explain: 'Zastava H (bijelo-crvena). Noću bijelo iznad crvenog.',
      },
      power: { name: 'Motorni brod u plovidbi', explain: 'Motorni brod u plovidbi danju nema dnevni znak.' },
      towingLong: {
        name: 'Tegljenje dulje od 200 metara',
        explain:
          'Romb na tegljaču i na tegljenom brodu. Kraće tegljenje danju nema znaka. Nikad ne prolazi između njih.',
      },
    },
  },
};

export const sound: Messages['sound'] = {
  intro: 'Kratki zvuk traje oko jedne sekunde, dugi od četiri do šest sekundi. Klikni na signal da ga čuješ.',
  playNote: 'Zvukovi su ovdje skraćeni da ih brže čuješ, omjer kratkog i dugog je zadržan.',
  headers: ['Signal', 'Značenje', 'Zvuk'],
  play: 'Slušaj',
  bell: 'zvono',
  short: 'kratki',
  long: 'dugi',
  signals: {
    starboard: 'Mijenjam kurs udesno',
    port: 'Mijenjam kurs ulijevo',
    astern: 'Vozim krmom (unatrag)',
    doubt: 'Ne razumijem tvoje namjere ili sumnjam da dovoljno izbjegavaš sudar (najmanje pet kratkih)',
    bend: 'Približavam se zavoju ili mjestu gdje se ne vidi. Brod iza zavoja odgovara istim signalom.',
    overtakeStarboard: 'Uski kanal: namjeravam te prestići s tvoje desne strane',
    overtakePort: 'Uski kanal: namjeravam te prestići s tvoje lijeve strane',
    agree: 'Odgovor broda kojeg se prestiže: slažem se',
  },
  fogTitle: 'Signali u magli i smanjenoj vidljivosti',
  fogHeaders: ['Signal', 'Tko ga daje', 'Zvuk'],
  fog: {
    powerMaking: 'Motorni brod koji ima vožnju kroz vodu, najmanje svake dvije minute',
    powerStopped: 'Motorni brod u plovidbi, ali zaustavljen (bez vožnje kroz vodu), svake dvije minute',
    restricted:
      'Jedrilica, ribarski brod, brod koji ne može manevrirati, brod ograničene sposobnosti manevriranja ili ograničen gazom, brod koji tegli',
    towed: 'Tegljeni brod s posadom, odmah nakon signala tegljača',
    anchored: 'Brod na sidru: brzo zvonjenje oko pet sekundi, svake minute',
  },
  small: {
    title: 'Brodica kraća od 12 metara',
    text: 'Ne mora imati sva zvučna sredstva propisana za veće brodove, ali mora imati drugo sredstvo kojim daje učinkovit zvučni signal (sirena, zviždaljka) u razmacima ne dužim od dvije minute.',
  },
};
