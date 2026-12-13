import { STATUSES, type Settings, type Territory } from "./types";

export class FieldError extends Error {}

export function text(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function requiredText(value: unknown, max: number, label: string): string {
  const cleaned = text(value, max);
  if (!cleaned) throw new FieldError(`${label} is required.`);
  return cleaned;
}

export function dateField(value: unknown): string | null {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new FieldError("Dates use YYYY-MM-DD.");
  }
  return value;
}

export function urlField(value: unknown): string {
  const cleaned = text(value, 600);
  if (!cleaned) return "";
  let url: URL;
  try {
    url = new URL(cleaned);
  } catch {
    throw new FieldError("Links need to start with http:// or https://.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new FieldError("Links need to start with http:// or https://.");
  }
  return url.toString();
}

export function territoryField(value: unknown): Territory {
  if (value === "overseas" || value === "us") return value;
  throw new FieldError("Choose Overseas or US.");
}

export function costField(value: unknown): "free" | "paid" {
  if (value === "free" || value === "paid") return value;
  throw new FieldError("Choose Free or Paid.");
}

export function statusField(value: unknown): string {
  if (typeof value === "string" && (STATUSES as readonly string[]).includes(value)) return value;
  throw new FieldError("Choose a status from the list.");
}

export function readSettings(body: Record<string, unknown>): Settings {
  const station = body.stationId;
  const clean = body.cleanExplicit;
  if (station !== "unconfirmed" && station !== "available" && station !== "unavailable") {
    throw new FieldError("Station ID availability needs a choice.");
  }
  if (clean !== "unconfirmed" && clean !== "clean" && clean !== "explicit") {
    throw new FieldError("Clean / explicit needs a choice.");
  }
  return {
    contactEmail: text(body.contactEmail, 200),
    contactPhone: text(body.contactPhone, 40),
    instagramHandle: text(body.instagramHandle, 80),
    stationId: station,
    cleanExplicit: clean,
    senderName: text(body.senderName, 80),
    senderRole: text(body.senderRole, 120),
  };
}
