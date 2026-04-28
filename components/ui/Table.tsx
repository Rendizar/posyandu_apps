import type { ReactNode } from "react";

type TableRow = object;

interface TableProps<T extends TableRow> {
  columns: {
    key: string;
    label: string;
    render?: (value: unknown, row: T) => ReactNode;
  }[];
  data: T[];
  actions?: {
    label: string;
    onClick: (row: T) => void;
    variant?: "primary" | "danger" | "secondary";
  }[];
}

export default function Table<T extends TableRow>({ columns, data, actions = [] }: TableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg border p-8 text-center text-gray-500">
        Tidak ada data
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg border">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700"
              >
                {col.label}
              </th>
            ))}
            {actions.length > 0 && (
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Aksi
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-sm text-gray-700">
                  {col.render
                    ? col.render((row as Record<string, unknown>)[col.key], row)
                    : String((row as Record<string, unknown>)[col.key] ?? "")}
                </td>
              ))}
              {actions.length > 0 && (
                <td className="px-4 py-3 text-sm">
                  <div className="flex gap-2">
                    {actions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => action.onClick(row)}
                        className={`px-3 py-1 rounded text-sm font-medium transition ${
                          action.variant === "danger"
                            ? "bg-red-500 hover:bg-red-600 text-white"
                            : action.variant === "secondary"
                            ? "bg-gray-300 hover:bg-gray-400 text-gray-800"
                            : "bg-blue-500 hover:bg-blue-600 text-white"
                        }`}
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
