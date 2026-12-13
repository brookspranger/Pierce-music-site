import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createOutlet, listOutlets } from "@/lib/data";
import { sql } from "@/lib/db";
import { FieldError, costField, requiredText, territoryField, text, urlField } from "@/lib/fields";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function GET() {
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  return NextResponse.json({ outlets: await listOutlets() });
}

export async function POST(request: Request) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  const count = await sql<{ n: number }>("select count(*)::int as n from outlets");
  if (Number(count[0]?.n ?? 0) >= 500) {
    return NextResponse.json({ error: "The tracker is full." }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Outlet details were missing." }, { status: 400 });
  }
  try {
    const territory = territoryField(body.territory);
    const country = text(body.country, 80);
    const category = text(body.category, 80);
    if (territory === "overseas" && !country) throw new FieldError("Choose a country.");
    if (territory === "us" && !category) throw new FieldError("Choose a region or category.");
    const cost = costField(body.cost ?? "free");
    const outlet = await createOutlet({
      territory,
      country: territory === "us" ? "" : country,
      category: territory === "us" ? category : "",
      stateRegion: text(body.stateRegion, 80),
      name: requiredText(body.name, 180, "Outlet name"),
      outletType: text(body.outletType, 80),
      cost,
      costLabel: text(body.costLabel, 80) || (cost === "paid" ? "Paid" : "Free"),
      submissionMethod: text(body.submissionMethod, 80),
      contactEmail: text(body.contactEmail, 240),
      submissionUrl: urlField(body.submissionUrl),
      templateNotes: text(body.templateNotes, 4000),
    });
    return NextResponse.json({ outlet });
  } catch (error) {
    const message = error instanceof FieldError ? error.message : "The outlet could not be saved.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
