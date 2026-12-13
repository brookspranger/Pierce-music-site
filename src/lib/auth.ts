import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { sql } from "./db";
import type { ManagerUser } from "./types";

const scryptAsync = promisify(scrypt);
const COOKIE = "pierce_session";
const SESSION_DAYS = 14;
const DUMMY_HASH =
  "scrypt$16384$8$1$aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa$bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  return `scrypt$16384$8$1$${salt}$${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, nStr, rStr, pStr, salt, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hashHex) return false;
  const n = Number(nStr);
  const r = Number(rStr);
  const p = Number(pStr);
  if (n !== 16384 || r !== 8 || p !== 1) return false;
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  const expected = Buffer.from(hashHex, "hex");
  if (expected.length !== hash.length) return false;
  return timingSafeEqual(hash, expected);
}

type UserRow = {
  id: string;
  username: string;
  email: string;
  display_name: string;
  must_change_password: boolean;
  role: string;
  password_hash?: string;
};

function toUser(row: UserRow): ManagerUser {
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    displayName: row.display_name,
    mustChangePassword: row.must_change_password,
    role: row.role === "admin" ? "admin" : "member",
  };
}

const USER_COLUMNS = "u.id, u.username, u.email, u.display_name, u.must_change_password, u.role";

async function startSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql("insert into sessions (id, user_id, expires_at) values ($1, $2, $3)", [token, userId, expires.toISOString()]);
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function getSessionUser(): Promise<ManagerUser | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token || token.length < 32) return null;
  const rows = await sql<UserRow>(
    `select ${USER_COLUMNS}
     from sessions s
     join users u on u.id = s.user_id
     where s.id = $1 and s.expires_at > now()
     limit 1`,
    [token],
  );
  return rows[0] ? toUser(rows[0]) : null;
}

export async function login(identifier: string, password: string): Promise<ManagerUser | null> {
  const key = identifier.trim().toLowerCase();
  const rows = await sql<UserRow & { password_hash: string }>(
    `select id, username, email, display_name, must_change_password, role, password_hash
     from users
     where lower(username) = $1 or lower(email) = $1
     limit 1`,
    [key],
  );
  const row = rows[0];
  const stored = row?.password_hash ?? "";
  const ok = stored.startsWith("scrypt$") && (await verifyPassword(password, stored));
  if (!row || !ok) {
    await verifyPassword(password, DUMMY_HASH);
    return null;
  }
  await startSession(row.id);
  return toUser(row);
}

export async function deskPasswordReady(): Promise<boolean> {
  const rows = await sql<{ ready: boolean }>(
    "select (password_hash like 'scrypt$%') as ready from users where id = 'user-brooks' limit 1",
  );
  return Boolean(rows[0]?.ready);
}

export function bootstrapTokenMatches(input: string): boolean {
  const expected = process.env.MANAGER_BOOTSTRAP_TOKEN?.trim() ?? "";
  if (!expected || !input) return false;
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

export async function completeDeskSetup(password: string): Promise<ManagerUser | null> {
  const passwordHash = await hashPassword(password);
  const rows = await sql<UserRow>(
    `update users
     set password_hash = $1, must_change_password = false, role = 'admin'
     where id = 'user-brooks' and password_hash = ''
     returning id, username, email, display_name, must_change_password, role`,
    [passwordHash],
  );
  const row = rows[0];
  if (!row) return null;
  await startSession(row.id);
  return toUser(row);
}

export async function logout(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await sql("delete from sessions where id = $1", [token]);
  jar.set(COOKIE, "", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 0 });
}

export async function currentSessionId(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(COOKIE)?.value ?? null;
}
