export default function DataTable({
  caption,
  columns,
  rows,
  emphasizeValue = false,
}: {
  caption: string;
  columns: [string, string];
  rows: readonly { label: string; detail: string }[];
  emphasizeValue?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-golddark dark:text-goldlight mb-4">
        {caption}
      </p>
      <div className="overflow-x-auto rounded-md border hairline shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-ink text-white font-mono text-xs uppercase tracking-wider">
              <th scope="col" className="p-4">
                {columns[0]}
              </th>
              <th scope="col" className="p-4 text-goldlight">
                {columns[1]}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={
                  index % 2 === 0
                    ? 'bg-paper dark:bg-ink'
                    : 'bg-cream dark:bg-white/[0.03]'
                }
              >
                <th scope="row" className="p-4 align-top font-semibold text-ink dark:text-paper">
                  {row.label}
                </th>
                <td
                  className={`p-4 align-top ${
                    emphasizeValue
                      ? 'font-mono font-semibold text-golddark dark:text-goldlight'
                      : 'text-stone dark:text-stone/90'
                  }`}
                >
                  {row.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
