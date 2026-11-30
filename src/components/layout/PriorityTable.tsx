import { PRIORITY } from '../../data/scenarios';
import { useMessages } from '../../i18n/context';

export function PriorityTable() {
  const m = useMessages().collisions.priority;
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-ink">
            {m.headers.map((h) => (
              <th key={h} scope="col" className="label py-2 pr-4 font-normal uppercase text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PRIORITY.map((id, i) => (
            <tr key={id} className="border-b border-rule-subtle">
              <td className="py-3 pr-4 font-grotesk">{i + 1}</td>
              <th scope="row" className="py-3 pr-4 font-normal">
                {m.rows[id].vessel}
              </th>
              <td className="py-3 text-soft">{m.rows[id].example}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
