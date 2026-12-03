/**
 * pnpm og: write the share card (og:image) of every study page in every built
 * language to dist/og/<lang>/<slug or home>.png. Runs at the end of pnpm build.
 * The legal pages use the home card (cardPath in src/i18n/head.ts).
 * Also writes favicon.ico and apple-touch-icon.png from public/favicon.svg.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { BUILT_LANGS } from '../../src/i18n/dictionaries';
import { cardPath } from '../../src/i18n/head';
import { ROUTES } from '../../src/routes';
import { cardSvg } from './card';
import { faviconIco, renderPng, TOUCH_ICON_SIZE } from './icons';
import { woffToSfnt } from './woff';

const ROOT = resolve(import.meta.dirname, '..', '..');
const DIST = resolve(ROOT, 'dist');

// The site's own fonts, converted for resvg. Latin and latin-ext cover Croatian and German.
const fontDir = mkdtempSync(join(tmpdir(), 'skipper-og-'));
const fontFiles: string[] = [];
for (const name of ['space-grotesk', 'inter'])
  for (const subset of ['latin', 'latin-ext'])
    for (const weight of [400, 700]) {
      const file = `${name}-${subset}-${weight}-normal`;
      const woff = readFileSync(resolve(ROOT, `node_modules/@fontsource/${name}/files/${file}.woff`));
      const out = join(fontDir, `${file}.ttf`);
      writeFileSync(out, woffToSfnt(woff));
      fontFiles.push(out);
    }

try {
  for (const lang of BUILT_LANGS)
    for (const { id } of ROUTES) {
      const png = new Resvg(cardSvg(lang, id, fontFiles), {
        font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Inter' },
      })
        .render()
        .asPng();
      const out = resolve(DIST, cardPath(lang, id).slice(1));
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, png);
      console.log(`og: ${cardPath(lang, id).slice(1)} (${(png.length / 1024).toFixed(0)} kB)`);
    }
} finally {
  rmSync(fontDir, { recursive: true, force: true });
}

const favicon = readFileSync(resolve(ROOT, 'public/favicon.svg'), 'utf8');
writeFileSync(resolve(DIST, 'favicon.ico'), faviconIco(favicon));
writeFileSync(resolve(DIST, 'apple-touch-icon.png'), renderPng(favicon, TOUCH_ICON_SIZE));
console.log('og: favicon.ico, apple-touch-icon.png');
