import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "./db";
import type { ManagerUser } from "./types";

function blocked() {
  return NextResponse.json({ error: "This request was blocked." }, { status: 403 });
}

function configuredHosts(): Set<string> {
  const hosts = new Set([
    "localhost",
    "127.0.0.1",
    "::1",
    "boil-my-blood.apps.grok.bot",
    "makemusicmakelove.com",
    "www.makemusicmakelove.com",
  ]);
  for (const key of ["VERCEL_URL", "VERCEL_PROJECT_PRODUCTION_URL"]) {
    const raw = process.env[key]?.trim();
    if (!raw) continue;
    hosts.add(raw.replace(/^https?:\/\//, "").split("/")[0].toLowerCase());
  }
  for (const part of (process.env.APP_ORIGINS ?? "").split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    try {
      hosts.add(new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`).hostname.toLowerCase());
    } catch {
      hosts.add(trimmed.toLowerCase());
    }
  }
  return hosts;
}

function isOwnOrigin(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  return configuredHosts().has(url.hostname.toLowerCase());
}

export function assertDeskOpen(user: ManagerUser | null): NextResponse | null {
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (user.mustChangePassword) {
    return NextResponse.json(
      { error: "Choose a new desk password on Account before using the rest of the desk." },
      { status: 403 },
    );
  }
  return null;
}

export function assertCsrf(request: Request): NextResponse | null {
  const site = request.headers.get("sec-fetch-site");
  if (site) {
    if (site === "same-origin" || site === "none") return null;
    return blocked();
  }
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  if (!origin || origin === "null" || !referer) return blocked();
  if (!isOwnOrigin(origin)) return blocked();
  try {
    if (new URL(referer).origin !== new URL(origin).origin) return blocked();
  } catch {
    return blocked();
  }
  return null;
}

export async function rateLimit(key: string, limit = 8): Promise<boolean> {
  const bucket = key.slice(0, 120);
  await sql("delete from login_attempts where created_at < now() - interval '15 minutes'");
  const rows = await sql<{ n: number }>(
    "select count(*)::int as n from login_attempts where attempt_key = $1",
    [bucket],
  );
  if (Number(rows[0]?.n ?? 0) >= limit) return false;
  await sql("insert into login_attempts (id, attempt_key) values ($1, $2)", [
    `la-${randomBytes(8).toString("hex")}`,
    bucket,
  ]);
  return true;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  return (forwarded || "local").slice(0, 80);
}
