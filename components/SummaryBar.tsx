import { Expense } from "@/lib/types";
import { formatINR } from "@/lib/currency";

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default function SummaryBar({ expenses }: { expenses: Expense[] }) {
  const now = new Date();
  const monthStart = startOfMonth(now);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const thisMonth = expenses
    .filter((e) => new Date(e.date) >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0);
  const avgTicket = expenses.length ? total / expenses.length : 0;
  const largest = expenses.reduce(
    (max, e) => (e.amount > max ? e.amount : max),
    0
  );

  const stats = [
    { label: "Total tracked", value: total },
    { label: "This month", value: thisMonth },
    { label: "Average entry", value: avgTicket },
    { label: "Largest entry", value: largest },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--line)] rounded-lg overflow-hidden border border-[var(--line)]">
      {stats.map((s) => (
        <div key={s.label} className="bg-[var(--ink-2)] p-5">
          <div className="text-xs uppercase tracking-wider text-[var(--paper-dim)] mb-2">
            {s.label}
          </div>
          <div className="font-display text-3xl text-[var(--paper)]">
            {formatINR(s.value)}
          </div>
        </div>
      ))}
    </div>
  );
}
