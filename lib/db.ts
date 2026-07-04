import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import path from "path";
import { randomUUID } from "crypto";
import { Expense, NewExpense } from "./types";

interface Schema {
  expenses: Expense[];
}

const file = path.join(process.cwd(), "data", "db.json");
const adapter = new JSONFile<Schema>(file);
const db = new Low<Schema>(adapter, { expenses: [] });

let initialized = false;

async function ensureLoaded() {
  if (!initialized) {
    await db.read();
    db.data ||= { expenses: [] };
    initialized = true;
  }
}

/**
 * Repository layer for Expense persistence.
 * Swappable: replace the body of these functions with Prisma Client
 * calls (e.g. prisma.expense.findMany()) without touching any caller —
 * this is the seam that keeps the API routes storage-agnostic.
 */
export const ExpenseRepository = {
  async findAll(): Promise<Expense[]> {
    await ensureLoaded();
    return [...db.data.expenses].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  },

  async findById(id: string): Promise<Expense | undefined> {
    await ensureLoaded();
    return db.data.expenses.find((e) => e.id === id);
  },

  async create(input: NewExpense): Promise<Expense> {
    await ensureLoaded();
    const expense: Expense = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    };
    db.data.expenses.push(expense);
    await db.write();
    return expense;
  },

  async update(id: string, input: Partial<NewExpense>): Promise<Expense | null> {
    await ensureLoaded();
    const idx = db.data.expenses.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    db.data.expenses[idx] = { ...db.data.expenses[idx], ...input };
    await db.write();
    return db.data.expenses[idx];
  },

  async remove(id: string): Promise<boolean> {
    await ensureLoaded();
    const before = db.data.expenses.length;
    db.data.expenses = db.data.expenses.filter((e) => e.id !== id);
    await db.write();
    return db.data.expenses.length < before;
  },
};
