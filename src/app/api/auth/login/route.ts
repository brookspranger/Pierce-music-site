import { NextResponse } from "next/server";
import { login } from "@/lib/auth";
import { assertCsrf, clientKey, rateLimit } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  if (!(await rateLimit(`login:${clientKey(request)}`))) {
    return NextResponse.json({ error: "Too many sign-in attempts. Wait a few minutes and try again." }, { status: 429 });
  }
  let body: { identifier?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Sign-in details were missing." }, { status: 400 });
  }
  const identifier = typeof body.identifier === "string" ? body.identifier : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!identifier.trim() || !password) {
    return NextResponse.json({ error: "Enter a username and password." }, { status: 400 });
  }
  const user = await login(identifier, password);
  if (!user) {
    return NextResponse.json({ error: "Those details don't match a manager account." }, { status: 401 });
  }
  return NextResponse.json({ user });
}
