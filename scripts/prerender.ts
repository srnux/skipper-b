/**
 * Prerender every route in every built language.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 * For each page it takes the built dist/index.html as the template, swaps the
 * head block for that page's head, sets <html lang>, renders <App /> into the
 * root and writes dist/<lang>/<slug>/index.html (English without the prefix).
 * The client then hydrates that markup. Search engines, screen readers and
 * visitors without JavaScript get the full text.
 *
 * Also writes dist/404.html (English), dist/sitemap.xml with hreflang
 * alternates and lastmod (scripts/lastmod.ts) and dist/llms.txt, a plain
 * text map of the site for language models.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { contentFiles, hasFullHistory, lastCommitDate } from './lastmod';

type ServerEntry = typeof import('../src/entry-server');

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');
const templatePath = resolve(DIST, 'index.html');

const entry = (await import(pathToFileURL(resolve(ROOT, 'dist-ssr/entry-server.js')).href)) as ServerEntry;
// The stylesheet (about 20 kB, 5 kB compressed) goes inline into every page,
// so the first paint waits for no second request. Fonts stay separate files.
const template = (() => {
  const html = readFileSync(templatePath, 'utf8');
  const links = [...html.matchAll(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g)];
  if (links.length !== 1) throw new Error(`Prerender failed: expected one stylesheet, found ${links.length}`);
  const [tag, href] = links[0] as unknown as [string, string];
  const css = readFileSync(resolve(DIST, href.slice(1)), 'utf8').replace(/<\/style/gi, '<\\/style');
  return html.replace(tag, `<style>${css}</style>`);
})();

function replaceOnce(html: string, needle: string, replacement: string, what: string): string {
  const at = html.indexOf(needle);
  if (at === -1) throw new Error(`Prerender failed: ${what} not found in dist/index.html`);
  if (html.indexOf(needle, at + needle.length) !== -1)
    throw new Error(`Prerender failed: ${what} found twice`);
  return html.slice(0, at) + replacement + html.slice(at + needle.length);
}

type Lang = (typeof entry.BUILT_LANGS)[number];
type RouteId = (typeof entry.ROUTES)[number]['id'];

function page(lang: Lang, route: RouteId | null): string {
  let html = template;
  const start = html.indexOf(entry.HEAD_START);
  const end = html.indexOf(entry.HEAD_END);
  if (start === -1 || end === -1 || end < start)
    throw new Error('Prerender failed: i18n head markers not found');
  let head = entry.renderHead(lang, route ?? 'home');
  if (route === null) {
    // The 404 page: own title, no canonical, not indexed.
    const m = entry.dictionaries[lang];
    head = [
      entry.HEAD_START,
      `<title>${m.ui.notFoundTitle} | ${m.meta.siteName}</title>`,
      `<meta name="robots" content="noindex">`,
      ...head.split('\n').filter((l) => l.includes('<script>')),
      entry.HEAD_END,
    ].join('\n    ');
  }
  html = html.slice(0, start) + head + html.slice(end + entry.HEAD_END.length);
  html = replaceOnce(html, '<html lang="en">', `<html lang="${entry.HTML_LANG[lang]}">`, '<html lang="en">');
  const root = route === null ? `<div id="root" data-lang="${lang}" data-route="404">` : '<div id="root">';
  return replaceOnce(
    html,
    '<div id="root"></div>',
    `${root}${entry.render(lang, route)}</div>`,
    '<div id="root"></div>',
  );
}

function write(file: string, html: string): void {
  const out = resolve(DIST, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html, 'utf8');
  console.log(`prerender: ${relative(ROOT, out)} (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
}

for (const lang of entry.BUILT_LANGS) {
  for (const route of entry.ROUTES) write(entry.outputFile(lang, route.id), page(lang, route.id));
}

// One 404 page for the whole site, in the default language (English).
write('404.html', page('en' as Lang, null));

// ---- sitemap.xml: every page in every language, each with all its alternates.
const SITE = entry.SITE;
const url = (lang: Lang, route: RouteId) => `${SITE}${entry.routePath(lang, route)}`;
const fullHistory = hasFullHistory(ROOT);
if (!fullHistory) console.warn('prerender: shallow clone or no git, sitemap without lastmod');
const lastmod = (lang: Lang, route: RouteId) => {
  const date = fullHistory ? lastCommitDate(ROOT, contentFiles(lang, route)) : null;
  return date ? [`    <lastmod>${date}</lastmod>`] : [];
};
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entry.ROUTES.flatMap((r) =>
    entry.BUILT_LANGS.map((lang) =>
      [
        '  <url>',
        `    <loc>${url(lang, r.id)}</loc>`,
        ...lastmod(lang, r.id),
        ...entry.BUILT_LANGS.map(
          (l) => `    <xhtml:link rel="alternate" hreflang="${entry.HTML_LANG[l]}" href="${url(l, r.id)}"/>`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en' as Lang, r.id)}"/>`,
        '  </url>',
      ].join('\n'),
    ),
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(resolve(DIST, 'sitemap.xml'), sitemap, 'utf8');
console.log(`prerender: dist/sitemap.xml (${entry.ROUTES.length * entry.BUILT_LANGS.length} URLs)`);

// ---- llms.txt: what the site is and where each page lives, in every language.
const en = entry.dictionaries.en;
const llms = [
  `# ${en.meta.siteName}`,
  '',
  `> ${en.meta.siteDescription}`,
  '',
  "A free study site for the Croatian boat skipper licence, category B (Voditelj brodice B), by Luka Engels. It is not official exam material: regulations change, check them with the harbour master's office. Croatian is the source language, English and German are translations. Corrections go to https://github.com/srnux/skipper-b/issues.",
  '',
  ...entry.BUILT_LANGS.flatMap((lang) => {
    const m = entry.dictionaries[lang];
    return [
      `## ${m.meta.languageName}`,
      '',
      ...entry.ROUTES.map(
        (r) => `- [${m.routes[r.id].title}](${url(lang, r.id)}): ${m.routes[r.id].description}`,
      ),
      '',
    ];
  }),
].join('\n');
writeFileSync(resolve(DIST, 'llms.txt'), llms, 'utf8');
console.log('prerender: dist/llms.txt');

rmSync(resolve(ROOT, 'dist-ssr'), { recursive: true, force: true });
