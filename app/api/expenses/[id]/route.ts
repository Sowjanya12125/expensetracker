import { NextRequest, NextResponse } from "next/server";
import { ExpenseRepository } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const updated = await ExpenseRepository.update(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Expense not found." }, { status: 404 });
  }
  return NextResponse.json({ expense: updated });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await ExpenseRepository.remove(id);
  if (!deleted) {
    return NextResponse.json({ error: "Expense not found." }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
