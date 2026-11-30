import { describe, expect, it } from 'vitest';
import { formatCourse, formatNumber, pluralForm } from './numberFormat';

describe('number formatting', () => {
  it('uses the decimal comma in Croatian', () => {
    expect(formatNumber('hr', 12.25, 2)).toBe('12,25');
    expect(formatNumber('en', 12.25, 2)).toBe('12.25');
  });
  it('writes courses with three digits', () => {
    expect(formatCourse('hr', 5)).toBe('005°');
    expect(formatCourse('hr', 122.5)).toBe('122,5°');
    expect(formatCourse('en', 122.5)).toBe('122.5°');
  });
  it('Croatian plural forms', () => {
    expect([1, 2, 5, 21, 22, 25].map((n) => pluralForm('hr', n))).toEqual([
      'one',
      'few',
      'other',
      'one',
      'few',
      'other',
    ]);
  });
});
