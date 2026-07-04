export type Category =
  | "Food"
  | "Transport"
  | "Housing"
  | "Utilities"
  | "Entertainment"
  | "Health"
  | "Shopping"
  | "Other";

export const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // ISO date string
  note?: string;
  createdAt: string;
}

export type NewExpense = Omit<Expense, "id" | "createdAt">;
