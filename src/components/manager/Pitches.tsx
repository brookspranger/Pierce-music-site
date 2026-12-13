"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/site/CopyButton";
import { Highlighted } from "@/components/site/Highlighted";
import { BIO_30, BIO_FULL, BIO_SHORT, wordCount } from "@/lib/copy";
import { EMPTY_DRAFT, buildBlogPitch, buildRadioPitch, openPlaceholders, type PitchDraft } from "@/lib/pitches";
import type { Settings } from "@/lib/types";

export function Pitches({ initialSettings }: { initialSettings: Settings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [draft, setDraft] = useState<PitchDraft>(EMPTY_DRAFT);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const missing = useMemo(() => openPlaceholders(settings), [settings]);
  const radio = buildRadioPitch(settings, draft);
  const blog = buildBlogPitch(settings, draft);

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  async function onSave(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch("/api/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(settings),
    });
    const data = (await response.json()) as { settings?: Settings; error?: string };
    setPending(false);
    if (!response.ok || !data.settings) {
      setError(data.error || "Could not save settings.");
      return;
    }
    setSettings(data.settings);
    setMessage("Saved. The public press page and these pitches use these details.");
  }

  return (
    <div className="desk-main">
      <p className="kicker">Pitches & press kit</p>
      <h1>Fill the blanks, then copy.</h1>
      <p className="note">
        Bios place Pierce in Nashville, leading Love Bucket. Pierce and the Purple Moon is his former Houston band. Names for a specific send stay highlighted until you fill them.
      </p>
      {missing.length ? <p>Still open: {missing.join(" · ")}</p> : <p>Every press field is filled.</p>}

      <form className="form-grid" onSubmit={onSave} style={{ maxWidth: 720, marginBottom: "1.5rem" }}>
        <label className="stack">
          <span>Phone</span>
          <input className="field" value={settings.contactPhone} onChange={(event) => update("contactPhone", event.target.value)} />
        </label>
        <label className="stack">
          <span>Instagram handle</span>
          <input className="field" value={settings.instagramHandle} onChange={(event) => update("instagramHandle", event.target.value)} placeholder="@handle" />
        </label>
        <label className="stack">
          <span>Station ID</span>
          <select className="field" value={settings.stationId} onChange={(event) => update("stationId", event.target.value as Settings["stationId"])}>
            <option value="unconfirmed">Not confirmed</option>
            <option value="available">Available — offer a shout-out</option>
            <option value="unavailable">Not available — leave it out</option>
          </select>
        </label>
        <label className="stack">
          <span>Clean / explicit</span>
          <select className="field" value={settings.cleanExplicit} onChange={(event) => update("cleanExplicit", event.target.value as Settings["cleanExplicit"])}>
            <option value="unconfirmed">Not confirmed</option>
            <option value="clean">Clean</option>
            <option value="explicit">Explicit</option>
          </select>
        </label>
        <label className="stack">
          <span>Your name</span>
          <input className="field" value={settings.senderName} onChange={(event) => update("senderName", event.target.value)} />
        </label>
        <label className="stack">
          <span>Your role</span>
          <input className="field" value={settings.senderRole} onChange={(event) => update("senderRole", event.target.value)} />
        </label>
        {error ? <p className="error">{error}</p> : null}
        {message ? <p>{message}</p> : null}
        <button className="button" type="submit" disabled={pending}>{pending ? "Saving…" : "Save press details"}</button>
      </form>

      <section className="card" style={{ marginBottom: "1rem" }}>
        <h2>For this send</h2>
        <p className="note">These names stay in the draft until you copy. They are not saved on the outlet.</p>
        <div className="details-grid">
          <label className="stack"><span>DJ first name</span><input className="field" value={draft.djName} onChange={(event) => setDraft({ ...draft, djName: event.target.value })} /></label>
          <label className="stack"><span>Show name</span><input className="field" value={draft.showName} onChange={(event) => setDraft({ ...draft, showName: event.target.value })} /></label>
          <label className="stack"><span>Station name</span><input className="field" value={draft.stationName} onChange={(event) => setDraft({ ...draft, stationName: event.target.value })} /></label>
          <label className="stack"><span>Editor name</span><input className="field" value={draft.editorName} onChange={(event) => setDraft({ ...draft, editorName: event.target.value })} /></label>
          <label className="stack"><span>Publication</span><input className="field" value={draft.publicationName} onChange={(event) => setDraft({ ...draft, publicationName: event.target.value })} /></label>
        </div>
      </section>

      <PitchCard title="European radio DJ pitch" audience={radio.audience} subject={radio.subject} body={radio.body} />
      <PitchCard title="Blog pitch" audience={blog.audience} subject={blog.subject} body={blog.body} />

      <section className="bio-grid">
        <article className="card">
          <h3>30-word bio</h3>
          <p className="note">{wordCount(BIO_30)} words</p>
          <p>{BIO_30}</p>
          <CopyButton text={BIO_30} label="Copy 30-word bio" />
        </article>
        <article className="card">
          <h3>Short bio</h3>
          <p>{BIO_SHORT}</p>
          <CopyButton text={BIO_SHORT} label="Copy short bio" />
        </article>
      </section>
      <article className="card" style={{ marginTop: "1rem" }}>
        <h3>Full bio</h3>
        {BIO_FULL.map((paragraph) => (
          <p key={paragraph.slice(0, 18)}>{paragraph}</p>
        ))}
        <CopyButton text={BIO_FULL.join("\n\n")} label="Copy full bio" />
      </article>
    </div>
  );
}

function PitchCard({ title, audience, subject, body }: { title: string; audience: string; subject: string; body: string }) {
  const full = `Subject: ${subject}\n\n${body}`;
  return (
    <article className="card" style={{ marginBottom: "1rem" }}>
      <h2>{title}</h2>
      <p className="note">{audience}</p>
      <p><strong>Subject:</strong> {subject}</p>
      <Highlighted text={body} />
      <CopyButton text={full} label="Copy pitch" />
    </article>
  );
}
