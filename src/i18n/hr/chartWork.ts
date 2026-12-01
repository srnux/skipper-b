import type { Messages } from '../messages';

/** Topic 11 of the prototype, lines 785 to 970 and 1597 to 1672. */
export const chart: Messages['chart'] = {
  intro:
    'Čitanje karte, kurs, udaljenost i pozicija na četiri vježbovne karte. Područja su izmišljena, ali karte imaju sve što ima prava pomorska karta: mrežu i rubne skale, dubine, oznake, svjetla i kompasnu ružu.',
  cards: [
    { title: 'Čitanje karte', text: 'Zaglavlje, mjerilo, dubine, opasnosti, svjetla i kratice.' },
    { title: 'Udaljenost', text: 'Šestarom na bočnoj skali širine, jedna minuta je jedna nautička milja.' },
    {
      title: 'Kurs i azimut',
      text: 'Pravi kurs s ruže na karti, zatim preračun u kompasni preko varijacije i devijacije.',
    },
    { title: 'Pozicija', text: 'Očitati koordinate točke i ucrtati zadane koordinate.' },
    {
      title: 'Terestrička navigacija',
      text: 'Pozicija iz dva azimuta na objekte i zbrojena pozicija iz kursa, brzine i vremena.',
    },
  ],
  charts: {
    chart1: { short: 'Karta 1', full: 'Vježbovna karta 1, otoci Lastovac i Mrkan, mjerilo oko 1 : 50 000' },
    chart2: {
      short: 'Karta 2',
      full: 'Vježbovna karta 2, Luka Zaton i ulazni kanal, mjerilo oko 1 : 50 000',
    },
    chart3: { short: 'Karta 3', full: 'Vježbovna karta 3, Prolaz Vratnik, mjerilo oko 1 : 50 000' },
    chart4: { short: 'Karta 4', full: 'Vježbovna karta 4, Rt Oštri i otvoreno more, mjerilo oko 1 : 50 000' },
  },
  objects: {
    named: '{place}',
    breakwaterPort: 'lijevi lukobran',
    breakwaterStarboard: 'desni lukobran',
    harbourLightPort: 'Lučko svjetlo, lijevi lukobran',
    harbourLightStarboard: 'Lučko svjetlo, desni lukobran',
    lateralPort: 'Lijeva lateralna oznaka',
    lateralStarboard: 'Desna lateralna oznaka',
    cardinalN: 'Sjeverna kardinalna oznaka',
    cardinalE: 'Istočna kardinalna oznaka',
    cardinalS: 'Južna kardinalna oznaka',
    cardinalW: 'Zapadna kardinalna oznaka',
    isolatedDanger: 'Oznaka osamljene opasnosti',
    safeWater: 'Oznaka sigurne vode',
    special: 'Posebna oznaka',
    newDanger: 'Oznaka nove opasnosti',
  },
  objectWithPlace: '{place}, {object}',
  latLon: '{lat} sjeverno, {lon} istočno',
  header: {
    title: 'Zaglavlje karte',
    titleAlt: 'Zaglavlje vježbovne karte 1 s naslovom, mjerilom i skalom u nautičkim miljama',
    titleText: [
      '**Naslov i mjerilo.** Vježbovne karte su u mjerilu oko 1 : 50 000. Hrvatske obalne karte za plovidbu uz obalu najčešće su u mjerilu 1 : 100 000, gdje je 1 centimetar na karti 1 kilometar u prirodi. Planovi luka imaju krupnije mjerilo, pa pokazuju više detalja.',
      '**Dubine** se odnose na vrlo nisku vodu (srednju razinu nižih niskih voda živih morskih mijena). Stvarna dubina je zato gotovo uvijek jednaka ili veća od upisane. **Visine** svjetionika i vrhova mjere se od srednje razine mora.',
      '**Skala** u zaglavlju pokazuje nautičke milje, ali udaljenost se na ispitu mjeri šestarom na bočnoj skali širine.',
    ],
    roseAlt: "Kompasna ruža vježbovne karte 1 s varijacijom 2°20'E 2016 (6'E)",
    roseText: [
      '**Kompasna ruža** služi za očitavanje pravog kursa. Vanjski krug ima stupnjeve od 000° do 360°, a sjever ruže je pravi (zemljopisni) sjever.',
      "Uz okomitu crtu piše **varijacija**: na vježbovnoj karti 1 „2°20'E 2016 (6'E)“. To znači da je 2016. varijacija bila 2°20' istočno i da raste 6' godišnje.",
      '**Pozicije sa satelitskog uređaja.** Uređaj radi u sustavu WGS-84 (Svjetski geodetski sustav 1984). Starije karte izrađene su u drugom sustavu i na njima piše koliko poziciju s uređaja treba pomaknuti prije ucrtavanja, obično oko 0,3 minute. Na vježbovnim kartama pomaka nema.',
    ],
  },
  variationKey: {
    title: 'Varijacija za ovu godinu',
    text: "Od godine na karti do {year}. prošlo je {years} {yearsWord}. Promjena: {years} × 6' = {change}' = {changeDm}. Varijacija za vježbovnu kartu 1 u {year}.: 2°20' + {changeDm} = **{result} istočno**. Na ispitu se računa uvijek s tekućom godinom.",
    years: { one: 'godina', few: 'godine', other: 'godina' },
  },
  depths: {
    title: 'Dubine, obala i opasnosti',
    soundingsAlt: 'Isječak vježbovne karte 1 s dubinama, izobatama i plavo obojenim plitkim morem',
    soundingsText: [
      '**Brojevi u moru su dubine u metrima.** Mali broj dolje desno su desetinke: 12 s malom osmicom znači 12,8 metara.',
      '**Izobate** spajaju točke iste dubine (5, 10, 20, 50 metara). Plavo obojeno more je plitko: tamnije do 5 metara, svjetlije do 10 metara. Što su izobate gušće, dno se strmije spušta.',
      '**Slova u moru** opisuju dno: P pijesak, M mulj, K kamen, Š šljunak. Za sidrenje traži P ili M.',
    ],
    shoalAlt: 'Osamljena plićina od 3 metra sa sjevernom kardinalnom oznakom',
    shoalText: [
      '**Broj u isprekidanom krugu** je osamljena plićina s tom dubinom: (3) je plićina od 3 metra. Ovdje je označena i sjevernom kardinalnom oznakom, pa prolaziš sjeverno od nje.',
      '**Kratice imena**: Rt (rt), U (uvala), L (luka), Hr (hrid), Plič (plićina), Gr (greben). Cijeli popis znakova je u publikaciji „Znaci i kratice na hrvatskim pomorskim kartama“ (Karta 1) Hrvatskog hidrografskog instituta.',
    ],
  },
  symbols: {
    title: 'Ostali znakovi',
    items: {
      cable: {
        alt: 'Podmorski kabel i područje zabranjenog sidrenja na vježbovnoj karti 2',
        text: '**Podmorski kabel i zabranjeno sidrenje.** Valovita ljubičasta linija je kabel, a precrtana sidra označavaju da se tu ne sidri.',
      },
      harbourEntry: {
        alt: 'Ulaz u luku Zaton s lateralnim oznakama, lučkim svjetlima i pokrivenim smjerom',
        text: '**Ulaz u luku.** Lateralne oznake (crvene lijevo, zelene desno pri ulasku), lučka svjetla na lukobranima i pokriveni smjer 090°: kad su dvije oznake na kopnu jedna iza druge, plovilo je na sigurnoj liniji.',
      },
      sectorLight: {
        alt: 'Sektorsko svjetlo Rt Vrata s bijelim i crvenim sektorima',
        text: '**Sektorsko svjetlo.** Crtkane linije iz svjetionika dijele sektore. Dok vidiš bijelo, na sigurnoj si liniji kroz prolaz. Crveno znači da si skrenuo prema opasnosti.',
      },
      fishFarm: {
        alt: 'Uzgajalište ribe omeđeno posebnim oznakama',
        text: '**Posebno područje.** Uzgajalište ribe omeđeno je posebnim oznakama: žuta, sa žutim križem, žuto svjetlo.',
      },
      newDanger: {
        alt: 'Plavo-žuta oznaka nove opasnosti uz podrtinu',
        text: '**Nova opasnost.** Plavo-žuta oznaka uz podrtinu koja još nije upisana u karte i publikacije.',
      },
      restricted: {
        alt: 'Zabranjeno područje omeđeno ljubičastom isprekidanom crtom',
        text: '**Zabranjeno područje.** Ljubičasta isprekidana granica s natpisom, na primjer vojno vježbalište. U njega se ne uplovljava.',
      },
    },
  },
  lightsOnChart: {
    title: 'Svjetla na karti',
    alt: 'Svjetionik Rt Oštri na vježbovnoj karti 4 s karakteristikom svjetla',
    intro:
      'Svjetionik je zvjezdica s ljubičastim „plamenom“. Pokraj je karakteristika, na primjer Rt Oštri na vježbovnoj karti 4:',
    example: 'B Bl(3) 15s 45m 20M',
    parts: [
      'B = bijelo',
      'Bl(3) = skupina od 3 bljeska',
      '15s = niz se ponavlja svakih 15 sekundi',
      '45m = visina svjetla 45 metara',
      '20M = domet 20 nautičkih milja',
    ],
    fog: 'Ispod piše „Nauto 30s 2M“: nautofon, zvučni signal za maglu, svakih 30 sekundi, čuje se do 2 milje.',
  },
  rhythm: {
    title: 'Karakter (ritam) svjetla',
    intro:
      'Svijetli dijelovi trake su svjetlo, tamni dijelovi tama. Crta ispod pokazuje jedan period. Gumb ▶ pokreće to svjetlo u simulatoru ispod tablice.',
    headers: ['Svjetlosni niz', 'Kratica', 'Opis', 'Gdje ga sretneš'],
    play: 'Pokaži u simulatoru: {character}',
    rows: {
      fixed: { description: 'Stalno svjetlo: gori bez prekida.', where: 'Lučka svjetla, rasvjeta lukobrana' },
      flash: {
        description: 'Bljesak: svjetlo kraće od tame, jedan bljesak u periodu.',
        where: 'Većina svjetionika, na primjer Rt Vir B Bl 5s (karta 1)',
      },
      occulting: {
        description: 'Svjetlo s prekidima: svjetlo traje dulje od tame.',
        where: 'Lučka i obalna svjetla',
      },
      isophase: {
        description: 'Izofazno: svjetlo i tama traju jednako.',
        where: 'Oznaka sigurne vode B Izo 4s (karta 3)',
      },
      groupFlash: {
        description: 'Bljeskovi u grupi: u svakom periodu skupina od 3 bljeska, pa duža tama.',
        where: 'Rt Oštri B Bl(3) 15s (karta 4)',
      },
      quick: {
        description: 'Kratki bljeskovi: neprekidno, 50 do 80 u minuti.',
        where: 'Sjeverna kardinalna oznaka (karta 3)',
      },
      veryQuick: {
        description: 'Vrlo kratki bljeskovi: neprekidno, 80 do 160 u minuti.',
        where: 'Sjeverna kardinalna oznaka (druga varijanta)',
      },
      interruptedQuick: {
        description: 'Kratki bljeskovi na prekide: niz kratkih bljeskova, pa tama, pa opet.',
        where: 'Rijetko, posebna svjetla',
      },
      groupOcculting: {
        description:
          'Svjetlo na prekide u grupama: svjetlo se u periodu prekine dvaput zaredom. U nekim udžbenicima piše Pk 2 Gp.',
        where: 'Obalna svjetla',
      },
      alternating: {
        description: 'Promjenjiva boja: svjetlo mijenja boju, na primjer bijelo pa crveno.',
        where: 'Svjetla koja treba posebno istaknuti, oznaka nove opasnosti (karta 3)',
      },
      morse: {
        description: 'Svjetlo s Morseovim kodom: bljeskovi daju slovo. Slovo K je dugi, kratki, dugi.',
        where: 'Oznake sigurne vode (Mo (A)), radarski farovi',
      },
      longFlash: {
        description: 'Dugi bljesak: bljesak traje 2 sekunde ili dulje.',
        where: 'Južna kardinalna B K Bl(6)+D Bl 15s (karta 2)',
      },
    },
  },
  notation: {
    headers: ['Oznaka', 'Značenje', 'Primjer s vježbovnih karata'],
    rows: [
      [
        'B, C, Z, Ž',
        'Boja: bijelo, crveno, zeleno, žuto. Kad uz ritam nema boje, svjetlo je bijelo.',
        'Lučka svjetla Luka Brižna: C Bl 3s i Z Bl 3s (karta 1)',
      ],
      [
        'BC',
        'Sektorsko svjetlo: u različitim smjerovima vidi se u različitoj boji. Granice sektora su crtkane crte na karti.',
        'Rt Vrata: BC Bl 4s 18m 8/5M, bijelo vidljivo 8, crveno 5 milja (karta 3)',
      ],
      ['Pot', 'Potamnjeni sektor: u tom smjeru se svjetlo ne vidi.', 'Nema ga na vježbovnim kartama'],
      [
        'Broj sa s',
        'Period: vrijeme u sekundama od početka jednog niza do početka sljedećeg.',
        'Rt Kosa: Bl(2) 10s (karta 1)',
      ],
      ['Broj sa m', 'Visina svjetla iznad srednje razine mora, u metrima.', 'Rt Pećina: 22m (karta 2)'],
      ['Broj sa M', 'Domet svjetla u nautičkim miljama.', 'Rt Oštri: 20M (karta 4)'],
      [
        'Nauto, Siren, Racon',
        'Nautofon i sirena su zvučni signali za maglu. Racon je radarski far koji se na radaru vidi kao Morseov znak.',
        'Rt Oštri: Nauto 30s 2M (karta 4)',
      ],
    ],
  },
  lamp: {
    title: 'Simulator svjetla',
    select: 'Svjetlo s tvojih karata',
    fromCharts: 'Vježbovna karta {n}',
    fromTable: 'Ritmovi iz tablice',
    start: '0 s',
    periodLabel: '{s} s (period)',
    staticNote: 'Sustav traži smanjeno kretanje, zato svjetlo ne treperi. Traka pokazuje cijeli niz.',
    colours: { W: 'bijelo', R: 'crveno', G: 'zeleno', Y: 'žuto', Bu: 'plavo' },
    sectored: 'bijelo i crveno po sektorima',
    alternating: '{colours} naizmjence',
    rhythms: {
      F: 'stalno svjetlo',
      Fl: 'bljeskovi',
      LFl: 'dugi bljesak',
      Q: 'kratki (brzi) bljeskovi',
      VQ: 'vrlo kratki bljeskovi',
      IQ: 'kratki bljeskovi na prekide',
      Oc: 'na prekide, svjetlo dulje od tame',
      Iso: 'izofazno, svjetlo i tama jednako',
      Mo: 'Morseovo slovo {letter}',
    },
    group: '{rhythm} u skupini od {n}',
    plusLongFlash: 'pa dugi bljesak',
    period: 'period {n} {unit}',
    height: 'visina {n} {unit}',
    range: 'domet {n} {unit}',
    rangeSectored: 'domet {white} bijelo i {red} crveno',
    seconds: { one: 'sekunda', few: 'sekunde', other: 'sekundi' },
    metres: { one: 'metar', few: 'metra', other: 'metara' },
    miles: { one: 'nautička milja', few: 'nautičke milje', other: 'nautičkih milja' },
  },
  plotting: {
    title: 'Kurs na karti, korak po korak',
    ariaLabel: 'Prenošenje kursa na kompasnu ružu paralelnim ravnalom',
    start: 'A (polazak)',
    end: 'B (cilj)',
    ruler: [
      'paralelno ravnalo (ili dva trokuta) prenosi smjer',
      'crte od A do B u središte ruže, bez promjene kuta',
    ],
    steps: [
      'Spoji polazište i cilj ravnom crtom. Provjeri da crta ne prolazi preko kopna, plićina ni hridi.',
      'Paralelnim ravnalom ili s dva trokuta prenesi smjer crte u središte najbliže kompasne ruže.',
      'Na vanjskom krugu ruže očitaj **pravi kurs** u smjeru plovidbe, od A prema B. Pazi da ne očitaš suprotni smjer (razlika 180°).',
      'Izmjeri udaljenost šestarom na bočnoj skali širine, u visini tvoje crte.',
      'Izračunaj varijaciju za ovu godinu i preračunaj: MK (magnetski kurs) = PK (pravi kurs) − varijacija, KK (kompasni kurs) = MK − devijacija. Istočne vrijednosti se oduzimaju kad ideš od karte prema kompasu.',
      'Vrijeme plovidbe = udaljenost ÷ brzina.',
    ],
    exampleTitle: 'Riješen primjer na vježbovnoj karti 4',
    example:
      "Od svjetionika Rt Oštri ({from}) do oznake sigurne vode južno od njega ({to}). Pravi kurs **{pk}**, udaljenost **{distance} nautičke milje**. Na karti piše varijacija 2°30'E 2012 (5'E), pa je varijacija u {year}. {variation} istočno. Devijacija na tom kursu neka je 1° istočno. MK = {pk} − {variation} = {mkExact}, zaokruženo {mk}. KK = {mk} − 1° = **{kk}**. Na 8 čvorova plovidba traje oko {minutes} minuta.",
    deviationNote:
      'Devijaciju na ispitu daje ispitivač ili tablica devijacije brodice. Ovdje je izmišljena da primjer bude potpun.',
  },
  position: {
    title: 'Očitavanje i ucrtavanje pozicije',
    cards: [
      {
        title: 'Očitavanje',
        text: 'Ravnalom povuci od točke vodoravnu crtu do bočnog ruba karte i očitaj širinu. Zatim okomitu crtu do gornjeg ili donjeg ruba i očitaj dužinu. Ili šestarom: jedan krak na točku, drugi na najbližu crtu mreže, pa taj razmak prenesi na rub.',
      },
      {
        title: 'Ucrtavanje',
        text: 'Na bočnom rubu nađi zadanu širinu i povuci vodoravnu crtu. Na gornjem rubu nađi dužinu i povuci okomitu. Pozicija je u sjecištu. Upiši vrijeme uz točku.',
      },
      {
        title: 'Rub karte',
        text: 'Rub je podijeljen na minute (crno-bijela polja) i desetinke minute (crtice). Na planovima luka rub je često podijeljen na sekunde: 6 sekundi je jedna desetinka minute.',
      },
    ],
  },
  bearings: {
    title: 'Pozicija iz dva azimuta',
    ariaLabel: 'Pozicija u sjecištu dvaju azimuta na svjetionike',
    lighthouse: 'svjetionik {n}',
    position: 'pozicija',
    bearing: 'azimut {deg}',
    steps: [
      'Kompasom istovremeno izmjeri smjer (azimut) prema dva objekta koja prepoznaješ na karti. Najbolje je da se smjerovi sijeku pod kutom blizu 90°.',
      'Preračunaj kompasne azimute u prave: pravi azimut = kompasni azimut + devijacija + varijacija (istok plus, zapad minus).',
      'Kroz svaki objekt povuci crtu pravog azimuta. Crta ide od objekta prema moru, u suprotnom smjeru od izmjerenog (azimut ± 180°).',
      'Pozicija je u sjecištu. S tri azimuta dobiješ mali trokut, a pozicija je u njegovom središtu.',
    ],
    cards: [
      {
        title: 'Azimut i udaljenost',
        text: 'Ako znaš smjer i udaljenost do jednog objekta (radar, poznata visina), pozicija je na crti azimuta, na toj udaljenosti od objekta.',
      },
      {
        title: 'Zbrojena pozicija',
        text: 'Iz zadnje sigurne pozicije, kursa, brzine i proteklog vremena izračunaš gdje bi trebao biti. Vjetar i struja to mijenjaju, pa je treba provjeriti opažanjem.',
      },
    ],
  },
  workbench: {
    title: 'Radni stol: vježbaj na pravoj karti',
    intro:
      'Povuci kartu za pomicanje, kotačić ili dva prsta za povećanje. Klik na kartu radi ono što je odabrano kao alat. Uz kartu piše njezina varijacija za ovu godinu.',
    keyboard:
      'Tipkovnicom: odaberi kartu tipkom Tab, strelice je pomiču, + i − povećavaju i smanjuju, Enter postavlja točku u križić u sredini.',
    noScript:
      'Radni stol treba JavaScript. Bez njega ovdje vidiš kartu, a isječci iznad pokazuju sve znakove.',
    fullscreen: 'Proširi na cijeli zaslon',
    closeFullscreen: 'Zatvori cijeli zaslon',
    zoomIn: 'Povećaj',
    zoomOut: 'Smanji',
    fit: 'Cijela karta',
    loading: 'Učitavam kartu…',
    loadError: 'Karta se nije učitala. Osvježi stranicu.',
    liveCursor: 'Koordinate pokazivača',
    chooseChart: 'Karta',
    chooseTool: 'Alat',
    viewer: '{chart}. Strelice pomiču kartu, + i − je povećavaju, Enter postavlja točku u sredini.',
    info: "**{full}**. Varijacija na karti {base} istočno {year}. ({change}' godišnje), za {now}. **{variation} istočno**.",
    modes: {
      pos: 'Očitaj poziciju',
      course: 'Kurs i udaljenost',
      plot: 'Ucrtaj poziciju',
      brg: 'Dva azimuta',
      dr: 'Zbrojena pozicija',
    },
    marks: { position: 'pozicija', start: 'start', dr: 'zbrojena', you: 'ti', exact: 'točno' },
    clear: 'Obriši',
    cleared: 'Obrisano.',
    pos: { prompt: 'Klikni bilo gdje na karti da očitaš poziciju.', result: 'Pozicija: **{pos}**' },
    course: {
      deviation: 'Devijacija (°, istok +)',
      speed: 'Brzina (čvorova)',
      promptA: 'Klikni polazište A, zatim cilj B.',
      promptB: 'Sad klikni cilj B.',
      result: 'Pravi kurs **{pk}**, udaljenost **{distance}** nautičke milje ({metres} metara).',
      resultCompass:
        'MK = {pk} − {variation} varijacije = {mk}, KK = {mk} − {deviation}° devijacije = **{kk}**.',
      resultTime: 'Na {speed} čvorova plovidba traje {duration}.',
      endpoints: 'A: {a}. B: {b}.',
    },
    plot: {
      latDeg: 'Širina, stupnjevi',
      latMin: 'Minute',
      lonDeg: 'Dužina, stupnjevi',
      lonMin: 'Minute',
      go: 'Ucrtaj',
      prompt: 'Upiši koordinate pa ucrtaj. Minute možeš upisati s decimalama, na primjer 12,5.',
      missing: 'Upiši sve četiri vrijednosti.',
      outside: 'Ta pozicija je izvan ove karte.',
      result: 'Ucrtano: **{pos}**',
    },
    brg: {
      bearing1: 'Azimut na objekt 1 (°)',
      bearing2: 'Azimut na objekt 2 (°)',
      deviation: 'Devijacija (°, istok +)',
      compass: 'Unosim kompasne azimute',
      go: 'Ucrtaj',
      prompt: 'Klikni prvi pa drugi objekt na karti (svjetionik, rt, vrh), upiši azimute i ucrtaj.',
      second: 'Sad klikni drugi objekt.',
      ready: 'Upiši azimute i klikni Ucrtaj.',
      needObjects: 'Prvo klikni dva objekta na karti.',
      needBearings: 'Upiši oba azimuta.',
      trueBearings: 'Pravi azimuti: {b1} i {b2}.',
      parallel: 'Azimuti su usporedni, nema sjecišta.',
      behind: 'Crte se sijeku iza objekta. Provjeri azimute: azimut je smjer od broda prema objektu.',
      result:
        'Pozicija: **{pos}**. Udaljenost od objekta 1: {d1} nautičke milje, od objekta 2: {d2} nautičke milje.',
    },
    dr: {
      course: 'Pravi kurs (°)',
      speed: 'Brzina (čvorova)',
      time: 'Vrijeme (minute)',
      go: 'Izračunaj',
      prompt: 'Klikni zadnju sigurnu poziciju, upiši kurs, brzinu i vrijeme.',
      start: 'Polazna pozicija: {pos}. Klikni Izračunaj.',
      needStart: 'Prvo klikni polaznu poziciju.',
      needValues: 'Upiši kurs, brzinu i vrijeme.',
      result: 'Prijeđeno {distance} nautičke milje. Zbrojena pozicija: **{pos}**',
    },
    tasks: {
      title: 'Zadaci',
      intro:
        'Odaberi vrstu zadatka. Zadatak se postavlja na odabranoj karti, a koordinate pokazivača se skrivaju dok ga rješavaš.',
      types: {
        read: 'Očitaj poziciju',
        plot: 'Ucrtaj poziciju',
        course: 'Kurs i udaljenost',
        light: 'Karakteristika svjetla',
        variation: 'Varijacija',
        compass: 'Kompasni kurs',
      },
      check: 'Provjeri',
      next: 'Novi zadatak',
      end: 'Završi',
      correct: 'Točno.',
      wrong: 'Nije točno.',
      degrees: 'Stupnjevi',
      minutes: 'Minute',
      read: {
        prompt: 'Očitaj poziciju označene točke na karti {chart}. Koristi rubne skale karte.',
        latDeg: 'Širina, stupnjevi',
        latMin: 'Minute',
        lonDeg: 'Dužina, stupnjevi',
        lonMin: 'Minute',
        result: "Pozicija je {pos}. Tvoja greška: {e1}' po širini i {e2}' po dužini (dopušteno {tol}').",
      },
      plot: {
        prompt: 'Klikni na karti {chart} poziciju **{pos}**.',
        result:
          'Udaljen si {distance} nautičke milje ({metres} metara) od zadane pozicije. Dopušteno {tol} nautičke milje.',
      },
      course: {
        prompt:
          'Odredi pravi kurs i udaljenost od **{a}** do **{b}**, kao da ploviš izravno (ne gledaj prolazi li crta preko kopna). Mjeri na papirnatoj karti ili procijeni prema mreži.',
        course: 'Pravi kurs (°)',
        distance: 'Udaljenost (milje)',
        result: 'Pravi kurs je {pk}, udaljenost {distance} nautičke milje. Tvoja greška kursa: {error}°.',
      },
      light: {
        prompt: 'Pročitaj s karte karakteristiku označenog svjetla ({name}).',
        result: '{name}: {character}. To znači: {meaning}.',
      },
      variation: {
        prompt:
          "Na karti {chart} piše varijacija {base} istočno {year}. ({change}'E godišnje). Kolika je varijacija {now}. godine?",
        result:
          "{now}. − {year}. = {years} {yearsWord} × {change}' = {total}'. {base} + {totalDm} = {variation} istočno.",
      },
      compass: {
        prompt:
          'Na karti {chart} izmjerio si pravi kurs **{pk}**. Varijacija za {now}. je {variation} istočno, a devijacija na tom kursu {deviation}. Koji kompasni kurs držiš?',
        answer: 'Kompasni kurs (°)',
        east: '{n}° istočno',
        west: '{n}° zapadno',
        result: 'MK = {pk} − {variation} = {mk}. KK = MK − ({deviation}°) = {kk}.',
      },
    },
  },
};
