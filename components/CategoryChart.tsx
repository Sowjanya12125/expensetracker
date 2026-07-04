"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Expense } from "@/lib/types";
import { CATEGORY_COLORS } from "@/lib/categoryStyles";
import { formatINR } from "@/lib/currency";

export default function CategoryChart({ expenses }: { expenses: Expense[] }) {
  const byCategory = new Map<string, number>();
  for (const e of expenses) {
    byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
  }
  const data = Array.from(byCategory.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-[var(--paper-dim)] text-sm">
        No entries yet — add one to see the breakdown.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={2}
              stroke="var(--ink-2)"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name as keyof typeof CATEGORY_COLORS]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--ink)",
                border: "1px solid var(--line)",
                borderRadius: 8,
                color: "var(--paper)",
                fontSize: 13,
              }}
              formatter={(value) => [formatINR(Number(value)), ""]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-2">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2 text-sm">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: CATEGORY_COLORS[d.name as keyof typeof CATEGORY_COLORS] }}
            />
            <span className="text-[var(--paper)]">{d.name}</span>
            <span className="leader" />
            <span className="font-mono text-[var(--paper-dim)]">
              {formatINR(d.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
