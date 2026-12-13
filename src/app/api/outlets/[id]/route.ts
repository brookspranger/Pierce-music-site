import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteOutlet, updateOutlet } from "@/lib/data";
import { FieldError, costField, dateField, statusField, territoryField, text, urlField } from "@/lib/fields";
import { assertCsrf, assertDeskOpen } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  const { id } = await context.params;
  if (!/^[\w-]{1,40}$/.test(id)) return NextResponse.json({ error: "Unknown outlet." }, { status: 404 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Update was missing." }, { status: 400 });
  }
  try {
    const patch: Record<string, string | null> = {};
    if ("status" in body) patch.status = statusField(body.status);
    if ("dateSent" in body) patch.dateSent = dateField(body.dateSent);
    if ("followUpDate" in body) patch.followUpDate = dateField(body.followUpDate);
    if ("response" in body) patch.response = text(body.response, 4000);
    if ("featureLink" in body) patch.featureLink = urlField(body.featureLink);
    if ("featureNotes" in body) patch.featureNotes = text(body.featureNotes, 4000);
    if ("name" in body) patch.name = text(body.name, 180);
    if ("outletType" in body) patch.outletType = text(body.outletType, 80);
    if ("submissionMethod" in body) patch.submissionMethod = text(body.submissionMethod, 80);
    if ("contactEmail" in body) patch.contactEmail = text(body.contactEmail, 240);
    if ("submissionUrl" in body) patch.submissionUrl = urlField(body.submissionUrl);
    if ("templateNotes" in body) patch.templateNotes = text(body.templateNotes, 4000);
    if ("stateRegion" in body) patch.stateRegion = text(body.stateRegion, 80);
    if ("cost" in body) patch.cost = costField(body.cost);
    if ("costLabel" in body) patch.costLabel = text(body.costLabel, 80);
    if ("territory" in body) patch.territory = territoryField(body.territory);
    if ("country" in body) patch.country = text(body.country, 80);
    if ("category" in body) patch.category = text(body.category, 80);
    if (patch.name === "") return NextResponse.json({ error: "Outlet name is required." }, { status: 400 });
    const outlet = await updateOutlet(id, patch);
    if (!outlet) return NextResponse.json({ error: "Unknown outlet." }, { status: 404 });
    return NextResponse.json({ outlet });
  } catch (error) {
    const message = error instanceof FieldError ? error.message : "The outlet could not be saved.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const csrf = assertCsrf(request);
  if (csrf) return csrf;
  const locked = assertDeskOpen(await getSessionUser());
  if (locked) return locked;
  const { id } = await context.params;
  const removed = await deleteOutlet(id);
  if (!removed) return NextResponse.json({ error: "Unknown outlet." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
