import { useMessages } from '../../i18n/context';
import { playSignal } from '../../lib/sound';

/** Signals as dots and dashes with a play button each. */
export function SoundTable({
  headers,
  rows,
}: {
  headers: readonly [string, string, string];
  rows: { id: string; code: string; meaning: string }[];
}) {
  const m = useMessages().sound;
  const spoken = (code: string) =>
    code === 'bell' ? m.bell : [...code].map((c) => (c === '.' ? m.short : m.long)).join(', ');
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-ink">
            {headers.map((h) => (
              <th key={h} scope="col" className="label py-2 pr-4 font-normal uppercase text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-rule-subtle">
              <td className="whitespace-nowrap py-3 pr-4 font-grotesk text-lg">
                <span aria-hidden="true">
                  {r.code === 'bell' ? m.bell : [...r.code].map((c) => (c === '.' ? '●' : '▬▬')).join(' ')}
                </span>
                <span className="sr-only">{spoken(r.code)}</span>
              </td>
              <td className="py-3 pr-4">{r.meaning}</td>
              <td className="py-3">
                <button
                  type="button"
                  className="btn-outline whitespace-nowrap"
                  onClick={() => playSignal(r.code)}
                  aria-label={`${m.play}: ${r.meaning}`}
                >
                  {'▶'} {m.play}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
