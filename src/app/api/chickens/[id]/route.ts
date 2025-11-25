import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import { authOptions } from "@/lib/auth";
import { deleteChicken, updateChicken } from "@/lib/chickens";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function requireAdminSession() {
  const session = (await getServerSession(authOptions)) as Session | null;
  if (session?.user?.role !== "admin") {
    return null;
  }
  return session;
}

export async function PUT(request: Request, context: RouteContext) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  const params = await context.params;
  const recordId = Number(params.id);
  if (Number.isNaN(recordId)) {
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  const body = await request.json();
  if (!body.batchName || typeof body.quantity !== "number" || !body.status) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const record = await updateChicken(recordId, {
    batchName: body.batchName,
    quantity: body.quantity,
    status: body.status,
    notes: body.notes ?? null,
  });

  return NextResponse.json(record);
}

export async function DELETE(
  _request: Request,
  context: RouteContext,
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  const params = await context.params;
  const recordId = Number(params.id);
  if (Number.isNaN(recordId)) {
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  await deleteChicken(recordId);
  return NextResponse.json({ success: true });
}

