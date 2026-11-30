import { describe, expect, it } from 'vitest';
import { readTheme, storeTheme, THEME_KEY } from './theme';

function memory(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
    key: () => null,
    get length() {
      return m.size;
    },
  };
}

describe('theme preference', () => {
  it('round trips explicit choices and clears auto', () => {
    const s = memory();
    storeTheme('dark', () => s);
    expect(readTheme(() => s)).toBe('dark');
    storeTheme('auto', () => s);
    expect(s.getItem(THEME_KEY)).toBeNull();
    expect(readTheme(() => s)).toBe('auto');
  });

  it('falls back to auto when storage throws', () => {
    const broken = () => {
      throw new Error('blocked');
    };
    expect(readTheme(broken)).toBe('auto');
    expect(() => storeTheme('light', broken)).not.toThrow();
  });
});
