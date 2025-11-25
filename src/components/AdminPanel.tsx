"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ChickenRecord } from "@/lib/chickens";

type Props = {
  chickens: ChickenRecord[];
};

const defaultFormState = {
  batchName: "",
  quantity: "",
  status: "Healthy",
  notes: "",
};

type FormState = typeof defaultFormState;

const timestampFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

const formatUpdatedAt = (value: string) =>
  timestampFormatter.format(new Date(value));

export default function AdminPanel({ chickens }: Props) {
  const router = useRouter();
  const [formState, setFormState] = useState<FormState>(defaultFormState);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const actionLabel = useMemo(
    () => (editingId ? "Update Batch" : "Add Batch"),
    [editingId],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch(
        editingId ? `/api/chickens/${editingId}` : "/api/chickens",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            batchName: formState.batchName,
            quantity: Number(formState.quantity),
            status: formState.status,
            notes: formState.notes || null,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to save batch");
      }

      setFormState(defaultFormState);
      setEditingId(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditing = (record: ChickenRecord) => {
    setEditingId(record.id);
    setFormState({
      batchName: record.batchName,
      quantity: String(record.quantity),
      status: record.status,
      notes: record.notes ?? "",
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this batch?")) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/chickens/${id}`, { method: "DELETE" });
      if (!res.ok) {
        throw new Error("Failed to delete batch");
      }
      if (editingId === id) {
        setEditingId(null);
        setFormState(defaultFormState);
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">
              {editingId ? "Edit Batch" : "New Batch"}
            </h2>
            <p className="text-sm text-zinc-500">
              Track chickens per batch, quantity, and health status.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormState(defaultFormState);
              }}
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              Cancel edit
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-zinc-700">
              Batch name
            </label>
            <input
              required
              value={formState.batchName}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  batchName: event.target.value,
                }))
              }
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Broiler Batch A"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
            <label className="text-sm font-medium text-zinc-700">
                Quantity
              </label>
              <input
                type="number"
                min={0}
                required
                value={formState.quantity}
                onChange={(event) =>
                  setFormState((prev) => ({
                    ...prev,
                  quantity: event.target.value,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Status
              </label>
              <select
                value={formState.status}
                onChange={(event) =>
                  setFormState((prev) => ({
                    ...prev,
                    status: event.target.value,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                <option value="Healthy">Healthy</option>
                <option value="Needs Checkup">Needs Checkup</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-700">Notes</label>
            <textarea
              value={formState.notes}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  notes: event.target.value,
                }))
              }
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              rows={3}
              placeholder="Optional remarks"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Saving..." : actionLabel}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-zinc-900">
          Active batches ({chickens.length})
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
                <th className="py-2">Batch</th>
                <th className="py-2">Quantity</th>
                <th className="py-2">Status</th>
                <th className="py-2">Updated</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {chickens.map((record) => (
                <tr key={record.id} className="text-zinc-700">
                  <td className="py-3 font-medium">{record.batchName}</td>
                  <td className="py-3">{record.quantity}</td>
                  <td className="py-3">{record.status}</td>
                  <td className="py-3 text-xs text-zinc-400">
                    {formatUpdatedAt(record.updatedAt)}
                  </td>
                  <td className="py-3">
                    <div className="flex justify-end gap-2 text-xs font-semibold">
                      <button
                        onClick={() => startEditing(record)}
                        className="rounded-lg border border-zinc-200 px-3 py-1 text-indigo-600 hover:bg-indigo-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="rounded-lg border border-transparent px-3 py-1 text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {chickens.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-center text-sm text-zinc-400"
                  >
                    No batches yet. Use the form to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

