/**
 * The practice chart drawing library, ported from vk.py: frame, graduated
 * borders, land, isobaths, soundings, lights, buoys and the other symbols,
 * compass rose and title block. Labels come from the dictionaries, light
 * characters are written in the page language's notation.
 */
import type { ChartLight, ChartObjectKind } from '../../src/data/charts';
import type { Messages } from '../../src/i18n/messages';
import { fmt } from '../../src/i18n/format';
import { buffer, exterior, f0, f1, Land, ringsPath, type Pt, type Ring } from './geometry';
import { PyRandom } from './rng';

export const INK = '#24394a';
export const MG = '#A3215F';
export const LAND = '#EEDB9E';
export const COAST = '#3a3a2a';
export const B5 = '#b4d9e8';
export const B10 = '#d5ebf3';
export const ISO = '#7aa9bf';
const COL: Record<string, string> = {
  r: '#D32F2F',
  g: '#2E7D32',
  y: '#F2C230',
  k: '#111',
  w: '#fff',
  b: '#1E5BB8',
};

/** Generic fonts only: the chart is loaded as an image, page fonts do not reach it. */
export const FONT = 'Arial, sans-serif';
export const STYLE = `.cn{font-family:"Arial Narrow",Arial,sans-serif}.snd{font-family:"Arial Narrow",Arial,sans-serif;font-style:italic;font-size:15px;fill:${INK}}.nm{font-family:"Arial Narrow",Arial,sans-serif;fill:${INK}}`;

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pyRound = (v: number) => Math.round(v);
const pad2 = (n: number) => String(n).padStart(2, '0');

export type Labels = Messages['chartFile'];
export type Anchor = 'start' | 'middle' | 'end';
export type BuoyKind = 'port' | 'stbd' | 'N' | 'S' | 'E' | 'W' | 'iso' | 'safe' | 'spec' | 'new';

const BUOY_OBJECT: Record<BuoyKind, ChartObjectKind> = {
  port: 'lateralPort',
  stbd: 'lateralStarboard',
  N: 'cardinalN',
  S: 'cardinalS',
  E: 'cardinalE',
  W: 'cardinalW',
  iso: 'isolatedDanger',
  safe: 'safeWater',
  spec: 'special',
  new: 'newDanger',
};

export interface RenderOptions {
  title: string;
  subtitle: string;
  /** Variation as printed on the rose, for example 2°20'E 2016 (6'E). */
  variationText: string;
  variationDeg: number;
  rose: [number, number, number];
  seed?: number;
  contours?: [Ring, Pt, number[]][];
  soundings?: number;
  /** Ready soundings, for chart 1 which places them its own way (gen.py). */
  soundingsSvg?: string[];
  titleWidth?: number;
  halfMile?: boolean;
  /** Needle width, needle inset and variation text x on the rose. */
  roseStyle?: [number, number, number];
}

export class Chart {
  readonly X0: number;
  readonly X1: number;
  readonly Y0: number;
  readonly Y1: number;
  readonly W: number;
  readonly H: number;
  readonly kx: number;
  readonly ky: number;
  land: Ring[] = [];
  out: string[] = [];
  top: string[] = [];
  exc: [number, number, number, number][] = [];
  shoals: [number, number, number][] = [];
  letters: [number, number, string][] = [];
  lights: ChartLight[] = [];
  /** The soundings of the last render, to reuse them in other languages. */
  soundingsSvg: string[] = [];

  constructor(
    readonly lat0: number,
    readonly lat1: number,
    readonly lon0: number,
    readonly lon1: number,
    readonly labels: Labels,
    /** Light character in the notation of the page language. */
    readonly lightText: (character: string) => string,
    {
      W = 1400,
      X0 = 90,
      X1 = 1310,
      top = 90,
      ky,
      Y1,
      H,
    }: { W?: number; X0?: number; X1?: number; top?: number; ky?: number; Y1?: number; H?: number } = {},
  ) {
    this.X0 = X0;
    this.X1 = X1;
    this.kx = (X1 - X0) / (lon1 - lon0);
    this.ky = ky ?? this.kx / Math.cos((((lat0 + lat1) / 120) * Math.PI) / 180);
    this.Y0 = top + 18;
    this.Y1 = Y1 ?? this.Y0 + (lat1 - lat0) * this.ky;
    this.W = W;
    this.H = H ?? this.Y1 + 240;
  }

  P(lat: number, lon: number): Pt {
    return [this.X0 + (lon - this.lon0) * this.kx, this.Y1 - (lat - this.lat0) * this.ky];
  }

  ex(x0: number, y0: number, x1: number, y1: number) {
    this.exc.push([x0, y0, x1, y1]);
  }

  /**
   * A label. The exclusion box for soundings is sized from `layoutText`, the
   * Croatian text of the prototype, so soundings stay where they were and
   * are the same in every language.
   */
  t(
    x: number,
    y: number,
    txt: string,
    size = 15,
    anchor: Anchor = 'start',
    it = false,
    fill = INK,
    layoutText = txt,
  ) {
    this.top.push(
      `<text x="${f0(x)}" y="${f0(y)}" class="nm" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${it ? ' font-style="italic"' : ''}>${esc(txt)}</text>`,
    );
    const w = layoutText.length * size * 0.5;
    const x0 = anchor === 'start' ? x : anchor === 'middle' ? x - w / 2 : x - w;
    this.ex(x0 - 6, y - size - 4, x0 + w + 6, y + 6);
  }

  name(x: number, y: number, txt: string, size = 30, sp = 8, rot = 0, fill = COAST) {
    this.top.push(
      `<text x="${x}" y="${y}" class="cn" font-size="${size}" letter-spacing="${sp}" fill="${fill}" text-anchor="middle" transform="rotate(${rot} ${x} ${y})">${esc(txt)}</text>`,
    );
    const w = txt.length * (size * 0.6 + sp);
    this.ex(x - w / 2 - 6, y - size, x + w / 2 + 6, y + 8);
  }

  /** A lighthouse with its character and, for named ones, the place name. */
  light(
    x: number,
    y: number,
    ang: number,
    character: string,
    lx: number,
    ly: number,
    anchor: Anchor = 'start',
    place?: { name: string; x: number; y: number },
  ) {
    this.top.push(
      `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M0 0 C 8 -6 22 -10 34 -4 C 22 2 8 4 0 0 Z" transform="rotate(${ang})" fill="${MG}"/><path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#111"/></g>`,
    );
    this.ex(x - 30, y - 30, x + 30, y + 30);
    this.t(lx, ly, this.lightText(character), 14, anchor, false, INK, character);
    this.lights.push({
      kind: 'named',
      ...(place ? { place: place.name } : {}),
      x: pyRound(x),
      y: pyRound(y),
      character,
    });
    if (place) this.t(place.x, place.y, place.name, 16, anchor, true);
  }

  buoy(
    x: number,
    y: number,
    kind: BuoyKind,
    character?: string,
    lx?: number,
    ly?: number,
    anchor: Anchor = 'start',
  ) {
    const bands = {
      port: 'r',
      stbd: 'g',
      N: 'ky',
      S: 'yk',
      E: 'kyk',
      W: 'yky',
      iso: 'krk',
      safe: 'rw',
      spec: 'y',
      new: 'by',
    }[kind];
    const vert = kind === 'safe' || kind === 'new';
    const id = `bc${this.top.length}`;
    const body = 'M-7 -2 L-4 -20 L4 -20 L7 -2 Z';
    let g = `<g transform="translate(${f1(x)} ${f1(y)})"><circle cx="0" cy="0" r="2.6" fill="none" stroke="#111"/>`;
    g += `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})">`;
    if (vert) {
      for (let i = 0; i < 6; i++)
        g += `<rect x="${(-7 + (i * 14) / 6).toFixed(2)}" y="-20" width="${(14 / 6 + 0.3).toFixed(2)}" height="18" fill="${COL[bands[i % 2] as string]}"/>`;
    } else {
      const n = bands.length;
      [...bands].forEach((c, i) => {
        g += `<rect x="-7" y="${(-20 + (i * 18) / n).toFixed(2)}" width="14" height="${(18 / n + 0.3).toFixed(2)}" fill="${COL[c]}"/>`;
      });
    }
    g += `</g><path d="${body}" fill="none" stroke="#111" stroke-width=".8"/><line x1="0" y1="-20" x2="0" y2="-26" stroke="#111"/>`;
    const cu = (cy: number, up: boolean, c = '#111') =>
      up
        ? `<path d="M0 ${cy - 5} L5 ${cy + 4} L-5 ${cy + 4} Z" fill="${c}"/>`
        : `<path d="M0 ${cy + 5} L5 ${cy - 4} L-5 ${cy - 4} Z" fill="${c}"/>`;
    const tm: Record<BuoyKind, string> = {
      port: '<rect x="-4.5" y="-36" width="9" height="9" fill="#D32F2F" stroke="#111" stroke-width=".5"/>',
      stbd: cu(-31, true, '#2E7D32'),
      N: cu(-39, true) + cu(-30, true),
      S: cu(-39, false) + cu(-30, false),
      E: cu(-39, true) + cu(-29, false),
      W: cu(-39, false) + cu(-29, true),
      iso: '<circle cx="0" cy="-37" r="3.6" fill="#111"/><circle cx="0" cy="-29.5" r="3.6" fill="#111"/>',
      safe: '<circle cx="0" cy="-31" r="4.5" fill="#D32F2F"/>',
      spec: '<path d="M-4 -36 L4 -27 M4 -36 L-4 -27" stroke="#c9a000" stroke-width="2.4"/>',
      new: '<path d="M0 -37 L0 -27 M-5 -32 L5 -32" stroke="#c9a000" stroke-width="2.4"/>',
    };
    g += `${tm[kind]}</g>`;
    this.top.push(g);
    this.ex(x - 14, y - 46, x + 14, y + 8);
    if (character) {
      this.t(lx ?? x + 12, ly ?? y - 22, this.lightText(character), 12, anchor, false, INK, character);
      this.lights.push({ kind: BUOY_OBJECT[kind], x: pyRound(x), y: pyRound(y), character });
    }
  }

  anchorage(x: number, y: number, col = MG) {
    this.top.push(
      `<g transform="translate(${x} ${y})" stroke="${col}" fill="none" stroke-width="2"><line x1="0" y1="-12" x2="0" y2="10"/><line x1="-7" y1="-6" x2="7" y2="-6"/><path d="M-10 4 Q0 14 10 4"/><circle cx="0" cy="-15" r="3"/></g>`,
    );
    this.ex(x - 16, y - 22, x + 16, y + 16);
  }

  noAnchor(x: number, y: number) {
    this.top.push(
      `<g transform="translate(${x} ${y})" stroke="${MG}" fill="none" stroke-width="1.6"><line x1="0" y1="-9" x2="0" y2="8"/><line x1="-5" y1="-4" x2="5" y2="-4"/><path d="M-7 3 Q0 11 7 3"/><line x1="-10" y1="-10" x2="10" y2="10"/></g>`,
    );
    this.ex(x - 14, y - 14, x + 14, y + 14);
  }

  /** A submarine cable as a wavy line, with its label along it. */
  wavy(x1: number, y1: number, x2: number, y2: number, label?: string) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(Math.trunc(L / 10), 2);
    const dx = (x2 - x1) / n;
    const dy = (y2 - y1) / n;
    const m = Math.hypot(dx, dy);
    const ux = -dy / m;
    const uy = dx / m;
    let d = `M${x1} ${y1}`;
    for (let i = 1; i <= n; i++) {
      const a = 4 * (i % 2 ? 1 : -1);
      d += ` Q${f1(x1 + dx * (i - 0.5) + ux * a)} ${f1(y1 + dy * (i - 0.5) + uy * a)} ${f1(x1 + dx * i)} ${f1(y1 + dy * i)}`;
    }
    this.out.push(`<path d="${d}" fill="none" stroke="${MG}" stroke-width="1.4"/>`);
    for (let k = 0; k <= n; k += 2)
      this.ex(x1 + dx * k - 12, y1 + dy * k - 12, x1 + dx * k + 12, y1 + dy * k + 12);
    if (label) {
      let ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
      const mx = (x1 + x2) / 2 + ux * 16;
      const my = (y1 + y2) / 2 + uy * 16;
      if (ang > 90 || ang < -90) ang += 180;
      this.top.push(
        `<text x="${f0(mx)}" y="${f0(my)}" class="nm" font-size="13" font-style="italic" fill="${MG}" text-anchor="middle" transform="rotate(${f1(ang)} ${f0(mx)} ${f0(my)})">${esc(label)}</text>`,
      );
      this.ex(mx - 60, my - 40, mx + 60, my + 40);
    }
  }

  dashline(pts: Pt[], col = MG, dash = '7 5', w = 1.2, exclude = true) {
    this.out.push(
      `<path d="M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')}" fill="none" stroke="${col}" stroke-dasharray="${dash}" stroke-width="${w}"/>`,
    );
    if (!exclude) return;
    for (let i = 0; i + 1 < pts.length; i++) {
      const [xa, ya] = pts[i] as Pt;
      const [xb, yb] = pts[i + 1] as Pt;
      const n = Math.max(Math.trunc(Math.hypot(xb - xa, yb - ya) / 20), 1);
      for (let k = 0; k <= n; k++) {
        const xx = xa + ((xb - xa) * k) / n;
        const yy = ya + ((yb - ya) * k) / n;
        this.ex(xx - 10, yy - 10, xx + 10, yy + 10);
      }
    }
  }

  /** A dashed area with a two line label (fish farm, restricted area). */
  area(pts: Pt[], label: readonly string[], lx: number, ly: number, col = MG) {
    this.out.push(
      `<polygon points="${pts.map(([x, y]) => `${x},${y}`).join(' ')}" fill="none" stroke="${col}" stroke-dasharray="9 5" stroke-width="1.4"/>`,
    );
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    this.ex(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
    label.forEach((l, i) =>
      this.top.push(
        `<text x="${lx}" y="${ly + i * 16}" class="nm" font-size="14" font-style="italic" fill="${col}" text-anchor="middle">${esc(l)}</text>`,
      ),
    );
  }

  shoal(x: number, y: number, depth: number, name?: string, nx?: number, ny?: number) {
    this.shoals.push([x, y, depth]);
    this.top.push(
      `<circle cx="${x}" cy="${y}" r="19" fill="${B5}" stroke="${INK}" stroke-dasharray="3 3"/><text x="${x}" y="${y + 5}" class="snd" text-anchor="middle">(${depth})</text>`,
    );
    this.ex(x - 26, y - 26, x + 26, y + 26);
    if (name && nx !== undefined && ny !== undefined) this.t(nx, ny, name, 13, 'start', true);
  }

  wreck(x: number, y: number, label: string | null = this.labels.wreck) {
    this.top.push(
      `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="2"><line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-6" x2="0" y2="6"/><line x1="-6" y1="-5" x2="-6" y2="5"/><line x1="6" y1="-5" x2="6" y2="5"/></g>`,
    );
    this.ex(x - 16, y - 10, x + 16, y + 10);
    if (label) this.t(x + 16, y + 5, label, 13, 'start', true);
  }

  rock(x: number, y: number, label?: string) {
    this.top.push(
      `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="1.6"><line x1="-6" y1="0" x2="6" y2="0"/><line x1="0" y1="-6" x2="0" y2="6"/><line x1="-4" y1="-4" x2="4" y2="4"/><line x1="-4" y1="4" x2="4" y2="-4"/></g>`,
    );
    this.shoals.push([x, y, 1]);
    this.ex(x - 12, y - 12, x + 12, y + 12);
    if (label) this.t(x + 10, y - 8, label, 13, 'start', true);
  }

  /**
   * Sector light: sectors as [from, to, colour] in true bearings from seaward
   * towards the light, colour W, R or G.
   */
  sector(x: number, y: number, secs: [number, number, 'W' | 'R' | 'G'][], R = 260) {
    const lines = new Set<number>();
    const textColour = { W: '#7a6500', R: '#C62828', G: '#2E7D32' };
    const rad = (d: number) => (d * Math.PI) / 180;
    for (const [a, b, c] of secs) {
      lines.add(a);
      lines.add(b);
      const span = (((b - a) % 360) + 360) % 360;
      const mid = (a + span / 2) % 360;
      const ang = rad(mid + 180);
      const lx = x + Math.sin(ang) * R * 0.62;
      const ly = y - Math.cos(ang) * R * 0.62;
      this.top.push(
        `<text x="${f0(lx)}" y="${f0(ly)}" class="cn" font-size="16" text-anchor="middle" fill="${textColour[c]}">${esc(this.labels.sectors[c])}</text>`,
      );
      this.ex(lx - 34, ly - 18, lx + 34, ly + 6);
      const a1 = rad(a + 180);
      const a2 = rad(a + 180 + span);
      const p1: Pt = [x + Math.sin(a1) * R * 0.5, y - Math.cos(a1) * R * 0.5];
      const p2: Pt = [x + Math.sin(a2) * R * 0.5, y - Math.cos(a2) * R * 0.5];
      this.out.push(
        `<path d="M${f1(p1[0])} ${f1(p1[1])} A${R * 0.5} ${R * 0.5} 0 0 1 ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#555" stroke-dasharray="3 4"/>`,
      );
    }
    for (const br of lines) {
      const ang = rad(br + 180);
      this.out.push(
        `<line x1="${x}" y1="${y}" x2="${f1(x + Math.sin(ang) * R)}" y2="${f1(y - Math.cos(ang) * R)}" stroke="#555" stroke-dasharray="6 5" stroke-width="1"/>`,
      );
    }
  }

  /** Leading line through two marks on land, extended to seaward. */
  leading(p1: Pt, p2: Pt, length: number, text: string) {
    const [x1, y1] = p1;
    const [x2, y2] = p2;
    const m = Math.hypot(x1 - x2, y1 - y2);
    const ux = (x1 - x2) / m;
    const uy = (y1 - y2) / m;
    this.out.push(
      `<line x1="${f1(x2)}" y1="${f1(y2)}" x2="${f1(x1 + ux * length)}" y2="${f1(y1 + uy * length)}" stroke="#111" stroke-width="1.3"/>`,
    );
    for (const [xx, yy] of [p1, p2])
      this.top.push(
        `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="4.5" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
      );
    for (let k = 0; k < Math.trunc(length / 20); k++) {
      const xx = x1 + ux * k * 20;
      const yy = y1 + uy * k * 20;
      this.ex(xx - 12, yy - 12, xx + 12, yy + 12);
    }
    const mx = x1 + ux * length * 0.7;
    const my = y1 + uy * length * 0.7;
    let ang = (Math.atan2(uy, ux) * 180) / Math.PI;
    if (ang > 90 || ang < -90) ang += 180;
    this.top.push(
      `<text x="${f0(mx)}" y="${f0(my - 8)}" class="cn" font-size="16" text-anchor="middle" transform="rotate(${f1(ang)} ${f0(mx)} ${f0(my)})">${esc(text)}</text>`,
    );
  }

  breakwater(pts: Pt[], w = 7) {
    this.top.push(
      `<path d="M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')}" fill="none" stroke="${COAST}" stroke-width="${w}" stroke-linecap="square"/>`,
    );
    for (const [x, y] of pts) this.ex(x - 10, y - 10, x + 10, y + 10);
  }

  /** Harbour light on a breakwater head. `place` names the harbour (chart 1). */
  portLight(
    x: number,
    y: number,
    col: 'r' | 'g',
    ang: number,
    character: string,
    lx: number,
    ly: number,
    anchor: Anchor = 'start',
    place?: string,
  ) {
    this.top.push(
      `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M0 0 C 7 -5 18 -8 27 -3 C 18 2 7 3 0 0 Z" transform="rotate(${ang})" fill="${MG}"/><circle r="3.2" fill="${COL[col]}" stroke="#111" stroke-width=".8"/></g>`,
    );
    this.t(lx, ly, this.lightText(character), 12, anchor, false, INK, character);
    const kind: ChartObjectKind = place
      ? col === 'r'
        ? 'breakwaterPort'
        : 'breakwaterStarboard'
      : col === 'r'
        ? 'harbourLightPort'
        : 'harbourLightStarboard';
    this.lights.push({ kind, ...(place ? { place } : {}), x: pyRound(x), y: pyRound(y), character });
  }

  peak(x: number, y: number, h: string) {
    this.top.push(
      `<circle cx="${x}" cy="${y}" r="3" fill="${COAST}"/><text x="${x + 8}" y="${y - 5}" class="nm" font-size="14">${h}</text>`,
    );
  }

  village(x: number, y: number, name: string, anchor: Anchor = 'start') {
    for (let i = 0; i < 6; i++)
      this.top.push(
        `<rect x="${x - 12 + (i % 3) * 9}" y="${y - 6 + Math.trunc(i / 3) * 8}" width="6" height="5" fill="${COAST}"/>`,
      );
    this.top.push(
      `<text x="${x + (anchor === 'start' ? 20 : -20)}" y="${y + 4}" class="nm" font-size="15" text-anchor="${anchor}">${esc(name)}</text>`,
    );
  }

  letter(x: number, y: number, t: string) {
    this.letters.push([x, y, t]);
    this.ex(x - 8, y - 14, x + 20, y + 4);
  }

  render(o: RenderOptions): string {
    const { X0, X1, Y0, Y1 } = this;
    const L = new Land(this.land);
    const [rcx, rcy, rR] = o.rose;
    this.ex(rcx - rR - 28, rcy - rR - 40, rcx + rR + 28, rcy + rR + 22);
    const s: string[] = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${this.W}" height="${f0(this.H)}" viewBox="0 0 ${this.W} ${f0(this.H)}" font-family="${FONT}" data-georef="X0=${X0};X1=${X1};Y0=${Y0.toFixed(2)};Y1=${Y1.toFixed(2)};lat=${this.lat0}-${this.lat1};lon=${this.lon0}-${this.lon1};unit=minutes">`,
      `<defs><style>${STYLE}</style><clipPath id="cl"><rect x="${X0}" y="${f1(Y0)}" width="${X1 - X0}" height="${f1(Y1 - Y0)}"/></clipPath></defs>`,
      `<rect width="${this.W}" height="${f0(this.H)}" fill="#fbfbf7"/><g clip-path="url(#cl)"><rect x="${X0}" y="${f1(Y0)}" width="${X1 - X0}" height="${f1(Y1 - Y0)}" fill="#fff"/>`,
    ];
    // Isobaths: 50 and 20 metre lines, 10 and 5 metre shaded bands.
    const clip: [number, number, number, number] = [X0 - 200, Y0 - 200, X1 + 200, Y1 + 200];
    for (const [d, fill] of [
      [150, null],
      [62, null],
      [34, B10],
      [16, B5],
    ] as const) {
      const g = ringsPath(buffer(this.land, d, clip));
      if (fill)
        s.push(`<path d="${g}" fill="${fill}" stroke="${ISO}" stroke-width="1" fill-rule="evenodd"/>`);
      else
        s.push(
          `<path d="${g}" fill="none" stroke="${ISO}" stroke-width="1"${d === 62 ? ' stroke-dasharray="10 4 2 4"' : ''}/>`,
        );
    }
    s.push(...this.out);
    for (const poly of this.land)
      s.push(
        `<path d="${ringsPath([exterior(poly)])}" fill="${LAND}" stroke="${COAST}" stroke-width="1.6" fill-rule="evenodd"/>`,
      );
    for (const [poly, [cx, cy], scales] of o.contours ?? []) {
      for (const sc of scales) {
        const pts = exterior(poly).map(([x, y]): Pt => [cx + (x - cx) * sc, cy + (y - cy) * sc]);
        s.push(
          `<path d="M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L')} Z" fill="none" stroke="#b39a55" stroke-width="1"/>`,
        );
      }
    }
    this.soundingsSvg = o.soundingsSvg ?? this.soundings(L, o.seed ?? 4, o.soundings ?? 130);
    s.push(...this.soundingsSvg);
    for (const [x, y, t] of this.letters)
      s.push(`<text x="${x}" y="${y}" class="nm" font-style="italic" font-size="14">${esc(t)}</text>`);
    s.push(...this.top);
    const [nw, ni, tx] = o.roseStyle ?? [1.8, 28, 7];
    s.push(compassRose(rcx, rcy, rR, o.variationText, o.variationDeg, nw, ni, tx));
    s.push('</g>');
    s.push(...frameAndScales(this, this.labels));
    s.push(...titleBlock(this, this.labels, o.title, o.subtitle, o.titleWidth ?? 360, o.halfMile ?? false));
    s.push('</svg>');
    return s.join('\n');
  }

  /** Soundings placed by distance to land, the same random sequence as vk.py. */
  private soundings(L: Land, seed: number, count: number): string[] {
    const { X0, X1, Y0, Y1 } = this;
    const r = new PyRandom(seed);
    const snd: [number, number, number][] = [];
    const bp: [number, number][] = [
      [0, 1],
      [16, 5],
      [34, 10],
      [62, 20],
      [150, 50],
      [420, 85],
    ];
    let tries = 0;
    while (snd.length < count && tries < 9000) {
      tries++;
      const x = r.uniform(X0 + 18, X1 - 18);
      const y = r.uniform(Y0 + 20, Y1 - 14);
      if (L.contains([x, y])) continue;
      const dd = L.distance([x, y]);
      if (dd < 11) continue;
      if (snd.some(([a, b]) => Math.hypot(x - a, y - b) < 46)) continue;
      if (this.exc.some(([a, b, c, d]) => a - 4 < x && x < c + 4 && b - 4 < y && y < d + 4)) continue;
      let dep: number | undefined;
      for (let k = 0; k < bp.length - 1; k++) {
        if (dd <= (bp[k + 1] as [number, number])[0]) {
          const [a0, v0] = bp[k] as [number, number];
          const [a1, v1] = bp[k + 1] as [number, number];
          dep = v0 + ((dd - a0) / (a1 - a0)) * (v1 - v0) + r.uniform(-0.25, 0.25) * (v1 - v0);
          break;
        }
      }
      if (dep === undefined) dep = 85 + r.uniform(-4, 5);
      for (const [sx, sy, sd] of this.shoals) {
        const q = Math.hypot(x - sx, y - sy);
        if (q < 90) dep = Math.min(dep, sd + q * 0.25);
      }
      snd.push([x, y, Math.max(dep, 0.5)]);
    }
    return snd.map(([x, y, dep]) => soundingText(x, y, dep, r));
  }
}

/** A sounding, with tenths as a small figure under 20 metres (60 percent of them). */
export function soundingText(x: number, y: number, dep: number, r: PyRandom): string {
  if (dep < 20 && r.random() < 0.6) {
    const i = Math.trunc(dep);
    const f = pyRoundHalfEven((dep - i) * 10) % 10;
    return `<text x="${f0(x)}" y="${f0(y)}" class="snd" text-anchor="middle">${i}<tspan font-size="10" dy="4">${f}</tspan></text>`;
  }
  return `<text x="${f0(x)}" y="${f0(y)}" class="snd" text-anchor="middle">${pyRoundHalfEven(dep)}</text>`;
}

/** Python 3 round(): ties to even. */
export function pyRoundHalfEven(v: number): number {
  const fl = Math.floor(v);
  const diff = v - fl;
  if (diff > 0.5) return fl + 1;
  if (diff < 0.5) return fl;
  return fl % 2 === 0 ? fl : fl + 1;
}

/** The compass rose with true north, the magnetic needle and the variation text. */
export function compassRose(
  cx: number,
  cy: number,
  R: number,
  varText: string,
  varDeg: number,
  needleWidth: number,
  needleInset: number,
  textX: number,
): string {
  let rs = `<g transform="translate(${cx} ${cy})" stroke="${MG}" fill="none"><circle r="${R}" stroke-width="1.2"/><circle r="${R - 12}" stroke-width=".8"/>`;
  for (let d = 0; d < 360; d += 2) {
    const l = d % 10 === 0 ? 12 : 6;
    const a = (d * Math.PI) / 180;
    rs += `<line x1="${f1(Math.sin(a) * R)}" y1="${f1(-Math.cos(a) * R)}" x2="${f1(Math.sin(a) * (R - l))}" y2="${f1(-Math.cos(a) * (R - l))}" stroke-width="${d % 10 === 0 ? 1 : 0.6}"/>`;
  }
  for (let d = 0; d < 360; d += 30) {
    const a = (d * Math.PI) / 180;
    rs += `<text x="${f1(Math.sin(a) * (R + 14))}" y="${f1(-Math.cos(a) * (R + 14) + 4)}" font-size="11" fill="${MG}" stroke="none" text-anchor="middle" class="cn">${String(d).padStart(3, '0')}</text>`;
  }
  const v = (varDeg * Math.PI) / 180;
  rs += `<line x1="0" y1="${R - 14}" x2="0" y2="${-R + 14}" stroke-width=".8"/><line x1="${-(R - 14)}" y1="0" x2="${R - 14}" y2="0" stroke-width=".8"/><line x1="0" y1="0" x2="${f1(Math.sin(v) * (R - needleInset))}" y2="${f1(-Math.cos(v) * (R - needleInset))}" stroke-width="${needleWidth}"/><path d="M0 ${-R - 30} l5 10 l-10 0 z" fill="${MG}" stroke="none"/>`;
  rs += `<text x="${textX}" y="-30" font-size="10" fill="${MG}" stroke="none" class="cn" transform="rotate(-90 ${textX} -30)">${esc(varText)}</text></g>`;
  return rs;
}

interface Frame {
  X0: number;
  X1: number;
  Y0: number;
  Y1: number;
  lat0: number;
  lat1: number;
  lon0: number;
  lon1: number;
  ky: number;
  P(lat: number, lon: number): Pt;
}

/** Neat line, graduated latitude and longitude borders, grid every 5 minutes, degree labels. */
export function frameAndScales(c: Frame, labels: Labels): string[] {
  const { X0, X1, Y0, Y1 } = c;
  const o: string[] = [
    `<rect x="${X0}" y="${f1(Y0)}" width="${X1 - X0}" height="${f1(Y1 - Y0)}" fill="none" stroke="#111" stroke-width="1.5"/><rect x="${X0 - 14}" y="${f1(Y0 - 14)}" width="${X1 - X0 + 28}" height="${f1(Y1 - Y0 + 28)}" fill="none" stroke="#111"/>`,
  ];
  for (const side of [X0 - 14, X1]) {
    for (let m = c.lat0; m < c.lat1; m++) {
      const ya = c.P(m, c.lon0)[1];
      const yb = c.P(m + 1, c.lon0)[1];
      o.push(
        `<rect x="${side + 3}" y="${f1(yb)}" width="8" height="${f1(ya - yb)}" fill="${m % 2 ? '#111' : '#fff'}" stroke="#111" stroke-width=".6"/>`,
      );
      for (let t = 1; t < 10; t++) {
        const yt = ya - ((ya - yb) * t) / 10;
        o.push(
          `<line x1="${side + (side < X0 ? 0 : 11)}" y1="${f1(yt)}" x2="${side + (side < X0 ? 3 : 14)}" y2="${f1(yt)}" stroke="#111" stroke-width=".6"/>`,
        );
      }
    }
  }
  for (let m = c.lat0; m <= c.lat1; m++) {
    const y = c.P(m, c.lon0)[1];
    o.push(
      `<text x="${X0 - 20}" y="${f1(y + 4)}" class="nm" font-size="13" text-anchor="end">${m % 60}'</text><text x="${X1 + 20}" y="${f1(y + 4)}" class="nm" font-size="13">${m % 60}'</text>`,
    );
    if (m % 5 === 0)
      o.push(`<line x1="${X0}" y1="${f1(y)}" x2="${X1}" y2="${f1(y)}" stroke="#111" stroke-width=".7"/>`);
  }
  for (const side of [Y0 - 14, Y1]) {
    for (let m = c.lon0; m < c.lon1; m++) {
      const xa = c.P(c.lat0, m)[0];
      const xb = c.P(c.lat0, m + 1)[0];
      o.push(
        `<rect x="${f1(xa)}" y="${f1(side + 3)}" width="${f1(xb - xa)}" height="8" fill="${m % 2 ? '#111' : '#fff'}" stroke="#111" stroke-width=".6"/>`,
      );
      for (let t = 1; t < 10; t++) {
        const xt = xa + ((xb - xa) * t) / 10;
        o.push(
          `<line x1="${f1(xt)}" y1="${f1(side + (side < Y0 ? 0 : 11))}" x2="${f1(xt)}" y2="${f1(side + (side < Y0 ? 3 : 14))}" stroke="#111" stroke-width=".6"/>`,
        );
      }
    }
  }
  for (let m = c.lon0; m <= c.lon1; m++) {
    const x = c.P(c.lat0, m)[0];
    o.push(
      `<text x="${f1(x)}" y="${f1(Y0 - 22)}" class="nm" font-size="13" text-anchor="middle">${m % 60}'</text><text x="${f1(x)}" y="${f1(Y1 + 34)}" class="nm" font-size="13" text-anchor="middle">${m % 60}'</text>`,
    );
    if (m % 5 === 0)
      o.push(
        `<line x1="${f1(x)}" y1="${f1(Y0)}" x2="${f1(x)}" y2="${f1(Y1)}" stroke="#111" stroke-width=".7"/>`,
      );
  }
  const lons: number[] = [];
  for (let m = c.lon0; m <= c.lon1; m++) if (m % 5 === 0) lons.push(m);
  const lm = lons[Math.trunc(lons.length / 2)] as number;
  o.push(
    `<text x="${f0(c.P(c.lat0, lm)[0])}" y="${f0(Y1 + 52)}" class="nm" font-size="15" text-anchor="middle">${esc(fmt(labels.east, { v: `${Math.trunc(lm / 60)}°${pad2(lm % 60)}'` }))}</text>`,
  );
  const lats: number[] = [];
  for (let m = c.lat0; m <= c.lat1; m++) if (m % 5 === 0) lats.push(m);
  const mid = (c.lat0 + c.lat1) / 2;
  const la = lats.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  const yy = c.P(la, c.lon0)[1];
  o.push(
    `<text x="${X0 - 58}" y="${f0(yy)}" class="nm" font-size="15" text-anchor="middle" transform="rotate(-90 ${X0 - 58} ${f0(yy)})">${esc(fmt(labels.north, { v: `${Math.trunc(la / 60)}°${pad2(la % 60)}'` }))}</text>`,
  );
  return o;
}

/** Title block with the scale bar (one nautical mile = ky pixels) and the footer notes. */
export function titleBlock(
  c: Frame,
  labels: Labels,
  title: string,
  subtitle: string,
  width: number,
  halfMile: boolean,
): string[] {
  const tx = c.X0;
  const ty = c.Y1 + 75;
  const mid = tx + width / 2;
  const o = [
    `<rect x="${tx}" y="${f0(ty)}" width="${width}" height="150" fill="#fff" stroke="#111"/><text x="${mid}" y="${f0(ty + 30)}" class="cn" font-size="22" text-anchor="middle" letter-spacing="2">${esc(title)}</text>`,
    `<text x="${mid}" y="${f0(ty + 52)}" class="nm" font-size="15" text-anchor="middle">${esc(subtitle)}</text><text x="${mid}" y="${f0(ty + 74)}" class="nm" font-size="14" text-anchor="middle">${esc(labels.scale)}</text><text x="${mid}" y="${f0(ty + 93)}" class="nm" font-size="13" text-anchor="middle">${esc(labels.shallow)}</text>`,
  ];
  const bx = tx + 40;
  const by = ty + 118;
  const L1 = c.ky;
  for (let i = 0; i < 10; i++)
    o.push(
      `<rect x="${f1(bx + (i * L1) / 10)}" y="${f0(by)}" width="${f1(L1 / 10)}" height="7" fill="${i % 2 ? '#111' : '#fff'}" stroke="#111" stroke-width=".6"/>`,
    );
  o.push(`<rect x="${f1(bx + L1)}" y="${f0(by)}" width="${f1(L1)}" height="7" fill="#111"/>`);
  if (halfMile)
    o.push(
      `<rect x="${f1(bx + 2 * L1)}" y="${f0(by)}" width="${f1(L1 / 2)}" height="7" fill="#fff" stroke="#111" stroke-width=".6"/>`,
    );
  for (const [v, lab] of [
    [0, '0'],
    [L1, '1'],
    [2 * L1, labels.milesScale],
  ] as const)
    o.push(
      `<text x="${f1(bx + v)}" y="${f0(by + 22)}" class="nm" font-size="12" text-anchor="${v === 0 ? 'start' : 'middle'}">${esc(lab)}</text>`,
    );
  o.push(
    `<text x="${c.X1}" y="${f0(c.Y1 + 100)}" class="nm" font-size="15" text-anchor="end" fill="${MG}">${esc(labels.notForNavigation)}</text><text x="${c.X1}" y="${f0(c.Y1 + 122)}" class="nm" font-size="13" text-anchor="end">${esc(labels.datums)}</text>`,
  );
  return o;
}
