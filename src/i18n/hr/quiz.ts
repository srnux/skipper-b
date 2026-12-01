import type { Messages } from '../messages';

/**
 * Topic 16 of the prototype, the question bank Q (lines 1511 to 1560).
 * The first answer of every question is the right one. Abbreviations are
 * written out in each question that uses them, because the order is random.
 */
export const quiz: Messages['quiz'] = {
  intro:
    'Pitanja iz svih tema u slučajnom redoslijedu. Nakon odgovora vidiš objašnjenje i poveznicu na stranicu gdje se o tome uči.',
  roundSize: 'Broj pitanja u rundi',
  sizes: { ten: '10 pitanja', twenty: '20 pitanja', all: 'Sva pitanja ({n})' },
  newRound: 'Nova runda',
  score: 'Točno {ok} od {answered}, odgovoreno {answered} od {total}',
  result: 'Rezultat: {ok} od {total} ({percent} %)',
  resultNotes: {
    great: 'Odlično. Takav odgovor povjerenstvo želi čuti.',
    good: 'Dobro. Pogledaj objašnjenja kod pogrešnih odgovora i probaj još jednu rundu.',
    again: 'Vrati se na teme kod pogrešnih odgovora, pa probaj ponovo.',
  },
  showAnswer: 'Prikaži rješenje',
  rightAnswer: 'Točan odgovor',
  correct: 'Točno.',
  wrong: 'Netočno.',
  more: 'Više o tome: {page}',
  staticNote:
    'Bez JavaScripta kviz ne broji bodove, ali rješenje svakog pitanja možeš otvoriti ispod pitanja.',
  years: { one: 'godina', few: 'godine', other: 'godina' },
  questions: {
    speed200m: {
      question: 'Kojom najvećom brzinom smiješ ploviti 200 metara od obale?',
      answers: ['8 čvorova', '5 čvorova', '12 čvorova', 'Bez ograničenja'],
      explanation: 'Od 150 do 300 metara od obale najviše 8 čvorova, a bliže od 150 metara najviše 5.',
    },
    planing: {
      question: 'Od koje udaljenosti od obale smiješ glisirati?',
      answers: ['Više od 300 metara', 'Više od 150 metara', 'Više od 100 metara', 'Više od 50 metara'],
      explanation: 'Glisiranje je dopušteno tek iza 300 metara od obale, ako lokalno nije zabranjeno.',
    },
    diver: {
      question: 'Na kojoj najmanjoj udaljenosti obilaziš plutaču koja označava ronioca?',
      answers: ['50 metara', '10 metara', '25 metara', '150 metara'],
      explanation: 'Svako plovilo obilazi oznaku ronioca na najmanje 50 metara.',
    },
    headOn: {
      question: 'Dva motorna broda plove pramac u pramac. Što rade?',
      answers: ['Oba skreću udesno', 'Oba skreću ulijevo', 'Manji brod staje', 'Veći brod skreće'],
      explanation: 'Oba skreću udesno i mimoilaze se lijevim bokovima.',
    },
    redSidelight: {
      question: 'Drugom motornom brodu vidiš crveno bočno svjetlo, kursevi se križaju. Tko ustupa put?',
      answers: ['Ti', 'On', 'Onaj tko je brži', 'Onaj tko je manji'],
      explanation: 'Crveno znači da ti je s desne strane. Brod koji drugoga ima s desne strane ustupa put.',
    },
    overtakingSail: {
      question: 'Jedrilica pod jedrima prestiže tvoju motornu brodicu. Tko se drži podalje?',
      answers: ['Jedrilica', 'Tvoja brodica', 'Nitko', 'Onaj koji je bliže obali'],
      explanation: 'Brod koji prestiže uvijek se drži podalje, bez obzira na vrstu plovila.',
    },
    mastheadArc: {
      question: 'Koliki luk obzora pokriva jarbolno svjetlo?',
      answers: ['225°', '112,5°', '135°', '360°'],
      explanation: 'Jarbolno 225°, bočna po 112,5°, krmeno 135°.',
    },
    twoRed: {
      question: 'Noću vidiš dva crvena svjetla okomito. Što je to?',
      answers: ['Brod koji ne može manevrirati', 'Brod na sidru', 'Peljarski brod', 'Koćarica'],
      explanation: 'Dva crvena sveokolna svjetla označavaju brod koji ne može manevrirati.',
    },
    greenOverWhite: {
      question: 'Zeleno svjetlo iznad bijelog označava:',
      answers: ['Koćaricu u ribolovu', 'Peljarski brod', 'Brod ograničen gazom', 'Jedrilicu'],
      explanation: 'Zeleno iznad bijelog je koćarica. Crveno iznad bijelog je ribarski brod koji ne koća.',
    },
    anchorShape: {
      question: 'Koji dnevni znak ističe brod na sidru?',
      answers: ['Crnu kuglu', 'Stožac vrhom dolje', 'Valjak', 'Dvije kugle'],
      explanation: 'Brod na sidru danju ističe jednu crnu kuglu na pramcu.',
    },
    motorSailingShape: {
      question: 'Jedrilica plovi na motor. Što danju ističe?',
      answers: ['Stožac vrhom prema dolje', 'Crnu kuglu', 'Zastavu A', 'Ništa'],
      explanation: 'Jedrilica na motor je motorni brod i danju ističe stožac s vrhom prema dolje.',
    },
    threeShort: {
      question: 'Što znače tri kratka zvuka?',
      answers: ['Vozim krmom', 'Skrećem udesno', 'Skrećem ulijevo', 'Ne razumijem vaše namjere'],
      explanation: 'Jedan kratki udesno, dva ulijevo, tri vožnja krmom.',
    },
    fogUnderway: {
      question: 'Koji zvučni signal u magli daje motorni brod s vožnjom kroz vodu?',
      answers: [
        'Jedan dugi svake dvije minute',
        'Dva duga svake dvije minute',
        'Pet kratkih',
        'Zvono svake minute',
      ],
      explanation: 'Jedan dugi zvuk najmanje svake dvije minute. Dva duga daje zaustavljeni motorni brod.',
    },
    redMarks: {
      question: 'Ulaziš u luku. S koje strane ostavljaš crvene oznake?',
      answers: ['S lijeve', 'S desne', 'Svejedno', 'Prolaziš između dvije crvene'],
      explanation:
        'U sustavu IALA A (Međunarodno udruženje svjetioničarskih službi, regija A) ulazeći u luku crveno je lijevo, zeleno desno.',
    },
    northCardinal: {
      question: 'Vidiš kardinalnu oznaku: crno iznad žutog, oba stošca gore. Kuda prolaziš?',
      answers: ['Sjeverno od nje', 'Južno od nje', 'Istočno od nje', 'Bilo kuda'],
      explanation: 'To je sjeverna kardinalna oznaka, sigurna voda je sjeverno.',
    },
    isolatedDanger: {
      question: 'Oznaka crna s crvenim pojasom i dvije crne kugle označava:',
      answers: ['Osamljenu opasnost', 'Sigurnu vodu', 'Posebno područje', 'Novu opasnost'],
      explanation: 'Oznaka osamljene opasnosti stoji na samoj opasnosti, oko nje je plovna voda.',
    },
    specialMark: {
      question: 'Žuta oznaka sa žutim križem X je:',
      answers: ['Posebna oznaka', 'Lateralna desna', 'Kardinalna zapadna', 'Sigurna voda'],
      explanation: 'Posebna oznaka označava kupalište, uzgajalište, cjevovod i slična područja.',
    },
    nauticalMile: {
      question: 'Koliko metara ima jedna nautička milja?',
      answers: ['1852', '1609', '1000', '1500'],
      explanation:
        'Nautička milja je 1852 metra, odnosno jedna minuta geografske širine. 1609 metara je kopnena milja.',
    },
    measureDistance: {
      question: 'Gdje na karti mjeriš udaljenost?',
      answers: [
        'Na bočnoj skali širine',
        'Na gornjoj skali dužine',
        'Na donjoj skali dužine',
        'Ravnalom u centimetrima',
      ],
      explanation: 'Na skali geografske širine, u visini mjesta gdje mjeriš.',
    },
    distance12kn: {
      question: 'Ploviš 12 čvorova. Koliko prijeđeš za 30 minuta?',
      answers: ['6 nautičkih milja', '12 nautičkih milja', '3 nautičke milje', '24 nautičke milje'],
      explanation: '12 × 30 ÷ 60 = 6 nautičkih milja.',
    },
    compassToTrue: {
      question: 'Kompasni kurs je 090°, devijacija +2°, varijacija +3°. Koliki je pravi kurs?',
      answers: ['095°', '085°', '091°', '089°'],
      explanation: 'MK (magnetski kurs) = 090 + 2 = 092°, PK (pravi kurs) = 092 + 3 = 095°.',
    },
    deviation: {
      question: 'Što je devijacija?',
      answers: [
        'Pogreška kompasa zbog željeza i struje na brodu',
        'Razlika pravog i magnetskog sjevera',
        'Zanošenje broda zbog vjetra',
        'Pogreška karte',
      ],
      explanation: 'Razlika pravog i magnetskog sjevera je varijacija (deklinacija).',
    },
    bura: {
      question: 'Koji vjetar puše na mahove s kopna, sa sjeveroistoka?',
      answers: ['Bura', 'Jugo', 'Maestral', 'Lebić'],
      explanation: 'Bura puše sa sjeveroistoka s refulima, uz vedro i hladno vrijeme.',
    },
    maestral: {
      question: 'Koji je vjetar znak lijepog ljetnog vremena?',
      answers: ['Maestral', 'Jugo', 'Lebić', 'Levant'],
      explanation: 'Maestral je dnevni ljetni vjetar sa sjeverozapada uz stabilno vrijeme.',
    },
    jugo: {
      question: 'Što najčešće najavljuje jugo?',
      answers: [
        'Pad tlaka i sparina',
        'Rast tlaka i hladnoća',
        'Oblak kapa na Velebitu',
        'Vrlo dobra vidljivost',
      ],
      explanation:
        'Jugo dolazi s padom tlaka, sparinom i mutnim horizontom. Kapa na Velebitu najavljuje buru.',
    },
    sinking: {
      question: 'Koji poziv koristiš kad brodica tone?',
      answers: ['MAYDAY', 'PAN-PAN', 'SÉCURITÉ', 'Prijem'],
      explanation: 'MAYDAY je poziv u pomoć kod neposredne opasnosti za život ili brodicu.',
    },
    channel16: {
      question: 'Na kojem se VHF (vrlo visoka frekvencija) kanalu govorom šalje poziv u pomoć?',
      answers: ['16', '70', '9', '72'],
      explanation: 'Kanal 16. Kanal 70 služi za DSC (digitalni selektivni poziv) i nije za govor.',
    },
    searchAndRescue: {
      question: 'Koji je broj Nacionalne središnjice za traganje i spašavanje na moru?',
      answers: ['195', '192', '194', '1987'],
      explanation: '195 je broj središnjice u Rijeci. Općenito vrijedi i 112.',
    },
    overboard: {
      question: 'Čovjek je pao s desnog boka. Prvo što radiš?',
      answers: [
        'Vičeš i bacaš kolut, okrećeš krmu od njega',
        'Daješ punu brzinu naprijed',
        'Odmah skačeš za njim',
        'Gasiš svjetla',
      ],
      explanation: 'Uzbuna, kolut, promatrač koji ga ne pušta iz vida, krma i vijak dalje od čovjeka.',
    },
    anchorChain: {
      question: 'Koliko lanca izdaješ kod sidrenja?',
      answers: ['3 do 5 puta dubine', 'Koliko je dubina', '2 puta dubine', 'Uvijek 10 metara'],
      explanation: 'Lanca 3 do 5 puta dubine, konopa 5 do 7 puta, a u jakom vjetru još više.',
    },
    coolingWater: {
      question: 'Iz motora hlađenog morem ne izlazi kontrolni mlaz vode. Što radiš?',
      answers: [
        'Odmah gasiš motor i provjeravaš usis',
        'Dodaješ gas',
        'Ploviš dalje do luke',
        'Dolijevaš ulje',
      ],
      explanation: 'Bez hlađenja motor se pregrijava. Provjeri usis (vrećica, alge) i rotor pumpe.',
    },
    petrolVapour: {
      question: 'Zašto se prije paljenja prozračuje benzinski motorni prostor?',
      answers: [
        'Benzinske pare su teže od zraka i mogu eksplodirati',
        'Da se motor ohladi',
        'Zbog vlage',
        'Nije potrebno',
      ],
      explanation: 'Pare se skupljaju na dnu brodice, jedna iskra može izazvati eksploziju.',
    },
    lightRange: {
      question: 'Na karti piše „B Bl(2) 10s 25m 10M“. Što je 10M?',
      answers: [
        'Domet svjetla 10 nautičkih milja',
        'Visina 10 metara',
        'Period 10 sekundi',
        'Dubina 10 metara',
      ],
      explanation: 'M je domet u nautičkim miljama. Visina je 25m, a period 10s.',
    },
    soundingTenths: {
      question: 'Dubina na karti napisana kao 18 s malim 3 dolje desno znači:',
      answers: ['18,3 metra', '18 metara, dno kamen', '183 metra', '18 metara ili 3 hvata'],
      explanation: 'Mali broj su desetinke metra.',
    },
    chartDatum: {
      question: 'Na koju se razinu odnose dubine na hrvatskim kartama?',
      answers: [
        'Srednja razina nižih niskih voda živih morskih mijena',
        'Srednja razina mora',
        'Najviša visoka voda',
        'Razina u trenutku mjerenja',
      ],
      explanation: 'Vrlo niska voda, pa je stvarna dubina obično jednaka ili veća od upisane.',
    },
    obscuredSector: {
      question: 'Što na karti znači „Pot“ uz luk oko svjetionika?',
      answers: [
        'Potamnjeni sektor u kojem se svjetlo ne vidi',
        'Pojačano svjetlo',
        'Pristanište',
        'Potopljena podrtina',
      ],
      explanation: 'Pot je potamnjeni sektor.',
    },
    variationYear: {
      question: "Na karti piše varijacija 1°10'E 1991 (3'E). Kolika je u {year}. godini?",
      answers: ['{result} istočno', '{oneYear} istočno', '{base} istočno', '{double} istočno'],
      explanation: "{years} {yearsWord} × 3' = {change}' = {changeDm}, zbrojeno s 1°10' daje {result}.",
    },
    trueToCompass: {
      question: 'Pravi kurs je 120°, varijacija 3° istočno, devijacija 2° istočno. Kompasni kurs je:',
      answers: ['115°', '125°', '121°', '119°'],
      explanation: 'KK (kompasni kurs) = 120 − 3 − 2 = 115°.',
    },
    satelliteShift: {
      question:
        'Na karti piše da pozicije sa satelitskog uređaja treba pomaknuti 0,29 minute istočno. Što radiš prije ucrtavanja?',
      answers: [
        'Dužinu s uređaja povećam za 0,29 minute',
        'Dužinu smanjim za 0,29 minute',
        'Ništa, pozicija s uređaja je uvijek točna na karti',
        'Širinu povećam za 0,29 minute',
      ],
      explanation:
        'Napomena na karti kaže koliko i u kojem smjeru pomaknuti poziciju dobivenu satelitskim sustavom, jer je karta izrađena u drugom geodetskom sustavu.',
    },
    bearingLine: {
      question: 'Ucrtavaš poziciju iz azimuta na svjetionik. Kako crtaš crtu?',
      answers: [
        'Kroz svjetionik, u smjeru pravog azimuta, prema moru (azimut ± 180°)',
        'Od broda u bilo kojem smjeru',
        'Okomito na obalu',
        'Kompasnim azimutom bez preračuna',
      ],
      explanation: 'Kompasni azimut se prvo preračuna u pravi, a crta ide kroz objekt.',
    },
    airCushion: {
      question:
        'Noću vidiš jarbolno bijelo, bočna svjetla i iznad njih žuto svjetlo koje bljeska. Što je to?',
      answers: [
        'Brod na zračnom jastuku koji plovi iznad vode',
        'Tegljač',
        'Brod na sidru',
        'Posebna oznaka',
      ],
      explanation:
        'Žuto bljeskajuće sveokolno svjetlo ima brod na zračnom jastuku kad ne istiskuje vodu. Žuto svjetlo za tegljenje ne bljeska i vidi se samo s krme.',
    },
    bottomSand: {
      question: 'Slovo P u moru na karti označava:',
      answers: ['Pijesak na dnu', 'Plićinu', 'Pristanište', 'Peljara'],
      explanation: 'Slova opisuju dno: P pijesak, M mulj, K kamen, Š šljunak.',
    },
    towing: {
      question: 'Noću vidiš dva bijela jarbolna svjetla okomito, a s krme žuto iznad bijelog. Što je to?',
      answers: ['Tegljač koji tegli', 'Brod na sidru', 'Peljarski brod', 'Jedrilica na motor'],
      explanation:
        'Žuto svjetlo za tegljenje stoji iznad krmenog. Dva jarbolna okomito znače tegalj do 200 metara.',
    },
    towedLights: {
      question: 'Koja svjetla ima tegljeni brod?',
      answers: [
        'Bočna i krmeno',
        'Jarbolno, bočna i krmeno',
        'Samo sveokolno bijelo',
        'Crveno iznad bijelog',
      ],
      explanation: 'Tegljeni brod nema jarbolno svjetlo, samo bočna i krmeno.',
    },
    towShape: {
      question: 'Koji dnevni znak imaju tegljač i tegljeni brod kad je tegalj dulji od 200 metara?',
      answers: ['Romb', 'Kugla', 'Valjak', 'Stožac vrhom dolje'],
      explanation: 'Romb na oba broda.',
    },
    sailingLights: {
      question: 'Jedrilica pod jedrima noću ima:',
      answers: [
        'Bočna svjetla i krmeno, bez jarbolnog',
        'Jarbolno, bočna i krmeno',
        'Samo jarbolno',
        'Dva crvena okomito',
      ],
      explanation:
        'Jarbolno svjetlo ima tek kad plovi na motor. Do 20 metara smije umjesto toga imati trobojno svjetlo na vrhu jarbola.',
    },
    sameTack: {
      question: 'Dvije jedrilice plove s vjetrom s iste strane. Koja ustupa put?',
      answers: ['Privjetrinska (bliža vjetru)', 'Zavjetrinska', 'Veća', 'Ona koja je s desne strane'],
      explanation:
        'Pri istim uzdama privjetrinska ustupa zavjetrinskoj. Pri različitim uzdama ustupa ona s vjetrom s lijeve strane.',
    },
    categoryB: {
      question: 'Do koliko bruto tona smiješ upravljati s uvjerenjem kategorije B?',
      answers: ['30', '15', '50', '100'],
      explanation: 'Kategorija B: brodice i jahte za osobne potrebe do 30 bruto tona.',
    },
    killCord: {
      question: 'Kod koje brzine voditelj mora nositi sigurnosnu narukvicu?',
      answers: ['Više od 20 čvorova', 'Više od 8 čvorova', 'Više od 5 čvorova', 'Uvijek'],
      explanation:
        'Kod brzine veće od 20 čvorova voditelj nosi sigurnosnu narukvicu (prekidač motora), a osobe na otvorenom dijelu prsluke.',
    },
  },
};
