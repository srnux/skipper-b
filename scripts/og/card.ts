/**
 * The share card of a page (og:image): 1200 by 630, a black bar with the site
 * name like the header, the page's hero art in the light theme's sea and the
 * page title on the left. Composed as SVG here, rasterised by build.ts.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Resvg } from '@resvg/resvg-js';
import { HeroArt } from '../../src/components/heroes/HeroArt';
import { dictionaries, type BuiltLang } from '../../src/i18n/dictionaries';
import { SITE } from '../../src/i18n/head';
import type { StudyRouteId } from '../../src/routes';

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;
const BAR = 84;
const PAD = 56;
/** Title sizes to try, largest first, until the longest word fits the column. */
const TITLE_SIZES = [56, 52, 48, 44];
/** The art, scaled to the card below the bar, starts drawing at about x 470. */
const TITLE_WIDTH = 430;
const MAX_LINES = 5;

const ROOT = resolve(import.meta.dirname, '..', '..');

/**
 * Colours of the light theme from tokens.css: the white palette and the
 * fixed object colours. resvg knows no CSS variables, so they are inlined.
 */
export function lightThemeColours(css: string): Record<string, string> {
  const block = (selector: RegExp) => {
    const m = css.match(selector);
    if (!m?.[1]) throw new Error(`tokens.css: block ${selector} not found`);
    return m[1];
  };
  const vars: Record<string, string> = {};
  for (const body of [block(/\.tone-light\s*\{([^}]*)\}/), block(/\n:root\s*\{([^}]*)\}/)])
    for (const [, name, value] of body.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g))
      vars[name as string] = (value as string).trim();
  return vars;
}

const COLOURS = lightThemeColours(readFileSync(resolve(ROOT, 'src/styles/tokens.css'), 'utf8'));

export function resolveColours(svg: string, colours: Record<string, string> = COLOURS): string {
  const lookup = (name: string, seen: string[] = []): string => {
    const v = colours[name];
    if (!v) throw new Error(`Share card: unknown colour ${name}`);
    const inner = v.match(/^var\((--[a-z0-9-]+)\)$/);
    if (!inner) return v;
    if (seen.includes(name)) throw new Error(`Share card: colour loop at ${name}`);
    return lookup(inner[1] as string, [...seen, name]);
  };
  return svg
    .replace(/var\((--[a-z0-9-]+)\)/g, (_, name: string) => lookup(name))
    .replace(/class="font-grotesk"/g, 'font-family="Space Grotesk"');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const titleText = (text: string, size: number, x: number, y: number) =>
  `<text x="${x}" y="${y}" font-family="Space Grotesk" font-weight="700" font-size="${size}" fill="#000">${esc(text)}</text>`;

/** Width of a title line as resvg sets it, with the fonts the card uses. */
function measure(text: string, size: number, fontFiles: string[]): number {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200">${titleText(text, size, 0, 100)}</svg>`;
  const box = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false } }).getBBox();
  return box?.width ?? 0;
}

/**
 * Greedy word wrap to the title column, by measured width, at the largest
 * size where every word fits (long German compounds get a smaller size).
 */
export function wrapTitle(title: string, fontFiles: string[]): { size: number; lines: string[] } {
  const words = title.split(' ');
  const size = TITLE_SIZES.find((s) => words.every((w) => measure(w, s, fontFiles) <= TITLE_WIDTH));
  if (size === undefined) throw new Error(`Share card: a word of "${title}" is too wide`);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, size, fontFiles) > TITLE_WIDTH) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > MAX_LINES) throw new Error(`Share card: "${title}" needs ${lines.length} lines`);
  return { size, lines };
}

export function cardSvg(lang: BuiltLang, route: StudyRouteId, fontFiles: string[]): string {
  const m = dictionaries[lang];
  const art = renderToStaticMarkup(createElement(HeroArt, { route }))
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  // The art keeps its 1200 by 420 proportions, fills the height below the bar, pinned right.
  const scale = (CARD_HEIGHT - BAR) / 420;
  const artX = CARD_WIDTH - 1200 * scale;
  const { size, lines } = wrapTitle(m.routes[route].title, fontFiles);
  const lineHeight = size * 1.12;
  const top = BAR + (CARD_HEIGHT - BAR - lines.length * lineHeight) / 2 + size * 0.8;
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}">`,
    `<rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="var(--n-sea)"/>`,
    `<g transform="translate(${artX} ${BAR}) scale(${scale})">${art}</g>`,
    `<rect width="${CARD_WIDTH}" height="${BAR}" fill="#000"/>`,
    `<text x="${PAD}" y="${BAR / 2 + 10}" font-family="Space Grotesk" font-weight="700" font-size="28" fill="#fff">${esc(m.meta.siteName)}</text>`,
    `<text x="${CARD_WIDTH - PAD}" y="${BAR / 2 + 8}" text-anchor="end" font-family="Inter" font-size="20" fill="#d1d5db">${new URL(SITE).host}</text>`,
    ...lines.map((l, i) => titleText(l, size, PAD, top + i * lineHeight)),
    '</svg>',
  ].join('\n');
  return resolveColours(svg);
}
