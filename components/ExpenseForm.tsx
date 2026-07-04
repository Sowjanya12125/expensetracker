"use client";

import { useState } from "react";
import { CATEGORIES, Category, NewExpense } from "@/lib/types";

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function ExpenseForm({
  onAdd,
}: {
  onAdd: (expense: NewExpense) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsedAmount = parseFloat(amount);
    if (!title.trim()) {
      setError("Give the entry a title.");
      return;
    }
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Amount must be a positive number.");
      return;
    }

    setSubmitting(true);
    try {
      await onAdd({ title: title.trim(), amount: parsedAmount, category, date });
      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate(todayISO());
    } catch {
      setError("Couldn't save the entry. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--ink-2)] border border-[var(--line)] rounded-lg p-5 space-y-4"
    >
      <h2 className="font-display text-lg text-[var(--paper)]">New entry</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs uppercase tracking-wider text-[var(--paper-dim)]">
          Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery run"
            className="bg-[var(--ink)] border border-[var(--line)] rounded-md px-3 py-2 text-sm text-[var(--paper)] normal-case placeholder:text-[var(--paper-dim)]"
          />
        </label>

        <label className="flex flex-col gap-1 text-xs uppercase tracking-wider text-[var(--paper-dim)]">
          Amount (₹)
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            className="bg-[var(--ink)] border border-[var(--line)] rounded-md px-3 py-2 text-sm font-mono text-[var(--paper)] placeholder:text-[var(--paper-dim)]"
          />
        </label>

        <label className="flex flex-col gap-1 text-xs uppercase tracking-wider text-[var(--paper-dim)]">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="bg-[var(--ink)] border border-[var(--line)] rounded-md px-3 py-2 text-sm text-[var(--paper)] normal-case"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs uppercase tracking-wider text-[var(--paper-dim)]">
          Date
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            type="date"
            className="bg-[var(--ink)] border border-[var(--line)] rounded-md px-3 py-2 text-sm text-[var(--paper)] normal-case"
          />
        </label>
      </div>

      {error && <p className="text-sm text-[var(--bad)]">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto bg-[var(--brass)] text-[var(--ink)] font-medium text-sm px-5 py-2.5 rounded-md hover:bg-[var(--brass-soft)] transition-colors disabled:opacity-50"
      >
        {submitting ? "Saving…" : "Add entry"}
      </button>
    </form>
  );
}
