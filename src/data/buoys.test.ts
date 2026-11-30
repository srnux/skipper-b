import { describe, expect, it } from 'vitest';
import { BUOYS, BUOY_IDS, buoyById } from './buoys';
import { parseLightCharacter } from '../lib/lightChar';

/** Pins the IALA A facts from handoff/docs/DOMAIN_RULES.md. */
describe('IALA A marks', () => {
  it('has every mark exactly once', () => {
    expect(BUOYS.map((b) => b.id)).toEqual([...BUOY_IDS]);
  });

  it('every light character parses', () => {
    for (const b of BUOYS)
      for (const c of b.lights.characters) expect(() => parseLightCharacter(c)).not.toThrow();
  });

  it('lateral marks: red can to port, green cone to starboard', () => {
    expect(buoyById('lateralPort')).toMatchObject({ bands: ['red'], topmark: 'can', lightColours: ['red'] });
    expect(buoyById('lateralStarboard')).toMatchObject({
      bands: ['green'],
      topmark: 'cone',
      lightColours: ['green'],
    });
  });

  it('cardinal topmarks point to the black bands', () => {
    expect(buoyById('cardinalNorth')).toMatchObject({ topmark: 'north', bands: ['black', 'yellow'] });
    expect(buoyById('cardinalSouth')).toMatchObject({ topmark: 'south', bands: ['yellow', 'black'] });
    expect(buoyById('cardinalEast')).toMatchObject({ topmark: 'east', bands: ['black', 'yellow', 'black'] });
    expect(buoyById('cardinalWest')).toMatchObject({ topmark: 'west', bands: ['yellow', 'black', 'yellow'] });
  });

  it('cardinal lights are white quick or very quick, grouped like a clock', () => {
    const lights = (id: 'cardinalNorth' | 'cardinalEast' | 'cardinalSouth' | 'cardinalWest') =>
      buoyById(id).lights.characters.map(parseLightCharacter);
    for (const lc of lights('cardinalNorth')) expect(lc).toMatchObject({ colours: ['W'], group: [] });
    for (const lc of lights('cardinalEast')) expect(lc).toMatchObject({ colours: ['W'], group: [3] });
    for (const lc of lights('cardinalSouth'))
      expect(lc).toMatchObject({ colours: ['W'], group: [6], plusLongFlash: true });
    for (const lc of lights('cardinalWest')) expect(lc).toMatchObject({ colours: ['W'], group: [9] });
    for (const id of ['cardinalNorth', 'cardinalEast', 'cardinalSouth', 'cardinalWest'] as const) {
      expect(lights(id).map((lc) => lc.rhythm)).toEqual(['Q', 'VQ']);
    }
  });

  it('isolated danger: black with a red band, two black balls, Fl(2)', () => {
    const b = buoyById('isolatedDanger');
    expect(b).toMatchObject({
      bands: ['black', 'red', 'black'],
      topmark: 'twoBalls',
      topmarkColour: 'black',
    });
    expect(parseLightCharacter(b.lights.characters[0] as string)).toMatchObject({
      rhythm: 'Fl',
      group: [2],
      colours: ['W'],
    });
  });

  it('safe water: red and white stripes, red ball, Iso, Oc, LFl 10s or Mo(A)', () => {
    const b = buoyById('safeWater');
    expect(b).toMatchObject({
      bands: ['red', 'white'],
      stripes: true,
      topmark: 'ball',
      topmarkColour: 'red',
    });
    const lcs = b.lights.characters.map(parseLightCharacter);
    expect(lcs.map((l) => l.rhythm)).toEqual(['Iso', 'Oc', 'LFl', 'Mo']);
    expect(lcs.find((l) => l.rhythm === 'LFl')?.period).toBe(10);
    expect(lcs.find((l) => l.rhythm === 'Mo')?.morse).toBe('A');
  });

  it('special: yellow, yellow X, yellow light', () => {
    expect(buoyById('special')).toMatchObject({
      bands: ['yellow'],
      topmark: 'x',
      topmarkColour: 'yellow',
      lightColours: ['yellow'],
    });
  });

  it('emergency wreck: blue and yellow stripes, yellow upright cross, alternating blue and yellow', () => {
    const b = buoyById('emergencyWreck');
    expect(b).toMatchObject({
      bands: ['blue', 'yellow'],
      stripes: true,
      topmark: 'cross',
      topmarkColour: 'yellow',
    });
    expect(parseLightCharacter(b.lights.characters[0] as string)).toMatchObject({
      alternating: true,
      colours: ['Y', 'Bu'],
    });
  });

  it('marks asked at the exam: isolated danger and the cardinals', () => {
    expect(
      BUOYS.filter((b) => b.asked)
        .map((b) => b.id)
        .sort(),
    ).toEqual(['cardinalEast', 'cardinalNorth', 'cardinalSouth', 'cardinalWest', 'isolatedDanger'].sort());
  });
});
