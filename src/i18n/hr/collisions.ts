import type { Messages } from '../messages';

export const collisions: Messages['collisions'] = {
  intro:
    'Pravila COLREG (Međunarodna pravila o izbjegavanju sudara na moru) vrijede na cijelom moru. Na ispitu gotovo uvijek dobiješ pitanje „tko ima prednost“.',
  basics: {
    title: 'Tri osnovne situacije između dva motorna broda',
    headOn: {
      tab: 'Pramac u pramac',
      ariaLabel: 'Dva broda plove jedan prema drugom, oba skreću desno i mimoilaze se lijevim bokovima',
      boatA: 'brod A',
      boatB: 'brod B',
      note: 'Oba skreću udesno i mimoilaze se lijevim bokovima (crveno uz crveno).',
    },
    crossing: {
      tab: 'Križanje kurseva',
      ariaLabel:
        'Brod A vidi brod B sa svoje desne strane i mora ustupiti put skretanjem udesno iza krme broda B',
      giveWay: 'brod A ustupa put',
      standOn: ['brod B zadržava', 'kurs i brzinu'],
      seesRed: 'A vidi crveno svjetlo broda B',
    },
    overtaking: {
      tab: 'Prestizanje',
      ariaLabel:
        'Brod koji prestiže dolazi iz krmenog sektora i mora se držati podalje bez obzira na to s koje strane prestiže',
      overtaken: 'prestizani brod',
      overtaking: 'brod koji prestiže',
      sector: 'krmeni sektor: 22,5° iza poprečnice na svaku stranu',
      note: 'Tko prestiže uvijek se drži podalje, čak i ako je jedrilica.',
    },
  },
  redGreen: {
    title: 'Pravilo crveno i zeleno',
    text: 'Ako drugom brodu vidiš crveno bočno svjetlo (lijevi bok), on ti je s desne strane i ti ustupaš put. Ako mu vidiš zeleno, ti zadržavaš kurs i brzinu. Kratko: crveno, stani i propusti, zeleno, nastavi oprezno.',
  },
  priority: {
    title: 'Redoslijed prednosti',
    intro: 'Brod niže na popisu ustupa put brodu višem na popisu, osim kod prestizanja i u uskim kanalima.',
    headers: ['Prednost', 'Plovilo', 'Primjer'],
    rows: {
      notUnderCommand: { vessel: 'Brod koji ne može manevrirati', example: 'Kvar kormila ili motora' },
      restrictedManoeuvre: {
        vessel: 'Brod ograničene sposobnosti manevriranja',
        example: 'Polaganje kabela, jaružanje, ronilački radovi',
      },
      constrainedByDraught: {
        vessel: 'Brod ograničen gazom',
        example: 'Veliki brod koji ne može izaći iz dubokog kanala',
      },
      fishing: { vessel: 'Ribarski brod u ribolovu', example: 'Koćarica ili brod s mrežama' },
      sailing: { vessel: 'Jedrilica pod jedrima', example: 'Jedrilica bez upaljenog motora' },
      power: { vessel: 'Motorni brod', example: 'Tvoja motorna brodica, a i jedrilica koja plovi na motor' },
    },
  },
  examples: {
    title: 'Primjeri: tko prolazi prvi?',
    askedNote:
      'Na ispitu su pitali tri para: dva motorna broda, jedrilica i motorni brod, ribarski brod i jedrilica.',
    intro:
      'Odaberi situaciju, odluči koji brod prolazi prvi, pa provjeri. Rješenje pokazuje redoslijed, tko ustupa put i kako. Kad je u igri više od dva broda, pravilo se primjenjuje na svaki par posebno.',
    legend:
      'Klikni brod koji prolazi prvi, pa sljedećeg. Svaki točno odabran brod krene i ostavi trag: zeleni za brod s prednošću, ljubičasti za brodove koji ustupaju put, crveni za brod koji krši pravila. Isprekidano je planirani kurs.',
    chooseScenario: 'Odaberi situaciju',
    textbook: 'iz udžbenika',
    firstPrompt: 'Klikni brodove redom kojim prolaze: tko prolazi prvi?',
    nextPrompt: 'Tko prolazi sljedeći?',
    allPassed: 'Svi su prošli.',
    notYet: 'Brod {label} još nije na redu.',
    defaultHint: 'Pogledaj tko je kome s desne strane i tko je viši na ljestvici prednosti.',
    restart: 'Ispočetka',
    showSolution: 'Pokaži cijelo rješenje',
    boat: 'Brod {label}',
    doneClean: 'Točan redoslijed iz prve!',
    doneWithErrors: {
      one: 'Gotovo, uz {n} pogrešan klik.',
      few: 'Gotovo, uz {n} pogrešna klika.',
      other: 'Gotovo, uz {n} pogrešnih klikova.',
    },
    allSolutions: 'Sve situacije s rješenjima',
    kinds: {
      power: 'motorni',
      sailing: 'jedrilica',
      fishing: 'ribar',
      notUnderCommand: 'ne može manevrirati',
      large: 'veliki brod',
    },
    channel: 'označeni kanal',
    port: { shore: 'obala, luka', basin: 'lučki bazen', sea: 'otvoreno more', breakwater: 'lukobran' },
    scenarios: {
      threePower: {
        title: 'Tri motorna broda',
        question: 'Tri motorna broda kreću se prema istoj točki. Koji prolazi prvi?',
        why: [
          'A nema nikoga s desne strane: B i C su mu s lijeve. Zadržava kurs i brzinu.',
          'B je imao A s desne strane i čekao ga je. C mu je s lijeve strane, pa sad prolazi B.',
          'C je imao i A i B s desne strane, pa prolazi zadnji.',
        ],
        answerTitle: 'Pravilo desnog: A prolazi prvi, zatim B, a C zadnji',
        answer: [
          'A nema nikoga s desne strane. B i C su mu s lijeve strane, pa A zadržava kurs i brzinu.',
          'B ima A s desne strane i ustupa mu put skretanjem udesno, iza krme broda A. C mu je s lijeve strane, pa B ima prednost pred C.',
          'C ima i A i B s desne strane i ustupa put obojici: skreće udesno ili smanjuje brzinu dok ne prođu.',
          'Kad imaš više brodova, za svaki par pitaj: „Je li mi s desne strane?“ Prvi prolazi onaj kojemu nitko nije s desne strane.',
        ],
      },
      sailingTwoPower: {
        title: 'Jedrilica i dva motorna',
        question: 'Jedrilica i dva motorna broda. Koji brod prolazi prvi?',
        why: [
          'Jedrilica pod jedrima ima prednost pred oba motorna broda.',
          'Između dva motorna broda: B je brodu C s desne strane, pa B prolazi prije C. Skreće udesno, iza krme jedrilice.',
          'C je ustupio put i jedrilici i brodu B. Sad prolazi zadnji.',
        ],
        answerTitle: 'Jedrilica ima prednost, a onda „desni“',
        answer: [
          'A je jedrilica pod jedrima i oba motorna broda joj ustupaju put. A zadržava kurs i brzinu.',
          'Između dva motorna broda vrijedi pravilo desnog: B je brodu C s desne strane, pa B prolazi prije C.',
          'B skreće udesno i prolazi iza krme jedrilice.',
          'C ustupa i jedrilici i brodu B: smanjuje brzinu ili stane dok oba ne prođu.',
        ],
        trackLabels: { C: 'uspori, prolazi zadnji' },
      },
      sailingFromPort: {
        title: 'Jedrilica s lijeve strane',
        question:
          'Jedrilica ti dolazi s lijeve strane. Tvoj motorni brod (A) ide prema sjeveru. Tko prolazi prvi?',
        why: [
          'Jedrilica ima prednost pred motornim brodom, s koje god strane dolazila.',
          'A je skrenuo udesno i prošao iza krme jedrilice.',
        ],
        answerTitle: 'B (jedrilica) prolazi prva',
        answer: [
          'Pravilo desnog vrijedi samo između dva broda iste vrste. Motorni brod uvijek ustupa put jedrilici pod jedrima, s koje god strane dolazila.',
          'A skreće udesno i prolazi iza krme jedrilice. Nikad ne prelazi ispred njezinog pramca.',
        ],
      },
      fishing: {
        title: 'Ribarski brod u ribolovu',
        question: 'Ribarski brod koji koća, motorni brod i jedrilica. Tko prolazi prvi?',
        why: [
          'Ribarski brod u ribolovu ima prednost i pred jedrilicom i pred motornim brodom.',
          'Jedrilica (C) ustupa ribaru, ali ima prednost pred motornim brodom.',
          'Motorni brod (B) ustupa i ribaru i jedrilici, pa prolazi zadnji.',
        ],
        answerTitle: 'A (ribarski brod u ribolovu) prolazi prvi',
        answer: [
          'Ribarski brod u ribolovu (koća ili mreže) teško manevrira. Ustupaju mu i motorni brod i jedrilica.',
          'B (motorni) skreće udesno, dalje od ribara i njegovih mreža. Koćarica vuče mrežu daleko iza krme, pa nikad ne prolazi blizu njezine krme.',
          'C (jedrilica) ima prednost pred motornim brodom, ali ribaru ustupa i ona.',
        ],
      },
      notUnderCommand: {
        title: 'Brod koji ne može manevrirati',
        question: 'Brod s kvarom kormila (dvije crne kugle), jedrilica i motorni brod. Tko prolazi prvi?',
        why: [
          'Brod koji ne može manevrirati je na vrhu ljestvice prednosti.',
          'Jedrilica (B) ima prednost pred motornim brodom.',
          'Motorni brod (C) prolazi zadnji.',
        ],
        answerTitle: 'A (ne može manevrirati) prolazi prvi',
        answer: [
          'Brod koji ne može manevrirati je na vrhu ljestvice prednosti. Ustupaju mu svi.',
          'B (jedrilica) skreće udesno i prolazi iza njegove krme. C (motorni) usporava i čeka da prođe.',
          'Prepoznaješ ga danju po dvije crne kugle, noću po dva crvena svjetla okomito.',
        ],
        trackLabels: { C: 'uspori, čekaj' },
      },
      sailingOvertakes: {
        title: 'Jedrilica prestiže',
        question: 'Jedrilica (A) brža je od motorne brodice (B) i prestiže je. Tko se drži podalje?',
        why: [
          'Prestizani brod (B) zadržava kurs i brzinu.',
          'Jedrilica koja prestiže (A) drži se podalje i prolazi uz njega tek kad je sigurno.',
        ],
        answerTitle: 'B (prestizani brod) zadržava kurs, A se drži podalje',
        answer: [
          'Brod koji prestiže uvijek ustupa put, i kad je jedrilica, i kad prestizani brod ne bi inače imao prednost.',
          'Prestizanje je kad dolaziš iz sektora iza broda, više od 22,5° iza njegove poprečnice. Noću tad vidiš samo njegovo krmeno svjetlo.',
          'Prestizač ostaje prestizač dok potpuno ne prođe i ne udalji se.',
        ],
      },
      narrowChannel: {
        title: 'Uski kanal',
        question:
          'Veliki brod plovi uskim kanalom, a ti motornom brodicom (B) želiš prijeći kanal. Tko prolazi prvi?',
        why: [
          'Veliki brod koji može ploviti samo unutar kanala ima prednost.',
          'Brodica prelazi kanal tek kad je slobodan, što okomitije na smjer kanala.',
        ],
        answerTitle: 'A (veliki brod u kanalu) prolazi prvi',
        answer: [
          'Brodica i jedrilica ne smiju smetati brodu koji može ploviti samo unutar uskog kanala.',
          'Kanal prijeđi tek kad je slobodno, što okomitije na smjer kanala.',
          'Kad ploviš uzduž kanala, drži se što bliže njegovoj desnoj strani.',
        ],
        trackLabels: { B: 'čeka da veliki brod prođe' },
      },
      noReaction: {
        title: 'Drugi ne reagira',
        question:
          'Ti si A i ploviš prema sjeveru. Motorni brod B dolazi ti s lijeve strane i trebao bi ti ustupiti put, ali ne reagira i plovi ravno dalje.',
        hint: 'A ima prednost po pravilu, ali B se na to ne obazire i nastavlja ravno. Tko će u stvarnosti proći prvi?',
        why: [
          'B je trebao ustupiti put, ali se ne obazire na prednost broda A i plovi ravno dalje. U stvarnosti prolazi prvi.',
          'A ima prednost, ali mora izbjeći sudar: daje pet kratkih zvukova, skreće udesno ili usporava i nastavlja tek kad B prođe. Nikad ne skreće ulijevo, prema B.',
        ],
        answerTitle: 'B prolazi prvi jer se ne obazire na prednost. A ima prednost, ali mora izbjeći sudar.',
        answer: [
          'Po pravilu prednost ima A: B mu dolazi s lijeve strane, pa bi B trebao ustupiti put. A zato isprva zadržava kurs i brzinu.',
          'Kad A vidi da B ne reagira, daje najmanje pet kratkih zvukova (sumnja u namjere drugoga) i smije sam manevrirati.',
          'Kad se sudar više ne može izbjeći samo manevrom broda B, A **mora** učiniti sve da ga izbjegne. Prednost ne daje pravo na sudar.',
          'A pritom ne skreće ulijevo, prema brodu koji mu dolazi s lijeve strane. Skreće udesno ili smanjuje brzinu i stane, pa nastavlja kad B prođe.',
          'B je prekršio pravila i odgovoran je, ali i A bi odgovarao kad ne bi učinio što može da izbjegne sudar.',
        ],
        trackLabels: { A: 'pet kratkih, udesno ili uspori', B: 'B ne poštuje prednost' },
      },
      harbourExit: {
        title: 'Izlaz iz luke',
        question: 'Brod A izlazi iz luke, a brod B ulazi. Ulaz između lukobrana je uzak.',
        hint: 'U ulazu u luku vrijedi posebno pravilo: tko izlazi, a tko ulazi?',
        why: [
          'Brod koji izlazi iz luke ima prednost pred brodom koji ulazi.',
          'B je čekao izvan ulaza, odmaknut udesno, i ulazi tek kad je ulaz slobodan.',
        ],
        answerTitle: 'A (izlazi) prolazi prvi, B (ulazi) čeka',
        answer: [
          'Brod koji izlazi iz luke ima prednost pred brodom koji ulazi u luku. To pravilo dolazi iz lučkih propisa (red u luci), a ne iz pravila COLREG.',
          'Razlog: brod u luci ima malo prostora za manevar i ne može se zaustaviti ni okrenuti, a brod vani može pričekati na otvorenom.',
          'B se odmakne udesno od ulaza, ne zatvara ga, uspori ili stane i ulazi tek kad je ulaz slobodan.',
          'U samom ulazu i u kanalu oba broda drže svoju desnu stranu i plove najmanjom brzinom potrebnom za upravljanje.',
        ],
        trackLabels: { B: 'čeka vani, desno od ulaza' },
      },
    },
  },
  sailing: {
    title: 'Dvije jedrilice',
    ariaLabel:
      'Pravila za dvije jedrilice: lijeve uzde ustupaju desnim, a privjetrinska ustupa zavjetrinskoj',
    wind: 'vjetar',
    differentTacks: 'Različite uzde',
    sameTack: 'Iste uzde',
    portTack: ['A: lijeve uzde, ustupa put', 'vjetar mu dolazi s lijeve strane'],
    starboardTack: ['B: desne uzde', 'zadržava kurs i brzinu'],
    windward: ['A: privjetrinska', 'bliža vjetru, ustupa put'],
    leeward: ['B: zavjetrinska', 'zadržava kurs'],
    caption: 'Ljubičasta crta je glavno jedro. Ono je uvijek na zavjetrinskoj strani, suprotno od vjetra.',
    cards: [
      {
        title: 'Različite uzde',
        text: 'Jedrilica s vjetrom s lijeve strane (lijeve uzde) ustupa put jedrilici s vjetrom s desne strane (desne uzde).',
      },
      { title: 'Iste uzde', text: 'Privjetrinska jedrilica (bliža vjetru) ustupa put zavjetrinskoj.' },
      {
        title: 'Koja je strana privjetrinska',
        text: 'Po pravilima, privjetrinska strana je suprotna od strane na kojoj je glavno jedro. Kod križnog jedra to je strana suprotna od najvećeg sošnog jedra.',
      },
      {
        title: 'Nisi siguran',
        text: 'Ako imaš vjetar s lijeve strane, a ne možeš odrediti s koje strane vjetar ima jedrilica privjetrinski od tebe, ustupi joj put.',
      },
      {
        title: 'Jedrilica na motor',
        text: 'Čim joj radi motor, i kad su jedra podignuta, jedrilica je motorni brod. Gubi prednost pred jedrilicama i ribarima.',
      },
      {
        title: 'Uski kanal',
        text: 'Plovi što bliže desnoj strani kanala. Mali brod i jedrilica ne smiju smetati velikom brodu koji može ploviti samo unutar kanala.',
      },
      {
        title: 'Brod koji ustupa',
        text: 'Manevrira na vrijeme i odlučno, velikom promjenom kursa koju drugi jasno vidi. Ne prelazi drugom brodu ispred pramca.',
      },
    ],
  },
};
