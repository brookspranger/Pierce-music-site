export const STATUSES = [
  "not_started",
  "drafted",
  "sent",
  "follow_up",
  "replied",
  "added",
  "declined",
] as const;

export type Status = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<Status, string> = {
  not_started: "Not Started",
  drafted: "Drafted",
  sent: "Sent",
  follow_up: "Follow-Up Needed",
  replied: "Replied",
  added: "Added / Featured",
  declined: "Declined",
};

export type Territory = "overseas" | "us";

export type Outlet = {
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
  dateSent: string;
  followUpDate: string;
  response: string;
  featureLink: string;
  featureNotes: string;
  sortOrder: number;
};

export type Settings = {
  contactEmail: string;
  contactPhone: string;
  instagramHandle: string;
  stationId: "unconfirmed" | "available" | "unavailable";
  cleanExplicit: "unconfirmed" | "clean" | "explicit";
  senderName: string;
  senderRole: string;
};

export type ShowAct = "pierce" | "love_bucket";

export type Show = {
  id: string;
  showDate: string;
  venue: string;
  city: string;
  ticketUrl: string;
  act: ShowAct;
};

export type DeskRole = "admin" | "member";

export type ManagerUser = {
  id: string;
  username: string;
  email: string;
  displayName: string;
  mustChangePassword: boolean;
  role: DeskRole;
};

export const OVERSEAS_COUNTRIES = [
  "UK",
  "Ireland",
  "Netherlands",
  "France",
  "Germany & Austria",
  "EU-Wide & Platforms",
] as const;

export const US_CATEGORIES = [
  "US Radio & Charts",
  "Texas & Regional",
  "US Blogs & Webzines",
  "Pitch Platforms",
] as const;

export function groupLabel(outlet: Pick<Outlet, "territory" | "country" | "category">): string {
  return outlet.territory === "us" ? outlet.category : outlet.country;
}

export function safeHttpUrl(value: string): string | null {
  const text = value.trim();
  if (!text) return null;
  try {
    const url = new URL(text);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function instagramUrl(handle: string): string | null {
  const raw = handle.trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return safeHttpUrl(raw);
  const name = raw.replace(/^@/, "");
  if (!/^[A-Za-z0-9._]{1,30}$/.test(name)) return null;
  return `https://instagram.com/${name}`;
}
