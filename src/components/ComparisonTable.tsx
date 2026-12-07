export default function ComparisonTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
}) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {caption && <caption className="px-4 py-2 text-left text-xs font-semibold text-[var(--muted)]">{caption}</caption>}
        <thead>
          <tr className="bg-rvsky text-rvink">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-display text-xs font-bold uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-rvsky/35">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-rvink" : "text-[var(--muted)]"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
