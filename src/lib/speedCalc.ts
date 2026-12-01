import type { Lang } from '../i18n/lang';
import type { Messages } from '../i18n/messages';
import { fmt } from '../i18n/format';
import { distanceNm, speedKn, timeMin } from './nav';
import { formatNumber, pluralForm } from './numberFormat';

export type Solve = 'd' | 't' | 'v';

/**
 * The worked solution for the speed, time and distance calculator:
 * the result line and every step with the visitor's numbers, or null when
 * the two known values are missing. Pure, so every mode is unit tested.
 */
export function solveSpeedTimeDistance(
  lang: Lang,
  m: Messages['navigation']['calculator'],
  solve: Solve,
  v: number,
  t: number,
  d: number,
): { result: string; steps: string[] } | null {
  const ok = (x: number) => Number.isFinite(x) && x >= 0;
  const f = (x: number, k = 1) => formatNumber(lang, x, k);
  const duration = (minutes: number) => formatDuration(lang, m, minutes);

  if (solve === 'd' && ok(v) && ok(t)) {
    const r = distanceNm(v, t);
    const vals = { v: f(v), t: f(t), h: f(t / 60, 3), d: f(r, 2), km: f(r * 1.852, 2) };
    return { result: fmt(m.resultDistance, vals), steps: m.stepsDistance.map((s) => fmt(s, vals)) };
  }
  if (solve === 't' && v > 0 && ok(d)) {
    const mins = timeMin(d, v);
    const total = Math.round(mins);
    const vals = {
      d: f(d, 2),
      v: f(v),
      h: f(mins / 60, 3),
      m: f(mins),
      duration: duration(mins),
      hh: Math.floor(total / 60),
      mm: total % 60,
    };
    return {
      result: fmt(m.resultTime, vals),
      steps: [
        ...m.stepsTime.map((s) => fmt(s, vals)),
        fmt(mins >= 60 ? m.stepsTimeSplit : m.stepsTimeRound, vals),
        fmt(m.stepsTimeQuick, vals),
      ],
    };
  }
  if (solve === 'v' && t > 0 && ok(d)) {
    const vals = { d: f(d, 2), t: f(t), h: f(t / 60, 3), v: f(speedKn(d, t)) };
    return { result: fmt(m.resultSpeed, vals), steps: m.stepsSpeed.map((s) => fmt(s, vals)) };
  }
  return null;
}

/** Minutes as hours and minutes with plural forms, "1 sat i 58 minuta". */
export function formatDuration(lang: Lang, m: Messages['navigation']['calculator'], minutes: number): string {
  const total = Math.round(minutes);
  const h = Math.floor(total / 60);
  const mm = total % 60;
  const minutesWord = m.minutes[pluralForm(lang, mm)];
  return h
    ? fmt(m.duration, { h, hours: m.hours[pluralForm(lang, h)], m: mm, minutes: minutesWord })
    : fmt(m.durationMinutes, { m: mm, minutes: minutesWord });
}
