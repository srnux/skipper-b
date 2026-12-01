import type { Messages } from '../messages';

/** Impresum i izjava o privatnosti, prijevod mjerodavne njemačke verzije (de/legal.ts). */
export const legal: Messages['legal'] = {
  bindingNote: 'Ovo je prijevod. Pravno je mjerodavna njemačka verzija.',
  updated: 'Stanje: prosinac 2026.',
  imprint: [
    {
      heading: 'Podaci prema § 5 DDG (njemački Zakon o digitalnim uslugama)',
      paragraphs: ['Luka Engels', 'Hamburg, Njemačka'],
    },
    {
      heading: 'Kontakt',
      paragraphs: [],
      links: [
        { label: 'E-pošta: luka.engels@outlook.de', href: 'mailto:luka.engels@outlook.de' },
        { label: 'Web: luka-engels.de', href: 'https://luka-engels.de' },
      ],
    },
    {
      heading: 'Odgovoran za sadržaj prema § 18 st. 2 MStV (njemački Međudržavni ugovor o medijima)',
      paragraphs: ['Luka Engels, adresa kao gore.'],
    },
    {
      heading: 'Vrsta ponude',
      paragraphs: [
        'Ova stranica je privatna, nekomercijalna i besplatna pomoć za pripremu ispita za voditelja brodice B kategorije u Hrvatskoj. Ne nude se i ne oglašavaju nikakva roba ni usluge.',
        'Sadržaj nije službeni ispitni materijal. Propisi se mijenjaju. Mjerodavni su važeći propisi i podaci nadležne lučke kapetanije.',
      ],
    },
    {
      heading: 'Odgovornost za sadržaj',
      paragraphs: [
        'Sadržaj ovih stranica izrađen je pažljivo. Ipak se ne može jamčiti da je točan, potpun i ažuran. Kao pružatelj usluge prema § 7 st. 1 DDG odgovoran sam za vlastiti sadržaj na ovim stranicama prema općim zakonima. Prema §§ 8 do 10 DDG kao pružatelj usluge nisam dužan nadzirati prenesene ili pohranjene tuđe informacije niti tražiti okolnosti koje upućuju na nezakonitu djelatnost.',
      ],
    },
    {
      heading: 'Odgovornost za poveznice',
      paragraphs: [
        'Ova stranica sadrži poveznice na vanjske stranice trećih osoba, na primjer na GitHub za prijavu grešaka. Na njihov sadržaj nemam utjecaja. Za sadržaj povezanih stranica uvijek je odgovoran njihov pružatelj ili vlasnik. U trenutku povezivanja nisu bile vidljive povrede zakona. Ako se sazna za povrede, takve poveznice bit će odmah uklonjene.',
      ],
    },
    {
      heading: 'Autorsko pravo',
      paragraphs: [
        'Sadržaj i djela koja je izradio vlasnik stranice podliježu njemačkom autorskom pravu. Prilozi trećih osoba označeni su kao takvi. Umnožavanje, obrada, širenje i svaka vrsta korištenja izvan granica autorskog prava zahtijevaju pisanu suglasnost.',
        'Vježbovne karte i svi crteži su vlastiti rad. Područja na vježbovnim kartama su izmišljena, ništa nije preuzeto iz službenih pomorskih karata ni udžbenika.',
      ],
    },
  ],
  privacy: [
    {
      heading: 'Voditelj obrade',
      paragraphs: [
        'Voditelj obrade u smislu GDPR-a (Opća uredba o zaštiti podataka) je Luka Engels. Potpuni podaci za kontakt nalaze se u impresumu.',
      ],
      links: [{ label: 'Impresum', href: 'route:imprint' }],
    },
    {
      heading: 'Načelo',
      paragraphs: [
        'Ova stranica namjerno ne prati posjetitelje. Ne postavlja kolačiće, ne koristi usluge analize ni mjerenja posjećenosti, oglasne mreže, i ne izrađuje profile posjetitelja.',
        'Sav sadržaj dolazi s ovog poslužitelja: fontovi, vježbovne karte i grafike. Fontovi se ne učitavaju s Google Fontsa, pa se tvoja IP adresa (adresa internetskog protokola) ne šalje Googleu. Zvučne signale stvara sam tvoj preglednik, ne učitavaju se zvučne datoteke trećih osoba.',
      ],
    },
    {
      heading: 'Smještaj stranice i zapisi poslužitelja',
      paragraphs: [
        'Ovu stranicu poslužuje GitHub Pages, usluga tvrtke GitHub Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, SAD. Kad otvoriš stranicu, GitHub obrađuje tehnički nužne podatke o vezi, posebno:',
        'Ova obrada je tehnički nužna za rad i sigurnost stranice. Pravna osnova je čl. 6 st. 1 t. f GDPR-a, moj legitimni interes za stabilno i sigurno pružanje stranice. Na trajanje i opseg tih zapisa nemam utjecaja. Budući da GitHub obrađuje podatke i u SAD-u, prijenos se temelji na standardnim ugovornim klauzulama Europske komisije i na GitHubovoj certifikaciji prema okviru EU-US Data Privacy Framework.',
      ],
      list: [
        'IP adresa uređaja koji šalje zahtjev',
        'datum i vrijeme pristupa',
        'zatražena datoteka i količina prenesenih podataka',
        'adresa stranice s koje dolaziš te podaci o pregledniku i operacijskom sustavu',
      ],
      links: [
        {
          label: 'GitHubova izjava o privatnosti (na engleskom)',
          href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
        },
      ],
    },
    {
      heading: 'Prijava grešaka na GitHubu',
      paragraphs: [
        'Za ispravke nema kontaktnog obrasca. Poveznica za prijavu greške na dnu svake stranice vodi na GitHub Issues. Podaci se šalju GitHubu tek kad klikneš tu poveznicu. Ono što tamo napišeš javno je vidljivo i podliježe GitHubovoj izjavi o privatnosti.',
      ],
    },
    {
      heading: 'Spremanje u tvom pregledniku',
      paragraphs: [
        'Stranica sprema nekoliko postavki u lokalnu pohranu tvog preglednika (Local Storage), da vrijede i pri sljedećem posjetu. Ništa se ne sprema dok sam ne upotrijebiš tu mogućnost. Podaci ostaju na tvom uređaju i ne šalju se ni meni ni trećim osobama:',
        'To spremanje je nužno za mogućnost koju si izričito odabrao, pa ne traži privolu, na temelju § 25 st. 2 br. 2 TDDDG (njemački Zakon o zaštiti podataka u telekomunikacijama i digitalnim uslugama). Zapise možeš bilo kada ukloniti tako da u pregledniku obrišeš podatke stranice skipper.luka-engels.de.',
      ],
      list: [
        '„skipper-theme“: odabrana tema, svijetla ili tamna. Za „Auto“ se ništa ne sprema.',
        '„skipper-learned“: teme koje si označio kao naučene',
        '„skipper-quiz-size“: odabrani broj pitanja u kvizu',
        '„skipper-trainer-mode“: odabrani način u trenažeru svjetala',
      ],
    },
    {
      heading: 'Tvoja prava',
      paragraphs: [
        'Imaš pravo na pristup podacima koji se o tebi čuvaju (čl. 15 GDPR-a), na ispravak (čl. 16), na brisanje (čl. 17), na ograničenje obrade (čl. 18), na prenosivost podataka (čl. 20) te pravo na prigovor obradi koja se temelji na legitimnom interesu (čl. 21).',
        'Za ostvarivanje tih prava dovoljna je obična poruka na e-adresu iz impresuma. Neovisno o tome možeš podnijeti pritužbu nadzornom tijelu za zaštitu podataka, za Hamburg je to Hamburški povjerenik za zaštitu podataka i slobodu informiranja.',
      ],
    },
    {
      heading: 'Šifriranje',
      paragraphs: [
        'Ova stranica se poslužuje isključivo preko HTTPS-a (sigurni protokol za prijenos hiperteksta). Veza između tvog preglednika i poslužitelja je šifrirana.',
      ],
    },
  ],
};
