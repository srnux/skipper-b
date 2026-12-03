import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { Resvg } from '@resvg/resvg-js';
import { ROUTES } from '../../src/routes';
import { BUILT_LANGS } from '../../src/i18n/dictionaries';
import { CARD_HEIGHT, CARD_WIDTH, cardSvg, lightThemeColours, resolveColours, wrapTitle } from './card';
import { faviconIco, ICO_SIZES, renderPng, TOUCH_ICON_SIZE } from './icons';
import { woffToSfnt } from './woff';

const ROOT = resolve(import.meta.dirname, '..', '..');
const woff = readFileSync(
  resolve(ROOT, 'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-ext-700-normal.woff'),
);
const latin = readFileSync(
  resolve(ROOT, 'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
);
const dir = mkdtempSync(join(tmpdir(), 'skipper-og-test-'));
const fontFiles = [woff, latin].map((w, i) => {
  const f = join(dir, `f${i}.ttf`);
  writeFileSync(f, woffToSfnt(w));
  return f;
});

describe('woffToSfnt', () => {
  const ttf = woffToSfnt(woff);

  it('writes an sfnt with every table of the WOFF', () => {
    expect(ttf.readUInt32BE(0)).toBe(woff.readUInt32BE(4));
    expect(ttf.readUInt16BE(4)).toBe(woff.readUInt16BE(12));
    expect(ttf.length).toBe(woff.readUInt32BE(16));
  });

  it('keeps the head table intact', () => {
    const n = ttf.readUInt16BE(4);
    const entry = Array.from({ length: n }, (_, i) => 12 + i * 16).find(
      (o) => ttf.toString('latin1', o, o + 4) === 'head',
    );
    expect(entry).toBeDefined();
    const offset = ttf.readUInt32BE(entry! + 8);
    expect(ttf.readUInt32BE(offset + 12)).toBe(0x5f0f3cf5);
  });

  it('refuses anything that is not WOFF 1', () => {
    expect(() => woffToSfnt(Buffer.from('wOF2rest of file'))).toThrow();
  });
});

describe('share card', () => {
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it('takes the light theme colours from tokens.css and resolves chains', () => {
    const c = lightThemeColours(readFileSync(resolve(ROOT, 'src/styles/tokens.css'), 'utf8'));
    expect(c['--n-sea']).toBe('#d3e5ec');
    expect(c['--ink']).toBe('#000000');
    expect(c['--buoy-yellow']).toBe('#f2c230');
    expect(resolveColours('<path stroke="var(--rule)"/>', c)).toBe('<path stroke="#000000"/>');
  });

  it('fails on a colour it does not know', () => {
    expect(() => resolveColours('fill="var(--nope)"', {})).toThrow(/--nope/);
  });

  it('wraps the longest title in the column and keeps short ones on one line', () => {
    expect(wrapTitle('Manoeuvring, mooring, anchoring and engine', fontFiles).lines.length).toBeGreaterThan(
      2,
    );
    expect(wrapTitle('Kviz', fontFiles)).toEqual({ size: 56, lines: ['Kviz'] });
  });

  it('sets a long German compound smaller instead of letting it run into the art', () => {
    expect(wrapTitle('Kollisionsverhütung', fontFiles).size).toBeLessThan(56);
  });

  it.each(BUILT_LANGS.flatMap((lang) => ROUTES.map((r) => [lang, r.id] as const)))(
    '%s %s: a complete SVG without CSS variables',
    (lang, route) => {
      const svg = cardSvg(lang, route, fontFiles);
      expect(svg).not.toContain('var(');
      expect(svg).not.toContain('class=');
      const size = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false } });
      expect([size.width, size.height]).toEqual([CARD_WIDTH, CARD_HEIGHT]);
    },
  );
});

describe('icons', () => {
  const svg = readFileSync(resolve(ROOT, 'public/favicon.svg'), 'utf8');

  it('draws favicon.ico with a 16, 32 and 48 pixel PNG', () => {
    const ico = faviconIco(svg);
    expect([ico.readUInt16LE(0), ico.readUInt16LE(2), ico.readUInt16LE(4)]).toEqual([0, 1, 3]);
    ICO_SIZES.forEach((size, i) => {
      const o = 6 + i * 16;
      expect(ico.readUInt8(o)).toBe(size);
      const png = ico.subarray(ico.readUInt32LE(o + 12), ico.readUInt32LE(o + 12) + ico.readUInt32LE(o + 8));
      expect(png.toString('latin1', 1, 4)).toBe('PNG');
      expect(png.readUInt32BE(16)).toBe(size);
    });
  });

  it('draws an opaque 180 pixel touch icon', () => {
    const png = renderPng(svg, TOUCH_ICON_SIZE);
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);
    const pixels = new Resvg(svg, { fitTo: { mode: 'width', value: 180 } }).render().pixels;
    expect(pixels.every((v, i) => i % 4 !== 3 || v === 255)).toBe(true);
  });
});
