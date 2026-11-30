import type { Messages } from '../messages';

export const navigation: Messages['navigation'] = {
  intro:
    'Položaj, udaljenost i brzina. Ovo je dio u kojem povjerenstvo voli pitati da nešto izmjeriš ili izračunaš.',
  globe: {
    ariaLabel: 'Geografska širina i dužina na zemaljskoj kugli',
    equator: 'ekvator (0° širine)',
    pole: 'sjeverni pol',
    meridian: 'početni meridijan (Greenwich, 0° dužine)',
    position: 'tvoja pozicija',
    latitude: [
      'Geografska širina',
      'od 0° na ekvatoru do 90° na polu',
      'sjeverna ili južna. Jadran: oko 42° do 45,5° sjeverno.',
    ],
    longitude: [
      'Geografska dužina',
      'od 0° u Greenwichu do 180°',
      'istočna ili zapadna. Jadran: oko 13° do 19,5° istočno.',
    ],
    notation: [
      'Zapis pozicije',
      "43° 30,5' sjeverno, 16° 26,2' istočno",
      '1° = 60 minuta, 1 minuta = 60 sekundi',
    ],
  },
  cards: [
    {
      title: 'Nautička milja',
      text: '1 nautička milja = 1852 metra = jedna minuta geografske širine. Kabel je desetina milje, oko 185 metara.',
    },
    {
      title: 'Čvor',
      text: 'Jedinica brzine: jedna nautička milja na sat. Brodica koja plovi 10 čvorova za sat prijeđe 10 milja, odnosno oko 18,5 kilometara.',
    },
    {
      title: 'Mjerenje na karti',
      text: 'Udaljenost mjeri šestarom na bočnoj skali širine (lijevi ili desni rub karte), u visini mjesta gdje mjeriš. Nikad na gornjoj ili donjoj skali dužine.',
    },
    {
      title: 'Kurs i smjer',
      text: 'Izražava se u stupnjevima od 000° do 360°, od sjevera u smjeru kazaljke na satu. Istok je 090°, jug 180°, zapad 270°.',
    },
  ],
  chart: {
    ariaLabel: 'Isječak pomorske karte s dubinama, izobatama, hridi, podrtinom i svjetionikom',
    rock: 'hrid ispod površine',
    wreck: 'podrtina',
    lighthouse: 'svjetionik',
    isobath: 'izobata (linija iste dubine)',
    depths: 'dubine u metrima',
    note: 'Pojednostavljeni crtež. Prave karte za Jadran izdaje HHI (Hrvatski hidrografski institut).',
  },
  calculator: {
    title: 'Kalkulator puta, brzine i vremena',
    speed: 'Brzina (čvorovi)',
    time: 'Vrijeme (minute)',
    distance: 'Udaljenost (nautičke milje)',
    solveFor: 'Računaj',
    options: { d: 'udaljenost', t: 'vrijeme', v: 'brzinu' },
    calculating: 'računa se',
    enterTwo: 'Upiši dva poznata podatka.',
    resultDistance: 'Udaljenost: **{d}** nautičkih milja',
    resultTime: 'Vrijeme: **{duration}**',
    resultSpeed: 'Brzina: **{v}** čvorova',
    stepsDistance: [
      'Osnovna formula: put = brzina × vrijeme. Brzina je u čvorovima (milje na sat), pa vrijeme mora biti u satima.',
      'Minute u sate: {t} minuta ÷ 60 = {h} sati.',
      'Put: {v} čvorova × {h} sati = **{d} milja**.',
      'Brže napamet (pravilo šezdesetice): {v} × {t} ÷ 60 = {d} milja.',
      'U kilometrima: {d} × 1,852 = {km} kilometara.',
    ],
    stepsTime: [
      'Iz formule put = brzina × vrijeme slijedi vrijeme = put ÷ brzina.',
      'Vrijeme: {d} milja ÷ {v} čvorova = {h} sati.',
      'Sati u minute: {h} × 60 = {m} minuta.',
    ],
    stepsTimeSplit: 'Rastavi na sate i minute: {m} minuta ≈ {hh} × 60 + {mm} = **{duration}**.',
    stepsTimeRound: 'Zaokruženo: **{duration}**.',
    stepsTimeQuick: 'Brže napamet: {d} × 60 ÷ {v} = {m} minuta.',
    stepsSpeed: [
      'Iz formule put = brzina × vrijeme slijedi brzina = put ÷ vrijeme. Vrijeme mora biti u satima.',
      'Minute u sate: {t} minuta ÷ 60 = {h} sati.',
      'Brzina: {d} milja ÷ {h} sati = **{v} čvorova**.',
      'Brže napamet: {d} × 60 ÷ {t} = {v} čvorova.',
    ],
    hours: { one: 'sat', few: 'sata', other: 'sati' },
    minutes: { one: 'minuta', few: 'minute', other: 'minuta' },
    duration: '{h} {hours} i {m} {minutes}',
    durationMinutes: '{m} {minutes}',
    caption:
      'Put = brzina × vrijeme. Pravilo šezdesetice: brzina u čvorovima × minute ÷ 60 = milje. Na 12 čvorova prijeđeš 1 milju svakih 5 minuta.',
  },
  chartWorkLink: 'Vježbaj čitanje karte, kurs i poziciju na vježbovnim kartama',
  publications: {
    title: 'Nautičke publikacije',
    text: 'Uz kartu koriste se Peljar (opis obale, luka i sidrišta), Popis svjetala i signala te Oglas za pomorce, koji objavljuje promjene na kartama i privremene opasnosti.',
  },
};

export const compass: Messages['compass'] = {
  intro:
    'Magnetski kompas ne pokazuje pravi sjever. Dvije pogreške treba znati razlikovati i znati ih zbrojiti.',
  direction: 'Smjer računanja',
  directions: { k2p: 'kompasni u pravi', p2k: 'pravi u kompasni' },
  inputCompass: 'Kompasni kurs (°)',
  inputTrue: 'Pravi kurs (°)',
  deviation: 'Devijacija (°, istok +)',
  variation: 'Varijacija (°, istok +)',
  givenK2p:
    'Zadano: KK (kompasni kurs) {kk}, devijacija {dev}, varijacija {var}. Od kompasa prema karti ispravke se **dodaju** s predznakom.',
  stepsK2p: [
    'Kompas → magnetski: MK (magnetski kurs) = KK + devijacija = {kk} {devSigned} = {mkResult}',
    'Magnetski → pravi: PK (pravi kurs) = MK + varijacija = {mk} {varSigned} = {pkResult}',
    'Provjera u jednom koraku: PK = KK + devijacija + varijacija = {kk} {devSigned} {varSigned} = {pk}',
  ],
  resultK2p: 'PK (pravi kurs) = {pk}',
  givenP2k:
    'Zadano: PK (pravi kurs) {pk} izmjeren na karti, varijacija {var}, devijacija {dev}. Od karte prema kompasu ispravke se **oduzimaju** s predznakom.',
  stepsP2k: [
    'Pravi → magnetski: MK (magnetski kurs) = PK − varijacija = {pk} {varSigned} = {mkResult}',
    'Magnetski → kompas: KK (kompasni kurs) = MK − devijacija = {mk} {devSigned} = {kkResult}',
    'Provjera u jednom koraku: KK = PK − varijacija − devijacija = {pk} {varSigned} {devSigned} = {kk}',
  ],
  resultP2k: 'KK (kompasni kurs) = {kk}',
  wrapAdd: '{raw} → dodaj 360° → **{v}**',
  wrapSub: '{raw} → oduzmi 360° → **{v}**',
  east: '{v}° istočno (+)',
  west: '{v}° zapadno (−)',
  hint: 'Na crtežu se svaki kurs mjeri od svog sjevera u smjeru kazaljke na satu do žute crte kursa: PK od pravog, MK od magnetskog, KK od kompasnog sjevera. Istočna varijacija i devijacija pomiču sjever udesno, pa je kut od tog sjevera do kursa manji.',
  drawing: {
    ariaLabel: 'Pravi, magnetski i kompasni sjever i kurs broda s kutovima',
    trueNorth: 'pravi sjever',
    magneticNorth: 'magnetski sjever',
    compassNorth: 'kompasni sjever',
    course: 'kurs broda',
    variation: 'var',
    deviation: 'dev',
  },
  captionScaled:
    'Kutovi varijacije i devijacije na crtežu su povećani oko {k} puta da se razlikuju. Kurs je nacrtan u pravom smjeru. Brojevi uz lukove su točni.',
  captionExact: 'Brojevi uz lukove su točni.',
  formula: {
    title: 'Formula',
    items: [
      'MK (magnetski kurs) = KK (kompasni kurs) + devijacija',
      'PK (pravi kurs) = MK (magnetski kurs) + varijacija',
      'Obrnuto, od karte prema kompasu: KK (kompasni kurs) = PK (pravi kurs) − varijacija − devijacija',
    ],
    note: 'Na Jadranu je varijacija danas mala i istočna, nekoliko stupnjeva. Točan iznos i godišnju promjenu očitaj s ruže na karti.',
  },
};
