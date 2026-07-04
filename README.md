# ExpenseFlow

A full-stack personal expense tracker with a live analytics dashboard — built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

Track spending, filter by category, and see where your money goes across a category breakdown and a 6-month trend, all backed by a real REST API.

## Features

- **Full CRUD API** — `GET / POST /api/expenses` and `PUT / DELETE /api/expenses/[id]`, with server-side validation
- **Live dashboard** — total tracked, monthly spend, average and largest entry, updated instantly on add/delete
- **Category breakdown** — donut chart (Recharts) with a color-coded legend
- **Spending trend** — bar chart of the last 6 months
- **Filterable ledger** — client-side category filter, optimistic delete
- **Typed end-to-end** — shared `Expense` types between API routes, data layer, and UI components
- **Accessible & responsive** — keyboard focus states, works down to mobile width

## Tech stack

| Layer      | Choice                                   |
|------------|-------------------------------------------|
| Framework  | Next.js 14 (App Router, Route Handlers)  |
| Language   | TypeScript                                |
| Styling    | Tailwind CSS v4                           |
| Charts     | Recharts                                  |
| Data layer | lowdb (JSON file) behind a repository interface |
| Icons      | lucide-react                              |

## Why lowdb instead of Postgres/Prisma?

This is a portfolio-scale project, so the data layer is intentionally isolated behind `lib/db.ts`'s `ExpenseRepository` — a repository interface with `findAll`, `findById`, `create`, `update`, `remove`. The API routes never touch storage directly; they only call the repository.

That means swapping the backing store for Prisma + Postgres (or any other database) is a change to one file, not a rewrite of the app:

```ts
// lib/db.ts, findAll(), after swapping to Prisma:
async findAll() {
  return prisma.expense.findMany({ orderBy: { date: "desc" } });
}
```

This mirrors how production codebases separate persistence from business logic.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sample data ships in `data/db.json` so the dashboard isn't empty on first load.

## Project structure

```
app/
  api/expenses/route.ts        # GET (list), POST (create)
  api/expenses/[id]/route.ts   # PUT (update), DELETE
  page.tsx                     # renders the dashboard
components/
  Dashboard.tsx                 # client state + data fetching
  SummaryBar.tsx                 # stat cards
  CategoryChart.tsx              # donut chart + legend
  MonthlyChart.tsx                # 6-month bar chart
  ExpenseForm.tsx                 # add-entry form with validation
  ExpenseLedger.tsx                # filterable list with delete
lib/
  types.ts                      # shared Expense/Category types
  db.ts                         # repository layer over lowdb
  categoryStyles.ts              # category to color mapping
data/db.json                   # JSON "database" file
```

## Possible next steps

- Swap the data layer for Prisma + PostgreSQL (interface is already isolated for this)
- Add auth (NextAuth) so entries are scoped per user
- Add budgets per category with over-budget alerts
- Add pagination / date-range filtering for large ledgers
- Add integration tests for the API routes (Vitest + Supertest)

## License

MIT
