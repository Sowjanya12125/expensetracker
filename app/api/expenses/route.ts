import { NextRequest, NextResponse } from "next/server";
import { ExpenseRepository } from "@/lib/db";
import { CATEGORIES, NewExpense } from "@/lib/types";

export async function GET() {
  const expenses = await ExpenseRepository.findAll();
  return NextResponse.json({ expenses });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { title, amount, category, date, note } = body as Partial<NewExpense>;

  if (!title || typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }
  if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
    return NextResponse.json(
      { error: "Amount must be a positive number." },
      { status: 400 }
    );
  }
  if (!category || !CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Invalid category." }, { status: 400 });
  }
  if (!date || Number.isNaN(new Date(date).getTime())) {
    return NextResponse.json({ error: "Invalid date." }, { status: 400 });
  }

  const expense = await ExpenseRepository.create({
    title: title.trim(),
    amount,
    category,
    date,
    note: note?.trim() || undefined,
  });

  return NextResponse.json({ expense }, { status: 201 });
}
