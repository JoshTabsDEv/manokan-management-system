import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createChicken, getChickens } from "@/lib/chickens";

export async function GET() {
  const chickens = await getChickens();
  return NextResponse.json(chickens);
}

export async function POST(request: Request) {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (session?.user?.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const { batchName, quantity, status, notes } = body;

  if (!batchName || typeof quantity !== "number" || !status) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const record = await createChicken({
    batchName,
    quantity,
    status,
    notes: notes ?? null,
  });

  return NextResponse.json(record, { status: 201 });
}

