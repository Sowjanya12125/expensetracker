"use client";

import { useEffect, useState } from "react";
import { Expense, NewExpense } from "@/lib/types";
import SummaryBar from "./SummaryBar";
import CategoryChart from "./CategoryChart";
import MonthlyChart from "./MonthlyChart";
import ExpenseForm from "./ExpenseForm";
import ExpenseLedger from "./ExpenseLedger";

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/expenses")
      .then((res) => res.json())
      .then((data) => setExpenses(data.expenses))
      .catch(() => setErrorMsg("Couldn't load expenses."))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(input: NewExpense) {
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error("Failed to add expense");
    const data = await res.json();
    setExpenses((prev) => [data.expense, ...prev]);
  }

  async function handleDelete(id: string) {
    const prev = expenses;
    setExpenses((cur) => cur.filter((e) => e.id !== id));
    const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setExpenses(prev);
      setErrorMsg("Couldn't delete that entry.");
    }
  }

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--brass)]">
          Personal Finance
        </p>
        <h1 className="font-display text-4xl text-[var(--paper)]">
          ExpenseFlow
        </h1>
        <p className="text-sm text-[var(--paper-dim)]">
          A running ledger of where the money actually goes.
        </p>
      </header>

      {errorMsg && (
        <div className="text-sm text-[var(--bad)] bg-[var(--ink-2)] border border-[var(--line)] rounded-md px-4 py-2">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[var(--paper-dim)]">Loading ledger…</p>
      ) : (
        <>
          <SummaryBar expenses={expenses} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[var(--ink-2)] border border-[var(--line)] rounded-lg p-5">
              <h2 className="font-display text-lg text-[var(--paper)] mb-3">
                By category
              </h2>
              <CategoryChart expenses={expenses} />
            </div>
            <div className="bg-[var(--ink-2)] border border-[var(--line)] rounded-lg p-5">
              <h2 className="font-display text-lg text-[var(--paper)] mb-3">
                Last 6 months
              </h2>
              <MonthlyChart expenses={expenses} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-6 items-start">
            <ExpenseForm onAdd={handleAdd} />
            <ExpenseLedger expenses={expenses} onDelete={handleDelete} />
          </div>
        </>
      )}
    </main>
  );
}
