import { NextResponse } from "next/server";
import { currentSessionId, getSessionUser, verifyPassword } from "@/lib/auth";
import { changePassword } from "@/lib/data";
import { sql } from "@/lib/db";
import { assertCsrf } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  let body: { currentPassword?: unknown; nextPassword?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Password details were missing." }, { status: 400 });
  }
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const nextPassword = typeof body.nextPassword === "string" ? body.nextPassword : "";
  if (nextPassword.length < 10 || nextPassword.length > 200) {
    return NextResponse.json({ error: "Use a new password of at least 10 characters." }, { status: 400 });
  }
  const rows = await sql<{ password_hash: string }>("select password_hash from users where id = $1", [user.id]);
  const hash = rows[0]?.password_hash ?? "";
  const ok = hash ? await verifyPassword(currentPassword, hash) : false;
  if (!ok) return NextResponse.json({ error: "The current password doesn't match." }, { status: 400 });
  const sessionId = await currentSessionId();
  if (!sessionId) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  await changePassword(user.id, sessionId, nextPassword);
  return NextResponse.json({ ok: true });
}
