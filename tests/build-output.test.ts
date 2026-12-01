/**
 * Checks of the built site in dist/. Run `pnpm build` first, then `pnpm test:build`.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const DIST = resolve(import.meta.dirname, '..', 'dist');
const SITE = 'https://skipper.luka-engels.de';
const read = (file: string) => readFileSync(resolve(DIST, file), 'utf8');

const SLUGS = [
  '',
  'boat-and-rules/',
  'collision-avoidance/',
  'lights-and-sound/',
  'buoyage/',
  'navigation/',
  'chart-work/',
  'weather-and-safety/',
  'seamanship/',
  'quiz/',
];

describe.each(SLUGS)('Croatian page /hr/%s', (slug) => {
  const html = read(`hr/${slug}index.html`);

  it('is Croatian with its own canonical and hreflang', () => {
    expect(html).toContain('<html lang="hr-HR">');
    expect(html).toContain(`<link rel="canonical" href="${SITE}/hr/${slug}">`);
    expect(html).toContain(`<link rel="alternate" hreflang="hr-HR" href="${SITE}/hr/${slug}">`);
    expect(html).toContain('<meta property="og:locale" content="hr_HR">');
  });

  it('has one title, one description and prerendered content', () => {
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/<meta name="description"/g)).toHaveLength(1);
    expect(html).toMatch(/<div id="root"><header/);
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
  });

  it('opens with the hero and its chart style art', () => {
    expect(html.match(/class="hero-art"/g)).toHaveLength(1);
    expect(html.indexOf('hero-art')).toBeLessThan(html.indexOf('<h1'));
  });

  it('applies the theme before paint, exactly once', () => {
    expect(html.match(/skipper-theme/g)).toHaveLength(1);
  });

  it('carries the not official note and the error report link', () => {
    expect(html).toContain('Ovo nije službeni ispitni materijal.');
    expect(html).toContain('https://github.com/srnux/skipper-b/issues/new');
  });

  it('makes no requests to other origins', () => {
    const urls = [...html.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1] as string);
    const external = urls.filter(
      (u) => !u.startsWith(SITE) && !u.startsWith('https://github.com/srnux/skipper-b'),
    );
    expect(external).toEqual([]);
    expect(html).not.toContain('fonts.googleapis.com');
  });

  it('has no English leaking into the page', () => {
    expect(html).not.toMatch(/>(Coming soon|Mark as learned|Topics|Previous|Next)</);
  });
});

describe('buoyage page', () => {
  const html = read('hr/buoyage/index.html');

  it('has the prose and every card description without JavaScript', () => {
    expect(html).toContain('Europa i Jadran koriste sustav IALA A (Međunarodno udruženje');
    expect(html).toContain('Kardinalne oznake: stošci pokazuju gdje je crno');
    for (const text of [
      'Lateralna lijeva',
      'Osamljena opasnost',
      'Postavljena na samu opasnost',
      'Nova podrtina ili opasnost još nije na kartama.',
    ]) {
      expect(html).toContain(text);
    }
  });

  it('shows light characters in Croatian notation', () => {
    expect(html).toContain('B K Bl (6) + D Bl 15s');
    expect(html).toContain('B Bl (2) 5s');
    expect(html).not.toContain('Q(6)+LFl');
  });

  it('draws ten buoys and the harbour entry', () => {
    expect(html.match(/viewBox="0 0 160 230"/g)).toHaveLength(10);
    expect(html).toContain('aria-label="Ulazak u luku: crvene oznake lijevo, zelene desno"');
  });

  it('marks the marks asked at the exam', () => {
    // Five cards plus the cardinal key box.
    expect(html.match(/Pitano na ispitu/g)).toHaveLength(6);
  });
});

describe('boat and rules page', () => {
  const html = read('hr/boat-and-rules/index.html');

  it('has all three topics with headings and learned buttons', () => {
    for (const id of ['boat', 'regulations', 'equipment']) {
      expect(html).toContain(`id="${id}"`);
      expect(html).toContain(`id="${id}-title"`);
    }
    expect(html.match(/Označi kao naučeno/g)).toHaveLength(3);
  });

  it('has the diagrams and the key numbers without JavaScript', () => {
    expect(html).toContain('aria-label="Brodica odozgo s oznakama pramca');
    expect(html).toContain('aria-label="Pojasevi uz obalu');
    expect(html).toContain('aria-label="Osnovna oprema');
    expect(html).toContain(
      'Do 150 metara od obale najviše 5 čvorova, od 150 do 300 metara najviše 8 čvorova.',
    );
    expect(html).not.toContain('U pripremi');
  });
});

describe('collision avoidance page', () => {
  const html = read('hr/collision-avoidance/index.html');

  it('shows all three basic situations without JavaScript', () => {
    for (const label of [
      'Dva broda plove jedan prema drugom',
      'Brod A vidi brod B',
      'Brod koji prestiže dolazi',
    ]) {
      expect(html).toContain(`aria-label="${label}`);
    }
    expect(html).toContain('Križanje kurseva');
  });

  it('has the priority ladder in order', () => {
    const at = (s: string) => html.indexOf(s);
    const ladder = [
      'Brod koji ne može manevrirati</th>',
      'Brod ograničene sposobnosti manevriranja',
      'Brod ograničen gazom',
      'Ribarski brod u ribolovu</th>',
      'Jedrilica pod jedrima',
      'Motorni brod</th>',
    ];
    for (let i = 1; i < ladder.length; i++)
      expect(at(ladder[i - 1] as string)).toBeLessThan(at(ladder[i] as string));
  });

  it('has the scenario player and every solution in the HTML', () => {
    expect(html.match(/class="sc-boat/g)).toHaveLength(3);
    expect(html.match(/<details/g)).toHaveLength(9);
    expect(html).toContain('B prolazi prvi jer se ne obazire na prednost.');
    expect(html).toContain('To pravilo dolazi iz lučkih propisa (red u luci), a ne iz pravila COLREG.');
    expect(html).not.toContain('na cijeloj obali');
  });
});

describe('lights and sound page', () => {
  const html = read('hr/lights-and-sound/index.html');

  it('has the light arcs, the ranges and all fifteen light cards without JavaScript', () => {
    expect(html).toContain('jarbolno bijelo 225°');
    expect(html).toContain('krmeno bijelo 135°');
    expect(html).toContain('1 nautička milja');
    expect(html.match(/class="flip-static"/g)).toHaveLength(15);
    expect(html).toContain('žuto bljeskajuće sveokolno svjetlo');
  });

  it('marks the air-cushion vessel as asked at the exam', () => {
    expect(html.match(/Pitano na ispitu/g)).toHaveLength(2);
  });

  it('prerenders a fixed first trainer round and both signal tables', () => {
    expect(html).toContain('Trenažer svjetala i dnevnih znakova');
    expect(html).toContain('Noću: što vidiš?');
    expect(html.match(/Slušaj: /g)).toHaveLength(13);
    expect(html).toContain('Tegljeni brod s posadom, odmah nakon signala tegljača');
  });
});

describe('navigation page', () => {
  const html = read('hr/navigation/index.html');

  it('has both topics, the globe and the chart excerpt', () => {
    expect(html).toContain('id="navigation-title"');
    expect(html).toContain('id="compass-title"');
    expect(html).toContain('aria-label="Geografska širina i dužina');
    expect(html).toContain('HHI (Hrvatski hidrografski institut)');
  });

  it('prerenders both worked examples', () => {
    expect(html).toContain('Udaljenost: <strong>9</strong> nautičkih milja');
    expect(html).toContain('PK (pravi kurs) = 126°');
    expect(html).toContain('MK (magnetski kurs) = KK + devijacija = 120° + 2° = <strong>122°</strong>');
  });

  it('links to chart work', () => {
    expect(html).toContain('href="/hr/chart-work/"');
  });
});

describe('chart work page', () => {
  const html = read('hr/chart-work/index.html');
  const year = new Date().getFullYear();

  it('crops the practice charts by viewBox from files that are in the build', () => {
    const hrefs = [...html.matchAll(/<image href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs).toHaveLength(11);
    for (const h of new Set(hrefs)) expect(existsSync(resolve(DIST, (h as string).slice(1)))).toBe(true);
    expect(html).toContain('viewBox="90 955 365 167"');
  });

  it('prerenders the variation and the worked example for the build year', () => {
    expect(html).toContain(`Varijacija za vježbovnu kartu 1 u ${year}.`);
    expect(html).toContain('(42°42,7&#x27; sjeverno, 18°07,0&#x27; istočno)');
    expect(html).toContain(
      'Pravi kurs <strong>184°</strong>, udaljenost <strong>2,5 nautičke milje</strong>',
    );
  });

  it('prerenders the twelve rhythms and a readable lamp', () => {
    expect(html.match(/aria-label="Pokaži u simulatoru/g)).toHaveLength(12);
    expect(html).toContain('id="lamp-select"');
    expect(html).toContain('bijelo, bljeskovi u skupini od 2, period 10 sekundi, visina 21 metar');
  });

  it('prerenders the workbench as a lazy chart image with a note, without preloading it', () => {
    expect(html).toContain('id="workbench-title"');
    expect(html).toMatch(/<img src="\/charts\/hr\/chart-1\.svg"[^>]*loading="lazy"/);
    expect(html).not.toContain('rel="preload" as="image"');
  });

  it('marks the three parts asked at the exam', () => {
    expect(html.match(/Pitano na ispitu/g)?.length).toBeGreaterThanOrEqual(3);
  });
});

describe('weather and safety page', () => {
  const html = read('hr/weather-and-safety/index.html');

  it('has both topics and every wind description without JavaScript', () => {
    expect(html).toContain('id="weather-title"');
    expect(html).toContain('id="safety-title"');
    for (const w of ['Tramontana', 'Bura', 'Levant', 'Jugo', 'Oštro', 'Lebić', 'Pulenat', 'Maestral']) {
      expect(html).toContain(`<h3 class="font-grotesk text-2xl font-medium">${w}</h3>`);
    }
    expect(html).not.toMatch(/class="hidden"><h3 class="font-grotesk text-2xl/);
  });

  it('prerenders the Beaufort table and the emergency numbers', () => {
    expect(html).toContain('<td class="py-3 pr-4 text-soft">48 i više</td>');
    expect(html).toContain('Kanal 16');
    expect(html).toContain('Telefon 195');
    expect(html).toContain('aria-label="Manevar prilaska čovjeku u moru');
  });
});

describe('seamanship page', () => {
  const html = read('hr/seamanship/index.html');

  it('has both topics, the anchoring drawing and the corrected mooring', () => {
    expect(html).toContain('id="seamanship-title"');
    expect(html).toContain('id="engine-title"');
    expect(html).toContain('aria-label="Sidrenje: brodica pramcem u vjetar');
    expect(html).toContain('lanac: 3 do 5 puta d');
    expect(html.indexOf('Prvo veži privjetrinsku')).toBeLessThan(
      html.indexOf('Tek onda dotegni krmene cime'),
    );
  });
});

describe('quiz page', () => {
  const html = read('hr/quiz/index.html');

  it('prerenders all 49 questions with their solutions for readers without JavaScript', () => {
    expect(html.match(/<summary/g)).toHaveLength(49);
    expect(html).toContain('Prikaži rješenje');
    expect(html).toContain(`Kolika je u ${new Date().getFullYear()}. godini?`);
  });

  it('marks questions on content asked at the exam', () => {
    expect(html.match(/Pitano na ispitu/g)?.length).toBeGreaterThanOrEqual(7);
  });
});

describe('site files', () => {
  it('redirects / to Croatian while English is not built', () => {
    const html = read('index.html');
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=/hr/">');
    expect(html).toContain('noindex');
  });

  it('has a 404 page that is not indexed', () => {
    const html = read('404.html');
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).toContain('data-route="404"');
    expect(html).toContain('Stranica nije pronađena');
  });

  it('ships the custom domain and no Jekyll', () => {
    expect(read('CNAME').trim()).toBe('skipper.luka-engels.de');
    expect(existsSync(resolve(DIST, '.nojekyll'))).toBe(true);
  });
});
