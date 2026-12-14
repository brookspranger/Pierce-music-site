import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteShow } from "@/lib/data";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  const { id } = await context.params;
  if (!/^show-[\w-]{1,40}$/.test(id)) return NextResponse.json({ error: "Unknown show." }, { status: 404 });
  const removed = await deleteShow(id);
  if (!removed) return NextResponse.json({ error: "Unknown show." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
