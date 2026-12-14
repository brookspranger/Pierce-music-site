import { randomBytes } from "node:crypto";
import { sql } from "./db";
import { hashPassword } from "./auth";
import type { ManagerUser, Outlet, Settings, Show, ShowAct, Status, Territory } from "./types";

type OutletRow = {
  id: string;
  territory: Territory;
  country: string;
  category: string;
  stateRegion: string;
  name: string;
  outletType: string;
  cost: "free" | "paid";
  costLabel: string;
  submissionMethod: string;
  contactEmail: string;
  submissionUrl: string;
  templateNotes: string;
  status: Status;
  dateSent: string | null;
  followUpDate: string | null;
  response: string;
  featureLink: string;
  featureNotes: string;
  sortOrder: number;
};

const OUTLET_SELECT = `select
  id,
  territory,
  country,
  category,
  state_region as "stateRegion",
  name,
  outlet_type as "outletType",
  cost,
  cost_label as "costLabel",
  submission_method as "submissionMethod",
  contact_email as "contactEmail",
  submission_url as "submissionUrl",
  template_notes as "templateNotes",
  status,
  to_char(date_sent, 'YYYY-MM-DD') as "dateSent",
  to_char(follow_up_date, 'YYYY-MM-DD') as "followUpDate",
  response,
  feature_link as "featureLink",
  feature_notes as "featureNotes",
  sort_order as "sortOrder"
from outlets`;

function mapOutlet(row: OutletRow): Outlet {
  return {
    ...row,
    dateSent: row.dateSent ?? "",
    followUpDate: row.followUpDate ?? "",
    sortOrder: Number(row.sortOrder),
  };
}

export async function listOutlets(): Promise<Outlet[]> {
  const rows = await sql<OutletRow>(`${OUTLET_SELECT} order by sort_order asc, name asc`);
  return rows.map(mapOutlet);
}

export async function getOutlet(id: string): Promise<Outlet | null> {
  const rows = await sql<OutletRow>(`${OUTLET_SELECT} where id = $1`, [id]);
  return rows[0] ? mapOutlet(rows[0]) : null;
}

const COLUMN: Record<string, string> = {
  territory: "territory",
  country: "country",
  category: "category",
  stateRegion: "state_region",
  name: "name",
  outletType: "outlet_type",
  cost: "cost",
  costLabel: "cost_label",
  submissionMethod: "submission_method",
  contactEmail: "contact_email",
  submissionUrl: "submission_url",
  templateNotes: "template_notes",
  status: "status",
  dateSent: "date_sent",
  followUpDate: "follow_up_date",
  response: "response",
  featureLink: "feature_link",
  featureNotes: "feature_notes",
};

export async function updateOutlet(id: string, patch: Record<string, string | null>): Promise<Outlet | null> {
  const sets: string[] = [];
  const params: unknown[] = [];
  for (const [key, column] of Object.entries(COLUMN)) {
    if (!(key in patch)) continue;
    params.push(patch[key]);
    sets.push(`${column} = $${params.length}`);
  }
  if (sets.length === 0) return getOutlet(id);
  params.push(id);
  sets.push("updated_at = now()");
  await sql(`update outlets set ${sets.join(", ")} where id = $${params.length}`, params);
  return getOutlet(id);
}

export async function createOutlet(input: {
  territory: Territory;
  country: string;
  category: string;
  stateRegion: string;
  name: string;
  outletType: string;
  cost: "free" | "paid";
  costLabel: string;
  submissionMethod: string;
  contactEmail: string;
  submissionUrl: string;
  templateNotes: string;
}): Promise<Outlet> {
  const next = await sql<{ n: number }>("select coalesce(max(sort_order), 0) + 1 as n from outlets");
  const id = `out-${randomBytes(8).toString("hex")}`;
  await sql(
    `insert into outlets (
      id, territory, country, category, state_region, name, outlet_type, cost, cost_label,
      submission_method, contact_email, submission_url, template_notes, sort_order
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [
      id,
      input.territory,
      input.country,
      input.category,
      input.stateRegion,
      input.name,
      input.outletType,
      input.cost,
      input.costLabel,
      input.submissionMethod,
      input.contactEmail,
      input.submissionUrl,
      input.templateNotes,
      Number(next[0]?.n ?? 1),
    ],
  );
  const created = await getOutlet(id);
  if (!created) throw new Error("Outlet was not saved.");
  return created;
}

export async function deleteOutlet(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>("delete from outlets where id = $1 returning id", [id]);
  return rows.length > 0;
}

type SettingsRow = {
  contactEmail: string;
  contactPhone: string;
  instagramHandle: string;
  stationId: Settings["stationId"];
  cleanExplicit: Settings["cleanExplicit"];
  senderName: string;
  senderRole: string;
};

const SETTINGS_SELECT = `select
  contact_email as "contactEmail",
  contact_phone as "contactPhone",
  instagram_handle as "instagramHandle",
  station_id as "stationId",
  clean_explicit as "cleanExplicit",
  sender_name as "senderName",
  sender_role as "senderRole"
from artist_settings where id = 1`;

export async function getSettings(): Promise<Settings> {
  const rows = await sql<SettingsRow>(SETTINGS_SELECT);
  const row = rows[0];
  if (!row) {
    return {
      contactEmail: "",
      contactPhone: "",
      instagramHandle: "",
      stationId: "unconfirmed",
      cleanExplicit: "unconfirmed",
      senderName: "",
      senderRole: "",
    };
  }
  return row;
}

export async function saveSettings(settings: Settings): Promise<Settings> {
  await sql(
    `update artist_settings set
      contact_email = $1,
      contact_phone = $2,
      instagram_handle = $3,
      station_id = $4,
      clean_explicit = $5,
      sender_name = $6,
      sender_role = $7,
      updated_at = now()
    where id = 1`,
    [
      settings.contactEmail,
      settings.contactPhone,
      settings.instagramHandle,
      settings.stationId,
      settings.cleanExplicit,
      settings.senderName,
      settings.senderRole,
    ],
  );
  return getSettings();
}

export async function listUsers(): Promise<ManagerUser[]> {
  const rows = await sql<{
    id: string;
    username: string;
    email: string;
    display_name: string;
    must_change_password: boolean;
    role: ManagerUser["role"];
  }>("select id, username, email, display_name, must_change_password, role from users order by created_at asc");
  return rows.map((row) => ({
    id: row.id,
    username: row.username,
    email: row.email,
    displayName: row.display_name,
    mustChangePassword: row.must_change_password,
    role: row.role === "admin" ? "admin" : "member",
  }));
}

export async function addUser(input: { username: string; email: string; displayName: string; password: string }): Promise<ManagerUser> {
  const id = `user-${randomBytes(6).toString("hex")}`;
  const passwordHash = await hashPassword(input.password);
  await sql(
    `insert into users (id, username, email, display_name, password_hash, must_change_password, role)
     values ($1, $2, $3, $4, $5, true, 'member')`,
    [id, input.username, input.email, input.displayName, passwordHash],
  );
  return {
    id,
    username: input.username,
    email: input.email,
    displayName: input.displayName,
    mustChangePassword: true,
    role: "member",
  };
}

export async function changePassword(userId: string, sessionId: string, nextPassword: string): Promise<void> {
  const passwordHash = await hashPassword(nextPassword);
  await sql("update users set password_hash = $1, must_change_password = false where id = $2", [passwordHash, userId]);
  await sql("delete from sessions where user_id = $1 and id <> $2", [userId, sessionId]);
}

const SHOW_SELECT = `select
  id,
  to_char(show_date, 'YYYY-MM-DD') as "showDate",
  venue,
  city,
  ticket_url as "ticketUrl",
  act
from shows`;

function mapShow(row: Show): Show {
  return { ...row, act: row.act === "love_bucket" ? "love_bucket" : "pierce" };
}

export async function listUpcomingShows(): Promise<Show[]> {
  const rows = await sql<Show>(`${SHOW_SELECT} where show_date >= current_date order by show_date asc, venue asc`);
  return rows.map(mapShow);
}

export async function listShows(): Promise<Show[]> {
  const rows = await sql<Show>(`${SHOW_SELECT} order by show_date asc, venue asc`);
  return rows.map(mapShow);
}

export async function createShow(input: {
  showDate: string;
  venue: string;
  city: string;
  ticketUrl: string;
  act: ShowAct;
}): Promise<Show> {
  const id = `show-${randomBytes(6).toString("hex")}`;
  await sql(
    `insert into shows (id, show_date, venue, city, ticket_url, act) values ($1, $2, $3, $4, $5, $6)`,
    [id, input.showDate, input.venue, input.city, input.ticketUrl, input.act],
  );
  return { id, ...input };
}

export async function deleteShow(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>("delete from shows where id = $1 returning id", [id]);
  return rows.length > 0;
}
