import { describe, expect, it } from 'vitest';
import { dictionaries } from './dictionaries';

/** Every string in a dictionary, with its key path. */
function strings(value: unknown, path: string[] = []): [string, string][] {
  if (typeof value === 'string') return [[path.join('.'), value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, [...path, String(i)]));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => strings(v, [...path, k]));
  return [];
}

describe.each(Object.entries(dictionaries))('editorial rules: %s', (_lang, messages) => {
  const all = strings(messages);

  it('has no semicolons', () => {
    expect(all.filter(([, s]) => s.includes(';'))).toEqual([]);
  });

  it('has no en or em dashes', () => {
    expect(all.filter(([, s]) => /[–—]/.test(s))).toEqual([]);
  });

  it('has no empty strings', () => {
    expect(all.filter(([, s]) => s.trim() === '')).toEqual([]);
  });

  it('has no doubled spaces or stray whitespace', () => {
    expect(all.filter(([, s]) => /\s{2,}|^\s|\s$/.test(s))).toEqual([]);
  });
});
