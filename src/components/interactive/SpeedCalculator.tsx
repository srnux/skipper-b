import { useState } from 'react';
import { useLang, useMessages } from '../../i18n/context';
import { solveSpeedTimeDistance, type Solve } from '../../lib/speedCalc';
import { Rich } from '../layout/Rich';

/**
 * Speed, time and distance calculator (prototype calc(), lines 1416 to 1442).
 * The field being calculated is disabled. Every step is shown with the
 * visitor's numbers. Prerendered with the example 12 knots for 45 minutes,
 * so the worked example is readable without JavaScript.
 */

export function SpeedCalculator() {
  const lang = useLang();
  const m = useMessages().navigation.calculator;
  const [speed, setSpeed] = useState('12');
  const [time, setTime] = useState('45');
  const [dist, setDist] = useState('');
  const [solve, setSolve] = useState<Solve>('d');

  const n = (s: string) => (s.trim() === '' ? NaN : Number(s.replace(',', '.')));
  const solution = solveSpeedTimeDistance(lang, m, solve, n(speed), n(time), n(dist));
  const result = solution?.result ?? null;
  const steps = solution?.steps ?? [];

  const field = (label: string, value: string, set: (s: string) => void, key: Solve, step: string) => (
    <label className="flex flex-col gap-1 text-sm text-muted">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min="0"
        step={step}
        value={solve === key ? '' : value}
        placeholder={solve === key ? m.calculating : ''}
        disabled={solve === key}
        onChange={(e) => set(e.target.value)}
        className="field disabled:opacity-50"
      />
    </label>
  );

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {field(m.speed, speed, setSpeed, 'v', '0.5')}
        {field(m.time, time, setTime, 't', '1')}
        {field(m.distance, dist, setDist, 'd', '0.1')}
        <label className="flex flex-col gap-1 text-sm text-muted">
          {m.solveFor}
          <select value={solve} onChange={(e) => setSolve(e.target.value as Solve)} className="field">
            {(['d', 't', 'v'] as const).map((k) => (
              <option key={k} value={k}>
                {m.options[k]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-4">
        {result ? (
          <>
            <p className="text-lg">
              <Rich text={result} />
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-6">
              {steps.map((s) => (
                <li key={s}>
                  <Rich text={s} />
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p>{m.enterTwo}</p>
        )}
      </div>
    </div>
  );
}
