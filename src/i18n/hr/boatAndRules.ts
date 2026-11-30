import type { Messages } from '../messages';

export const boatAndRules: Messages['boatAndRules'] = {
  boat: {
    intro: 'Osnovno nazivlje koje povjerenstvo očekuje da znaš bez razmišljanja.',
    top: {
      ariaLabel: 'Brodica odozgo s oznakama pramca, krme, lijevog i desnog boka',
      bow: 'pramac',
      stern: 'krma',
      port: 'lijevi bok (babord)',
      starboard: 'desni bok (dešno)',
      cockpit: 'kokpit',
      centreline: 'uzdužnica',
      direction: 'smjer plovidbe',
      caption:
        'Gledano odozgo, lice prema pramcu: lijevo je lijevi bok (crveno bočno svjetlo), desno je desni bok (zeleno svjetlo).',
    },
    side: {
      ariaLabel: 'Brodica sa strane: trup, gaz, nadvođe, kobilica, kormilo, vijak',
      deck: 'paluba',
      cabin: 'kabina',
      hull: 'trup',
      keel: 'kobilica',
      rudder: 'kormilo (list)',
      propeller: 'brodski vijak',
      freeboard: 'nadvođe',
      draught: 'gaz',
      waterline: 'vodna linija',
      caption:
        'Gaz je dubina od vodne linije do najdubljeg dijela trupa. Nadvođe je visina od vodne linije do palube.',
    },
    cards: [
      {
        title: 'Pramčano i krmeno',
        text: 'Sve prema pramcu je „naprijed“, prema krmi „krmeno“. Bok je bočni dio trupa između njih.',
      },
      {
        title: 'Privjetrina i zavjetrina',
        text: 'Privjetrinska strana je ona na koju puše vjetar. Zavjetrinska je suprotna, zaštićena strana.',
      },
      {
        title: 'Bitva i cima',
        text: 'Bitva je okov na palubi za vezivanje konopa. Konop za vezivanje broda zove se cima.',
      },
      {
        title: 'Vrste pogona',
        text: 'Izvanbrodski motor visi na krmi i okreće se cijeli. Unutrašnji motor pokreće vijak preko osovine, a smjer daje kormilo.',
      },
    ],
  },
  regulations: {
    intro: 'Najčešća pitanja i najčešći prekršaji ljeti: koliko blizu obale smiješ i kojom brzinom.',
    zones: {
      ariaLabel:
        'Pojasevi uz obalu: do 50 metara zabrana za motorne brodice, do 150 metara najviše 5 čvorova, od 150 do 300 metara najviše 8 čvorova, iza 300 metara glisiranje dozvoljeno',
      shore: 'obala',
      zone50: ['0 do 50', 'metara'],
      zone150: '50 do 150 metara',
      zone300: '150 do 300 metara',
      beyond: 'iza 300 metara',
      noPowerBoats: ['motorne', 'brodice', 'ne smiju', '(osim', 'pristajanja)'],
      knotsMax: 'čvorova najviše',
      planing: 'glisiranje',
      planingNote: 'dozvoljeno ako nije zabranjeno',
      diver: 'ronilac: obiđi najmanje 50 metara',
      beaches: 'Od ograde uređene plaže drži najmanje 50 metara, od prirodne plaže 150 metara.',
      vessels:
        'Jahte ne smiju bliže obali od 150 metara, brodovi od 300 metara. Brodice na vesla smiju i bliže od 50 metara.',
      caption: 'Brojevi vrijede ako lokalnim propisom kapetanije nije drugačije određeno.',
    },
    key: {
      title: 'Zapamti brojeve',
      items: [
        'Do 150 metara od obale najviše 5 čvorova, od 150 do 300 metara najviše 8 čvorova.',
        'Glisirati se smije tek iza 300 metara od obale.',
        'Motorne brodice i jedrilice ne smiju bliže obali od 50 metara, osim pri pristajanju i isplovljavanju.',
        'Ronioca označava crveno-bijela plutača ili zastava, svako plovilo ga obilazi na najmanje 50 metara.',
        'Kupači se na prirodnoj plaži smiju udaljiti do 100 metara od obale.',
        'Kod brzine veće od 20 čvorova voditelj nosi sigurnosnu narukvicu (prekidač motora), a osobe na otvorenom dijelu prsluke.',
      ],
    },
    dutiesTitle: 'Ostale obveze voditelja',
    duties: [
      {
        title: 'Alkohol',
        text: 'Voditelj ne smije upravljati brodicom pod utjecajem alkohola, droga ili lijekova koji smanjuju sposobnost. Kazne su visoke, a kapetanija može oduzeti uvjerenje.',
      },
      {
        title: 'Pomoć na moru',
        text: 'Svaki voditelj je dužan pružiti pomoć osobi u opasnosti na moru ako time ne dovodi u ozbiljnu opasnost svoju brodicu i ljude na njoj.',
      },
      {
        title: 'Pomorska nezgoda',
        text: 'Sudar, nasukanje, požar ili ozljedu treba bez odgađanja prijaviti najbližoj lučkoj kapetaniji ili ispostavi.',
      },
      {
        title: 'Broj osoba',
        text: 'Na brodici ne smije biti više osoba ni tereta od dopuštenog u dozvoli za plovidbu.',
      },
    ],
  },
  equipment: {
    intro:
      'Što mora biti na brodici prije isplovljavanja. Točan popis opreme ovisi o duljini brodice i području plovidbe upisanom u dozvolu.',
    documentsTitle: 'Dokumenti na brodici',
    documents: [
      {
        title: 'Dozvola za plovidbu',
        text: 'Isprava brodice: oznaka, vlasnik, dopušteni broj osoba, područje plovidbe i motor.',
      },
      {
        title: 'Uvjerenje voditelja brodice',
        text: 'Tvoja „vozačka“. Mora odgovarati kategoriji i namjeni brodice.',
      },
      {
        title: 'Polica osiguranja',
        text: 'Obvezno osiguranje od odgovornosti za brodice s motorom iznad propisane snage.',
      },
      {
        title: 'Oznaka brodice',
        text: 'Slovni dio (luka upisa) i broj iz očevidnika, ispisani na oba boka pramca.',
      },
    ],
    safetyTitle: 'Oprema za sigurnost',
    kit: {
      ariaLabel:
        'Osnovna oprema: prsluk, kolut za spašavanje, vatrogasni aparat, sidro, vesla, baklje, svjetiljka, kutija prve pomoći, vjedro',
      lifejacket: ['prsluk za svaku', 'osobu'],
      lifebuoy: ['kolut za', 'spašavanje'],
      extinguisher: ['vatrogasni', 'aparat'],
      anchor: ['sidro s', 'konopom'],
      oars: ['vesla ili', 'pomoćni pogon'],
      flares: ['baklje i', 'dimni signal'],
      firstAid: ['kutija prve', 'pomoći'],
      torch: ['svjetiljka,', 'zviždaljka, vjedro'],
      caption:
        'Brodica brža od 20 čvorova mora imati i reflektor za radar, kako bi je veći brodovi vidjeli na radaru.',
    },
    key: {
      title: 'Prije svakog isplovljavanja',
      text: 'Provjeri vremensku prognozu, gorivo (pravilo trećina: trećina za odlazak, trećina za povratak, trećina rezerve), ispravnost motora i hlađenja, opremu i kaži nekome na kopnu kamo ideš i kad se vraćaš.',
    },
  },
};
