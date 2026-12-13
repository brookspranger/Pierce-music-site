import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getSettings, saveSettings } from "@/lib/data";
import { FieldError, readSettings } from "@/lib/fields";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function GET() {
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  return NextResponse.json({ settings: await getSettings() });
}

export async function PUT(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Settings were missing." }, { status: 400 });
  }
  try {
    const settings = await saveSettings(readSettings(body));
    return NextResponse.json({ settings });
  } catch (error) {
    const message = error instanceof FieldError ? error.message : "Settings could not be saved.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
