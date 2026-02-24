
export default function Table({ columns, data }) {

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="text-left px-4 py-2 text-xs md:text-sm font-semibold text-gray-700 uppercase tracking-wide">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr:nth-child(odd)]:bg-gray-50">
          {data.map((row, idx) => (
            <tr key={idx} className="border-t hover:bg-gray-100">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-2 text-sm">
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
