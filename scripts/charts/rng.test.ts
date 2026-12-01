import { describe, expect, it } from 'vitest';
import { PyRandom } from './rng';

/** Reference values from CPython: random.Random(seed).random() ... */
describe('PyRandom matches CPython random.Random', () => {
  it.each([
    [
      3,
      [0.23796462709189137, 0.5442292252959519, 0.36995516654807925],
      0.20784007719238895,
      3.94203791588074,
    ],
    [
      21,
      [0.16494947983319797, 0.6897669242175674, 0.6349999404047206],
      -0.04179905588509758,
      1.3608903917315878,
    ],
    [
      4,
      [0.23604808973743452, 0.1031660342307158, 0.396058242610681],
      -0.6900554583951795,
      0.41904510278141643,
    ],
  ])('seed %i', (seed, randoms, u1, u2) => {
    const r = new PyRandom(seed);
    expect([r.random(), r.random(), r.random()]).toEqual(randoms);
    expect(r.uniform(-1, 1)).toBe(u1);
    expect(r.uniform(0, 6.3)).toBe(u2);
  });
});

describe('fixed() formats like Python', async () => {
  const { fixed } = await import('./geometry');
  it.each([
    [2.5, 0, '2'],
    [3.5, 0, '4'],
    [0.25, 1, '0.2'],
    [0.35, 1, '0.3'],
    [1.25, 1, '1.2'],
    [-2.5, 0, '-2'],
    [123.456, 1, '123.5'],
    [700.05, 1, '700.0'],
  ])('%f with %i digits is %s', (v, d, s) => expect(fixed(v, d)).toBe(s));
});
