import { NextResponse } from "next/server";
import { logout } from "@/lib/auth";
import { assertCsrf } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  await logout();
  return NextResponse.json({ ok: true });
}
