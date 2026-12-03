/**
 * Bitmap icons from public/favicon.svg, for what does not read SVG: favicon.ico
 * (requested by browsers and crawlers at the root, Google wants a multiple of
 * 48 px) and apple-touch-icon.png (iOS home screen, 180 px, opaque).
 */
import { Resvg } from '@resvg/resvg-js';

export const ICO_SIZES = [16, 32, 48] as const;
export const TOUCH_ICON_SIZE = 180;

export const renderPng = (svg: string, size: number): Buffer =>
  new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

/** An ICO file that holds PNG images, which every current browser reads. */
export function icoFromPngs(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type 1: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const o = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, o);
    header.writeUInt8(size >= 256 ? 0 : size, o + 1);
    header.writeUInt8(0, o + 2); // no palette
    header.writeUInt8(0, o + 3);
    header.writeUInt16LE(1, o + 4); // colour planes
    header.writeUInt16LE(32, o + 6); // bits per pixel
    header.writeUInt32LE(png.length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.png)]);
}

export const faviconIco = (svg: string): Buffer =>
  icoFromPngs(ICO_SIZES.map((size) => ({ size, png: renderPng(svg, size) })));
