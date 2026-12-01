import { describe, expect, it } from 'vitest';
import { formatCoordinate, formatCourseDegMin, formatDegMin } from './chartFormat';

describe('formatDegMin', () => {
  it.each([
    [220, "3°40'"],
    [60, "1°00'"],
    [140, "2°20'"],
    [-5, "−0°05'"],
  ])('%s minutes is %s', (m, s) => expect(formatDegMin(m)).toBe(s));
});

describe('formatCoordinate', () => {
  it('writes degrees, two digit minutes and one decimal', () => {
    expect(formatCoordinate('hr', 2562.6736)).toBe("42°42,7'");
    expect(formatCoordinate('hr', 1087.0082)).toBe("18°07,0'");
    expect(formatCoordinate('hr', 1086.7623)).toBe("18°06,8'");
    expect(formatCoordinate('en', 2560.2078)).toBe("42°40.2'");
  });

  it('carries 59,96 minutes over to the next degree', () => {
    expect(formatCoordinate('hr', 2579.96)).toBe("43°00,0'");
  });
});

describe('formatCourseDegMin', () => {
  it('pads to three digits and wraps past north', () => {
    expect(formatCourseDegMin(10820)).toBe("180°20'");
    expect(formatCourseDegMin(320)).toBe("005°20'");
    expect(formatCourseDegMin(-100)).toBe("358°20'");
  });
});
