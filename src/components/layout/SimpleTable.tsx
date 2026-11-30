/** A plain table with column headers, the first column as row header. */
export function SimpleTable({ headers, rows }: { headers: readonly string[]; rows: string[][] }) {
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
            <tr key={r[0]} className="border-b border-rule-subtle">
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3 pr-4 font-normal">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="py-3 pr-4 text-soft">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
