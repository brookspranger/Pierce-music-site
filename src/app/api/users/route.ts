import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { addUser, listUsers } from "@/lib/data";
import { sql } from "@/lib/db";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function GET() {
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  return NextResponse.json({ users: await listUsers() });
}

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const actor = await getSessionUser();
  const locked = assertDeskOpen(actor);
  if (locked) return locked;
  if (actor?.role !== "admin") {
    return NextResponse.json({ error: "Only an admin can add a desk sign-in." }, { status: 403 });
  }
  const count = await sql<{ n: number }>("select count(*)::int as n from users");
  if (Number(count[0]?.n ?? 0) >= 8) {
    return NextResponse.json({ error: "This desk already has enough sign-ins." }, { status: 400 });
  }
  let body: { username?: unknown; email?: unknown; displayName?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Account details were missing." }, { status: 400 });
  }
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const displayName = typeof body.displayName === "string" ? body.displayName.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[a-zA-Z0-9._-]{2,40}$/.test(username)) {
    return NextResponse.json({ error: "Usernames use 2–40 letters, numbers, dots, dashes, or underscores." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a real email address for this person." }, { status: 400 });
  }
  if (displayName.length < 2 || displayName.length > 80) {
    return NextResponse.json({ error: "Enter the person's name." }, { status: 400 });
  }
  if (password.length < 10 || password.length > 200) {
    return NextResponse.json({ error: "Use a password of at least 10 characters." }, { status: 400 });
  }
  try {
    const created = await addUser({ username, email, displayName, password });
    return NextResponse.json({ user: created });
  } catch {
    return NextResponse.json({ error: "That username or email is already in use." }, { status: 409 });
  }
}
