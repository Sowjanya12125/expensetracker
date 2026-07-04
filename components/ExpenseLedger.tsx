"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { CATEGORIES, Category, Expense } from "@/lib/types";
import { CATEGORY_COLORS } from "@/lib/categoryStyles";
import { formatINR } from "@/lib/currency";

export default function ExpenseLedger({
  expenses,
  onDelete,
}: {
  expenses: Expense[];
  onDelete: (id: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const visible =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="bg-[var(--ink-2)] border border-[var(--line)] rounded-lg">
      <div className="flex items-center justify-between p-5 pb-3 flex-wrap gap-3">
        <h2 className="font-display text-lg text-[var(--paper)]">Ledger</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as Category | "All")}
          className="bg-[var(--ink)] border border-[var(--line)] rounded-md px-3 py-1.5 text-xs text-[var(--paper)]"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="px-5 pb-6 text-sm text-[var(--paper-dim)]">
          No entries in this category yet.
        </p>
      ) : (
        <ul className="divide-y divide-[var(--line)]">
          {visible.map((e) => (
            <li
              key={e.id}
              className="fade-in flex items-center gap-3 px-5 py-3 group"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: CATEGORY_COLORS[e.category] }}
                aria-hidden
              />
              <div className="min-w-0">
                <div className="text-sm text-[var(--paper)] truncate">
                  {e.title}
                </div>
                <div className="text-xs text-[var(--paper-dim)]">
                  {e.category} ·{" "}
                  {new Date(e.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
              <span className="leader hidden sm:block" />
              <span className="font-mono text-sm text-[var(--paper)] shrink-0">
                {formatINR(e.amount)}
              </span>
              <button
                onClick={() => handleDelete(e.id)}
                disabled={deletingId === e.id}
                aria-label={`Delete ${e.title}`}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity text-[var(--paper-dim)] hover:text-[var(--bad)] shrink-0 disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
