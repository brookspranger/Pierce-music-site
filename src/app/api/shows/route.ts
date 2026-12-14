import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createShow, listShows } from "@/lib/data";
import { sql } from "@/lib/db";
import { FieldError, dateField, requiredText, text, urlField } from "@/lib/fields";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";
import type { ShowAct } from "@/lib/types";

export const dynamic = "force-dynamic";

function actField(value: unknown): ShowAct {
  if (value === "pierce" || value === "love_bucket") return value;
  throw new FieldError("Choose Pierce or Love Bucket.");
}

export async function GET() {
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  return NextResponse.json({ shows: await listShows() });
}

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  const count = await sql<{ n: number }>("select count(*)::int as n from shows");
  if (Number(count[0]?.n ?? 0) >= 400) {
    return NextResponse.json({ error: "The show list is full." }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Show details were missing." }, { status: 400 });
  }
  try {
    const showDate = dateField(body.showDate);
    if (!showDate) throw new FieldError("A show date is required.");
    const show = await createShow({
      showDate,
      venue: requiredText(body.venue, 160, "Venue"),
      city: text(body.city, 120),
      ticketUrl: urlField(body.ticketUrl),
      act: actField(body.act),
    });
    return NextResponse.json({ show });
  } catch (error) {
    const message = error instanceof FieldError ? error.message : "The show could not be saved.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
