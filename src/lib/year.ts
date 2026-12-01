import { useEffect, useState } from 'react';

declare const __BUILD_YEAR__: number;

/** The year of the build, set by vite.config.ts. */
export const BUILD_YEAR: number = __BUILD_YEAR__;

/**
 * The current year for variation sums. The prerendered page and the first
 * client render use the build year (no Date in render), an effect then
 * switches to the visitor's clock, so a page built in December is right in January.
 */
export function useCurrentYear(): number {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}
