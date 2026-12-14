"use client";

import { useState } from "react";
import type { Show, ShowAct } from "@/lib/types";

const ACTS: { value: ShowAct; label: string }[] = [
  { value: "pierce", label: "Pierce" },
  { value: "love_bucket", label: "Love Bucket" },
];

export function ShowsDesk({ initialShows }: { initialShows: Show[] }) {
  const [shows, setShows] = useState(initialShows);
  const [showDate, setShowDate] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("");
  const [ticketUrl, setTicketUrl] = useState("");
  const [act, setAct] = useState<ShowAct>("pierce");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function addShow(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/shows", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ showDate, venue, city, ticketUrl, act }),
    });
    const data = (await response.json()) as { show?: Show; error?: string };
    setPending(false);
    if (!response.ok || !data.show) {
      setError(data.error || "Could not save that show.");
      return;
    }
    setShows((rows) => [...rows, data.show!].sort((a, b) => a.showDate.localeCompare(b.showDate) || a.venue.localeCompare(b.venue)));
    setShowDate("");
    setVenue("");
    setCity("");
    setTicketUrl("");
  }

  async function removeShow(id: string) {
    setError("");
    const response = await fetch(`/api/shows/${id}`, { method: "DELETE" });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(data.error || "Could not remove that show.");
      return;
    }
    setShows((rows) => rows.filter((show) => show.id !== id));
  }

  return (
    <div className="desk-main">
      <p className="kicker">Shows</p>
      <h1>Upcoming dates</h1>
      <p className="note">Only today and later appear on the public Shows page. Nothing is listed until you add it here.</p>
      {shows.length === 0 ? <p>No shows on the desk yet.</p> : null}
      <ul className="show-admin">
        {shows.map((show) => (
          <li key={show.id}>
            <span>
              {show.showDate} · {show.act === "love_bucket" ? "Love Bucket" : "Pierce"} · {show.venue}
              {show.city ? ` · ${show.city}` : ""}
            </span>
            <button className="button ghost" type="button" onClick={() => void removeShow(show.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <form className="form-grid" onSubmit={addShow} style={{ maxWidth: 560, marginTop: "1.4rem" }}>
        <h2>Add a show</h2>
        <label className="stack">
          <span>Date</span>
          <input className="field" type="date" value={showDate} onChange={(event) => setShowDate(event.target.value)} required />
        </label>
        <label className="stack">
          <span>Act</span>
          <select className="field" value={act} onChange={(event) => setAct(event.target.value as ShowAct)}>
            {ACTS.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </label>
        <label className="stack">
          <span>Venue</span>
          <input className="field" value={venue} onChange={(event) => setVenue(event.target.value)} required />
        </label>
        <label className="stack">
          <span>City</span>
          <input className="field" value={city} onChange={(event) => setCity(event.target.value)} />
        </label>
        <label className="stack">
          <span>Ticket link</span>
          <input className="field" value={ticketUrl} onChange={(event) => setTicketUrl(event.target.value)} placeholder="https://" />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <button className="button" type="submit" disabled={pending}>{pending ? "Saving…" : "Add show"}</button>
      </form>
    </div>
  );
}
