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
 * Also writes dist/404.html, and while English is not built yet, a small
 * dist/index.html that sends / to the first built language.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

type ServerEntry = typeof import('../src/entry-server');

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');
const templatePath = resolve(DIST, 'index.html');

const entry = (await import(pathToFileURL(resolve(ROOT, 'dist-ssr/entry-server.js')).href)) as ServerEntry;
const template = readFileSync(templatePath, 'utf8');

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

const first = entry.BUILT_LANGS[0] as Lang;
write('404.html', page((entry.BUILT_LANGS as string[]).includes('en') ? ('en' as Lang) : first, null));

if (!(entry.BUILT_LANGS as string[]).includes('en')) {
  const target = entry.routePath(first, 'home');
  write(
    'index.html',
    `<!doctype html>\n<html lang="${entry.HTML_LANG[first]}">\n<head>\n<meta charset="UTF-8">\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0; url=${target}">\n<link rel="canonical" href="${target}">\n<title>${entry.dictionaries[first].meta.siteName}</title>\n</head>\n<body>\n<p><a href="${target}">${entry.dictionaries[first].meta.siteName}</a></p>\n</body>\n</html>\n`,
  );
}

rmSync(resolve(ROOT, 'dist-ssr'), { recursive: true, force: true });
