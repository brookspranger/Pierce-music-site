import { NextResponse } from "next/server";
import { bootstrapTokenMatches, completeDeskSetup, deskPasswordReady } from "@/lib/auth";
import { assertCsrf, clientKey, rateLimit } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  if (!(await rateLimit(`setup:${clientKey(request)}`, 8))) {
    return NextResponse.json({ error: "Too many setup attempts. Wait a few minutes and try again." }, { status: 429 });
  }
  if (!(process.env.MANAGER_BOOTSTRAP_TOKEN?.trim())) {
    return NextResponse.json({ error: "Desk setup is not configured on this host." }, { status: 503 });
  }
  if (await deskPasswordReady()) {
    return NextResponse.json({ error: "The desk password is already set." }, { status: 409 });
  }
  let body: { token?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Setup details were missing." }, { status: 400 });
  }
  const token = typeof body.token === "string" ? body.token : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!bootstrapTokenMatches(token)) {
    return NextResponse.json({ error: "That setup token does not match." }, { status: 401 });
  }
  if (password.length < 10 || password.length > 200) {
    return NextResponse.json({ error: "Use a password of at least 10 characters." }, { status: 400 });
  }
  const user = await completeDeskSetup(password);
  if (!user) {
    return NextResponse.json({ error: "The desk password is already set." }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}
