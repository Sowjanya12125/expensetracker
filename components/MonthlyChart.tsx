"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Expense } from "@/lib/types";
import { formatINR } from "@/lib/currency";

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(key: string) {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", {
    month: "short",
  });
}

export default function MonthlyChart({ expenses }: { expenses: Expense[] }) {
  const now = new Date();
  const months: string[] = [];
  for (let i = 5; i >= 0; i--) {
    months.push(monthKey(new Date(now.getFullYear(), now.getMonth() - i, 1)));
  }

  const totals = new Map(months.map((m) => [m, 0]));
  for (const e of expenses) {
    const key = monthKey(new Date(e.date));
    if (totals.has(key)) {
      totals.set(key, (totals.get(key) ?? 0) + e.amount);
    }
  }

  const data = months.map((m) => ({
    month: monthLabel(m),
    total: Number((totals.get(m) ?? 0).toFixed(2)),
  }));

  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis
            dataKey="month"
            tick={{ fill: "var(--paper-dim)", fontSize: 12 }}
            axisLine={{ stroke: "var(--line)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "var(--paper-dim)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "var(--line)", opacity: 0.4 }}
            contentStyle={{
              background: "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: 8,
              color: "var(--paper)",
              fontSize: 13,
            }}
            formatter={(value) => [formatINR(Number(value)), "Spent"]}
          />
          <Bar dataKey="total" fill="var(--brass)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
