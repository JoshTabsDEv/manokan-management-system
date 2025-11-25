"use client";

import type { ChickenRecord } from "@/lib/chickens";

const timestampFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

const formatUpdatedAt = (value: string) =>
  timestampFormatter.format(new Date(value));

type Props = {
  chickens: ChickenRecord[];
};

export default function UserDashboard({ chickens }: Props) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-zinc-900">
        Batch overview ({chickens.length})
      </h2>
      <p className="mt-1 text-sm text-zinc-500">
        Viewer role can see current batches but cannot make changes.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <th className="py-2">Batch</th>
              <th className="py-2">Quantity</th>
              <th className="py-2">Status</th>
              <th className="py-2">Notes</th>
              <th className="py-2">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {chickens.map((record) => (
              <tr key={record.id} className="text-zinc-700">
                <td className="py-3 font-medium">{record.batchName}</td>
                <td className="py-3">{record.quantity}</td>
                <td className="py-3">{record.status}</td>
                <td className="py-3">{record.notes ?? "—"}</td>
                <td className="py-3 text-xs text-zinc-400">
                  {formatUpdatedAt(record.updatedAt)}
                </td>
              </tr>
            ))}
            {chickens.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-6 text-center text-sm text-zinc-400"
                >
                  No data yet. Please ask an admin to add a batch.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

