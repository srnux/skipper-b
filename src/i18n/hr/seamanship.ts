import type { Messages } from '../messages';

/** Topics 14 and 15 of the prototype, lines 1069 to 1130. */
export const seamanship: Messages['seamanship'] = {
  intro: 'Kako se brodica ponaša pod motorom, kako pristati i kako sigurno usidriti.',
  cards: [
    {
      title: 'Učinak vijka',
      text: 'Desnokretni vijak pri vožnji krmom zanosi krmu ulijevo. Zato brodica s jednim motorom lakše pristaje lijevim bokom uz obalu.',
    },
    {
      title: 'Brodica nema kočnicu',
      text: 'Zaustavlja se vožnjom krmom. Prilazi obali sporo, onoliko brzo koliko treba da kormilo još djeluje.',
    },
    {
      title: 'Vjetar i struja',
      text: 'Pristaj protiv vjetra ili struje. Tako imaš više kontrole i možeš se zaustaviti bez jake vožnje krmom.',
    },
    {
      title: 'Izvanbrodski motor',
      text: 'Kormilariš okretanjem cijelog motora. Bez gasa nema ni kormilarenja.',
    },
  ],
  anchoring: {
    title: 'Sidrenje',
    ariaLabel:
      'Sidrenje: brodica pramcem u vjetar, sidro na dnu ispred pramca, duljina lanca tri do pet puta veća od dubine',
    depth: 'dubina d',
    chain: 'lanac: 3 do 5 puta d',
    rope: 'konop: 5 do 7 puta d, a u jakom vjetru više',
    bottom: 'dno: pijesak i mulj dobro drže',
    wind: 'vjetar',
    steps: [
      'Izaberi sidrište zaštićeno od vjetra koji puše i koji je najavljen, s dnom od pijeska ili mulja. Izbjegavaj livade posidonije i kamenje.',
      'Priđi polako pramcem u vjetar i zaustavi se iznad mjesta gdje želiš sidro.',
      'Spuštaj sidro dok ne dotakne dno, zatim izdaj lanac dok brodica polako ide krmom.',
      'Kad je lanac izdan, kratko daj krmom da se sidro ukopa.',
      'Uzmi dvije oznake na obali i provjeravaj da se ne pomiču. Ako se pomiču, sidro „ore“ i treba ponoviti.',
    ],
  },
  mooring: {
    title: 'Vez krmom (mediteranski vez)',
    intro:
      'U marini se brodica veže krmom prema obali s dvije krmene cime, a pramac drži muring. To je deblji konop vezan preko lanca za betonski blok na dnu. Od muringa do obale vodi tanka uzica, vezana na obali pored samog veza.',
    steps: [
      'Priđi krmom polako. Blizu obale stavi motor u prazni hod.',
      'Prvo veži privjetrinsku krmenu cimu, zatim zavjetrinsku. Obje ostavi malo labave.',
      'Uzicu uzmi s obale kod krme (kukom ili ti je doda mornar). Vodi je s vanjske strane bokobrana prema pramcu i njome izvuci muring.',
      'Zategni muring i veži ga na pramčanu bitvu.',
      'Tek onda dotegni krmene cime, tako da krma ostane oko metar od obale.',
    ],
    warning: 'Pazi da ni uzica ni muring ne uđu u vijak.',
  },
  knots: {
    title: 'Čvorovi',
    cards: [
      {
        title: 'Osmica',
        text: 'Zaustavni čvor na kraju konopa, da konop ne iscuri kroz koloturnik ili okov.',
      },
      {
        title: 'Pasica',
        text: 'Petlja koja se ne steže i lako se odvezuje. Za vezivanje oko stupa i za spašavanje čovjeka iz mora.',
      },
      {
        title: 'Volta na bitvi',
        text: 'Vezivanje cime za bitvu: obilazak, nekoliko osmica preko krakova i završni zahvat.',
      },
      {
        title: 'Okretaj i dva polušlaga',
        text: 'Vezivanje za prsten, stup ili kolut. Drži pod opterećenjem i lako se odveže.',
      },
      { title: 'Škotski uzao', text: 'Spajanje dvaju konopa, i kad su različite debljine.' },
    ],
  },
};

export const engine: Messages['engine'] = {
  intro: 'Osnove koje sprečavaju najčešće kvarove na moru.',
  cards: [
    {
      title: 'Kontrolni mlaz vode',
      text: 'Motor hlađen morem izbacuje mlaz vode. Ako mlaza nema, odmah ugasi motor: začepljen usis (vrećica, alge) ili istrošen rotor pumpe dovode do pregrijavanja.',
    },
    {
      title: 'Benzinske pare',
      text: 'Teže su od zraka i skupljaju se na dnu brodice. Prije paljenja unutrašnjeg benzinskog motora prozrači motorni prostor, inače prijeti eksplozija.',
    },
    {
      title: 'Točenje goriva',
      text: 'Motor ugašen, nitko ne puši, putnici na kopnu. Ne točiti do vrha jer se gorivo širi na suncu. Obriši proliveno gorivo.',
    },
    {
      title: 'Dvotaktni i četverotaktni',
      text: 'Dvotaktnom motoru ulje se dodaje u gorivo ili ga miješa pumpa. Četverotaktni ima ulje u karteru i treba mu provjeravati razinu.',
    },
    {
      title: 'Paljenje',
      text: 'Ručica gasa u praznom hodu, sigurnosna narukvica pričvršćena, otvoren odušak spremnika goriva i stisnuta pumpica na crijevu.',
    },
    {
      title: 'Motor se gasi ili ne pali',
      text: 'Najčešće: nema goriva, zatvoren odušak spremnika, zrak u crijevu, prljav filter goriva, mokra ili istrošena svjećica.',
    },
  ],
};
