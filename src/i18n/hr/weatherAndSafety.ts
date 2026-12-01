import type { Messages } from '../messages';

/** Topics 12 and 13 of the prototype, lines 972 to 1067 and 1487 to 1507. */
export const weather: Messages['weather'] = {
  intro:
    'Bura, jugo i maestral su obavezno pitanje. Klikni na vjetar u ruži da vidiš opis i znakove po kojima ga prepoznaješ.',
  rose: {
    ariaLabel: 'Ruža vjetrova Jadrana',
    north: 'S',
    button: '{name}, puše sa strane: {direction}',
    blowsFrom: 'Puše sa strane: {direction} ({deg})',
    directions: {
      tramontana: 'sjever',
      bura: 'sjeveroistok',
      levant: 'istok',
      jugo: 'jugoistok',
      ostro: 'jug',
      lebic: 'jugozapad',
      pulenat: 'zapad',
      maestral: 'sjeverozapad',
    },
    descriptions: {
      tramontana: 'Hladan sjeverni vjetar, obično kratkotrajan, zimi može biti jak. Vedro vrijeme.',
      bura: 'Najopasniji vjetar Jadrana. Puše s kopna na mahove (refuli), naglo počinje i može prijeći 100 kilometara na sat, najjače pod Velebitom (Senj) i u Velebitskom kanalu. Vrijeme vedro i hladno, more kratko i strmo. Znakovi: oblak „kapa“ na planinama, hladan zrak, rast tlaka.',
      levant: 'Vlažan istočni vjetar, često donosi oblačno i kišovito vrijeme.',
      jugo: 'Topao i vlažan vjetar s mora. Jača postupno, diže duge visoke valove, donosi oblake i kišu, najjači na južnom Jadranu. Znakovi: pad tlaka, sparina, mutan horizont, valovi s juga prije vjetra.',
      ostro: 'Južni vjetar, sličan jugu, donosi valove i kišu.',
      lebic:
        'Nagao i opasan, diže velike valove u lukama i uvalama otvorenim prema jugozapadu. Često nastupa kad jugo okreće. Ne ostaj na sidrištu otvorenom prema jugozapadu.',
      pulenat: 'Zapadni vjetar, ljeti često predvečer i kratkotrajan, može donijeti nevrijeme.',
      maestral:
        'Ljetni dnevni vjetar s mora. Počinje prijepodne, najjači poslijepodne, slabi do večeri. Znak stabilnog lijepog vremena, ugodan za jedrenje.',
    },
    caption: 'Ime vjetra govori odakle puše. Bura puše sa sjeveroistoka prema moru, jugo s jugoistoka.',
  },
  compare: {
    title: 'Bura i jugo',
    headers: ['Obilježje', 'Bura', 'Jugo'],
    rows: [
      ['Smjer', 'Sjeveroistok, s kopna', 'Jugoistok, s mora'],
      ['Kako puše', 'Na mahove (refuli), naglo počinje', 'Ravnomjerno, jača postupno kroz dan ili dva'],
      ['Vrijeme', 'Vedro, suho, hladno, dobra vidljivost', 'Oblačno, vlažno, kiša, mutan horizont'],
      ['More', 'Kratki strmi valovi, pjena i posolica', 'Dugi visoki valovi, mrtvo more i nakon prestanka'],
      ['Tlak zraka', 'Raste', 'Pada'],
      [
        'Najava',
        'Oblak „kapa“ na Velebitu i Biokovu, hladan zrak',
        'Sparina, glavobolja, dulji valovi s juga, pad tlaka',
      ],
      [
        'Zaklon',
        'Uz obalu pod vjetrom nema zaklona, traži lučicu otvorenu prema jugozapadu',
        'Luke i uvale otvorene prema sjeveru',
      ],
    ],
  },
  beaufort: {
    title: 'Beaufortova ljestvica',
    headers: ['Stupanj', 'Naziv', 'Brzina (čvorovi)', 'Izgled mora'],
    rows: {
      f0: { name: 'Tišina', sea: 'Glatko kao ogledalo' },
      f1to2: { name: 'Lahor, povjetarac', sea: 'Mreškanje, mali valići' },
      f3: { name: 'Slab vjetar', sea: 'Valići se počinju lomiti' },
      f4: { name: 'Umjeren vjetar', sea: 'Česte bijele krijeste' },
      f5: { name: 'Umjereno jak vjetar', sea: 'Umjereni valovi, mnogo krijesta, malo posolice' },
      f6: { name: 'Jak vjetar', sea: 'Veliki valovi, pjena. Opasno za malu brodicu.' },
      f7: { name: 'Žestok vjetar', sea: 'More se gomila, pjena u prugama' },
      f8to9: { name: 'Olujni, jak olujni', sea: 'Visoki valovi, gusta pjena, smanjena vidljivost' },
      f10to12: { name: 'Žestoki olujni do orkan', sea: 'Iznimno visoki valovi, more potpuno bijelo' },
    },
    pair: '{a} i {b}',
    range: '{a} do {b}',
    lessThan: 'manje od {n}',
    orMore: '{n} i više',
  },
  cards: [
    {
      title: 'Gdje pratiti prognozu',
      text: 'DHMZ (Državni hidrometeorološki zavod) na meteo.hr objavljuje prognozu za Jadran. Obalne radio postaje Rijeka, Split i Dubrovnik emitiraju je na VHF (vrlo visoka frekvencija) radiju.',
    },
    {
      title: 'Grmljavinski oblak',
      text: 'Kumulonimbus raste u visinu kao nakovanj. Pod njim su nagli udari vjetra iz svih smjerova, pljusak i munje. Što prije potraži zaklon.',
    },
    {
      title: 'Barometar',
      text: 'Brz pad tlaka znači pogoršanje i jači vjetar, najčešće jugo. Rast tlaka uz hladan zrak može najaviti buru.',
    },
  ],
};

export const safety: Messages['safety'] = {
  intro: 'Što učiniti kad nešto pođe po zlu: poziv u pomoć, čovjek u moru, požar i prodor vode.',
  calls: {
    mayday: {
      title: 'MAYDAY',
      text: 'Poziv u pomoć. Neposredna i ozbiljna opasnost za život ljudi ili brodicu: tonjenje, požar, čovjek u moru.',
    },
    panPan: {
      title: 'PAN-PAN',
      text: 'Hitnost. Ozbiljan problem bez neposredne opasnosti za život: kvar motora blizu obale, lakša ozljeda.',
    },
    securite: {
      title: 'SÉCURITÉ',
      text: 'Sigurnost. Upozorenje drugima: plutajući predmet, ugašeno svjetlo, olujno upozorenje.',
    },
  },
  numbers: {
    title: 'Brojevi i kanali',
    items: [
      'Kanal 16 na VHF (vrlo visoka frekvencija) radiju: poziv u pomoć i opće pozivanje. Kanal 70 služi za DSC (digitalni selektivni poziv) i ne koristi se za govor.',
      'Telefon 195: Nacionalna središnjica za usklađivanje traganja i spašavanja na moru u Rijeci.',
      'Telefon 112: jedinstveni broj za hitne službe.',
    ],
  },
  mayday: {
    title: 'Kako izgovoriti poziv MAYDAY',
    steps: [
      '„MAYDAY, MAYDAY, MAYDAY“',
      '„Ovdje brodica Galeb, Galeb, Galeb“ (ime ili oznaka brodice tri puta)',
      '„MAYDAY, brodica Galeb“',
      'Pozicija: „dvije milje jugozapadno od svjetionika Pokonji dol“ ili koordinate',
      'Vrsta opasnosti: „prodor vode, tonemo“',
      'Potrebna pomoć: „trebamo hitnu pomoć“',
      'Broj osoba na brodici: „četiri osobe“',
      'Ostalo: „napuštamo brodicu, imamo prsluke“',
      '„Prijem“ i otpusti tipku za govor',
    ],
  },
  overboard: {
    title: 'Čovjek u moru',
    ariaLabel:
      'Manevar prilaska čovjeku u moru: okret prema strani na koju je pao, povratak i prilaz protiv vjetra s čovjekom uz pramac',
    wind: 'vjetar',
    person: 'čovjek i kolut',
    turn: 'okret',
    approach: ['prilaz polako, protiv vjetra,', 'čovjek uz pramac, motor u praznom hodu'],
    steps: [
      'Viči „čovjek u moru“ i odmah baci kolut za spašavanje ili bilo što što pluta.',
      'Odredi jednu osobu koja samo gleda i rukom pokazuje gdje je čovjek. Ne smije ga izgubiti iz vida.',
      'Okreni krmu i vijak od čovjeka u moru, okretom prema strani na koju je pao.',
      'Pritisni tipku za pamćenje pozicije na uređaju za satelitsku navigaciju ako ga imaš. Po potrebi pošalji MAYDAY.',
      'Priđi polako, protiv vjetra ili valova, tako da čovjek bude uz bok kod pramca, a ne kod krme.',
      'U blizini čovjeka stavi motor u prazni hod da ga vijak ne ozlijedi, zatim ga izvuci na brodicu.',
    ],
  },
  cards: [
    {
      title: 'Požar',
      text: 'Zatvori dovod goriva i ugasi motor. Okreni brodicu da vjetar odnosi plamen i dim od ljudi. Aparat usmjeri u podnožje plamena. Na zapaljeno gorivo ne lij vodu.',
    },
    {
      title: 'Prodor vode',
      text: 'Pronađi mjesto prodora, začepi ga (čepovi, krpe, jastuci). Pali pumpu, izbacuj vodu vjedrom, svi u prsluke. Ako ne ide, poziv u pomoć.',
    },
    {
      title: 'Nasukanje',
      text: 'Odmah ugasi motor ili stavi u prazni hod. Provjeri prodor vode i ozljede. Ne vozi naprijed jače. Pokušaj se odvojiti krmom, prebacivanjem tereta ili uz pomoć drugog plovila.',
    },
    {
      title: 'Pothlađenost',
      text: 'Osoba izvučena iz mora: skini mokru odjeću, utopli je dekama, daj joj toplo slatko piće ako je pri svijesti. Ne trljaj kožu i ne daj alkohol.',
    },
  ],
  signals: {
    title: 'Signali opasnosti',
    intro: 'Svaki od ovih signala znači da je netko u opasnosti i treba pomoć:',
    items: [
      'crvena ručna baklja ili raketa s padobranom',
      'narančasti dim',
      'polagano dizanje i spuštanje ispruženih ruku',
      'neprekidan zvuk sirene',
      'SOS (Morseov signal opasnosti) svjetlom ili zvukom',
      'riječ MAYDAY preko radija',
      'zastave N i C jedna iznad druge',
      'četvrtasta zastava s kuglom iznad ili ispod nje',
    ],
  },
};
