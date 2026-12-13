"use client";

import { useMemo, useRef, useState } from "react";
import { OVERSEAS_COUNTRIES, STATUS_LABELS, STATUSES, US_CATEGORIES, groupLabel, safeHttpUrl, type Outlet, type Status, type Territory } from "@/lib/types";

function todayISO(): string {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function due(outlet: Outlet): boolean {
  if (!outlet.followUpDate) return false;
  if (outlet.status !== "sent" && outlet.status !== "follow_up") return false;
  return outlet.followUpDate <= todayISO();
}

function csvCell(value: string): string {
  let cell = value ?? "";
  if (/^[=+\-@]/.test(cell)) cell = `'${cell}`;
  if (/[",\n]/.test(cell)) return `"${cell.replace(/"/g, '""')}"`;
  return cell;
}

export function Dashboard({ initialOutlets }: { initialOutlets: Outlet[] }) {
  const [outlets, setOutlets] = useState(initialOutlets);
  const [territory, setTerritory] = useState<"all" | Territory>("all");
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [cost, setCost] = useState<"all" | "free" | "paid">("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const chains = useRef(new Map<string, Promise<void>>());

  const inRegion = useMemo(
    () => outlets.filter((outlet) => territory === "all" || outlet.territory === territory),
    [outlets, territory],
  );

  const groups = useMemo(() => {
    const order = new Map<string, number>();
    for (const outlet of inRegion) {
      const label = groupLabel(outlet);
      if (!order.has(label)) order.set(label, outlet.sortOrder);
    }
    return [...order.entries()].sort((a, b) => a[1] - b[1]).map(([label]) => label);
  }, [inRegion]);

  const types = useMemo(
    () => [...new Set(inRegion.map((outlet) => outlet.outletType).filter(Boolean))].sort(),
    [inRegion],
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return inRegion.filter((outlet) => {
      if (group !== "all" && groupLabel(outlet) !== group) return false;
      if (cost !== "all" && outlet.cost !== cost) return false;
      if (type !== "all" && outlet.outletType !== type) return false;
      if (status !== "all" && outlet.status !== status) return false;
      if (!needle) return true;
      const haystack = [outlet.name, outlet.contactEmail, outlet.templateNotes, outlet.country, outlet.category, outlet.stateRegion, outlet.outletType, outlet.response]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [inRegion, group, cost, type, status, query]);

  const counts = useMemo(() => {
    const tally = {
      total: inRegion.length,
      free: 0,
      paid: 0,
      not_started: 0,
      drafted: 0,
      sent: 0,
      follow_up: 0,
      replied: 0,
      added: 0,
      declined: 0,
    };
    for (const outlet of inRegion) {
      tally[outlet.cost] += 1;
      tally[outlet.status] += 1;
    }
    return tally;
  }, [inRegion]);

  async function reload() {
    const response = await fetch("/api/outlets", { cache: "no-store" });
    if (response.status === 401) {
      window.location.href = "/manager/login";
      return;
    }
    const data = (await response.json()) as { outlets: Outlet[] };
    setOutlets(data.outlets);
  }

  function save(id: string, patch: Partial<Outlet>) {
    setOutlets((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
    const previous = chains.current.get(id) ?? Promise.resolve();
    const next = previous
      .catch(() => undefined)
      .then(async () => {
        const response = await fetch(`/api/outlets/${id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(patch),
        });
        const data = (await response.json()) as { outlet?: Outlet; error?: string };
        if (!response.ok || !data.outlet) {
          setError(data.error || "Could not save that outlet.");
          await reload();
          return;
        }
        setError("");
        setOutlets((rows) => rows.map((row) => (row.id === id ? data.outlet! : row)));
      });
    chains.current.set(id, next);
  }

  function exportCsv() {
    const headers = ["Territory", "Country", "Category", "State / Region", "Outlet", "Type", "Cost", "Cost label", "Method", "Contact", "Submission URL", "Notes", "Status", "Date Sent", "Follow-Up Date", "Response / Outcome", "Feature Link", "Feature Notes"];
    const lines = visible.map((outlet) =>
      [
        outlet.territory,
        outlet.country,
        outlet.category,
        outlet.stateRegion,
        outlet.name,
        outlet.outletType,
        outlet.cost,
        outlet.costLabel,
        outlet.submissionMethod,
        outlet.contactEmail,
        outlet.submissionUrl,
        outlet.templateNotes,
        STATUS_LABELS[outlet.status],
        outlet.dateSent,
        outlet.followUpDate,
        outlet.response,
        outlet.featureLink,
        outlet.featureNotes,
      ]
        .map(csvCell)
        .join(","),
    );
    const blob = new Blob([["\uFEFF" + headers.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pierce-submission-tracker.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function setRegion(next: "all" | Territory) {
    setTerritory(next);
    setGroup("all");
  }

  return (
    <div className="desk-main">
      <p className="kicker">Submission desk</p>
      <h1>Boil My Blood</h1>
      <p className="note">
        {outlets.length} outlets on the desk · {outlets.filter((outlet) => outlet.territory === "overseas").length} overseas · {outlets.filter((outlet) => outlet.territory === "us").length} US.
        Counts below follow the region toggle.
      </p>
      {error ? <p className="error">{error}</p> : null}

      <div className="kpis">
        <Kpi label="Total outlets" value={counts.total} pressed={status === "all" && cost === "all"} onClick={() => { setStatus("all"); setCost("all"); }} />
        <Kpi label="Free" value={counts.free} pressed={cost === "free"} onClick={() => setCost(cost === "free" ? "all" : "free")} />
        <Kpi label="Paid" value={counts.paid} pressed={cost === "paid"} onClick={() => setCost(cost === "paid" ? "all" : "paid")} />
        {STATUSES.map((item) => (
          <Kpi key={item} label={STATUS_LABELS[item]} value={counts[item]} pressed={status === item} onClick={() => setStatus(status === item ? "all" : item)} />
        ))}
      </div>

      <div className="toolbar">
        <div className="seg" role="group" aria-label="Region">
          {(["all", "overseas", "us"] as const).map((item) => (
            <button key={item} type="button" aria-pressed={territory === item} onClick={() => setRegion(item)}>
              {item === "all" ? "All" : item === "us" ? "US" : "Overseas"}
            </button>
          ))}
        </div>
        <button className="button" type="button" onClick={() => setAdding(true)}>Add outlet</button>
        <button className="button ghost" type="button" onClick={exportCsv}>Export CSV</button>
        <button className="button ghost" type="button" onClick={() => void reload()}>Refresh</button>
      </div>

      <div className="filters">
        <button className="chip" type="button" aria-pressed={group === "all"} onClick={() => setGroup("all")}>
          {territory === "us" ? "All categories" : territory === "overseas" ? "All countries" : "All groups"}
        </button>
        {groups.map((item) => (
          <button key={item} className="chip" type="button" aria-pressed={group === item} onClick={() => setGroup(item)}>
            {item} · {inRegion.filter((outlet) => groupLabel(outlet) === item).length}
          </button>
        ))}
      </div>

      <div className="filters">
        <input className="search" placeholder="Search outlets, emails, notes" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search outlets" />
        <select className="field" aria-label="Cost" value={cost} onChange={(event) => setCost(event.target.value as "all" | "free" | "paid")}>
          <option value="all">Cost: all</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>
        <select className="field" aria-label="Type" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="all">Type: all</option>
          {types.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <select className="field" aria-label="Status" value={status} onChange={(event) => setStatus(event.target.value as "all" | Status)}>
          <option value="all">Status: all</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>{STATUS_LABELS[item]}</option>
          ))}
        </select>
        <span className="note">Showing {visible.length}</span>
      </div>

      <div className="table-wrap">
        <table className="tracker">
          <thead>
            <tr>
              <th>Outlet</th>
              <th>Group</th>
              <th>Type</th>
              <th>Cost</th>
              <th>Contact</th>
              <th>Link</th>
              <th>Status</th>
              <th>Date sent</th>
              <th>Follow-up</th>
              <th>Response</th>
              <th>Feature</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((outlet) => (
              <OutletRows key={outlet.id} outlet={outlet} onSave={save} onDelete={async (id) => {
                if (!window.confirm(`Remove ${outlet.name} from the tracker?`)) return;
                const response = await fetch(`/api/outlets/${id}`, { method: "DELETE" });
                if (!response.ok) {
                  setError("Could not remove that outlet.");
                  return;
                }
                setOutlets((rows) => rows.filter((row) => row.id !== id));
              }} />
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 ? <p>No outlets match these filters.</p> : null}
      {adding ? (
        <AddOutlet
          onClose={() => setAdding(false)}
          onCreated={(outlet) => {
            setOutlets((rows) => [...rows, outlet].sort((a, b) => a.sortOrder - b.sortOrder));
            setAdding(false);
          }}
        />
      ) : null}
    </div>
  );
}

function Kpi({ label, value, pressed, onClick }: { label: string; value: number; pressed: boolean; onClick: () => void }) {
  return (
    <button className="kpi" type="button" aria-pressed={pressed} onClick={onClick}>
      <b>{value}</b>
      <span>{label}</span>
    </button>
  );
}

function OutletRows({ outlet, onSave, onDelete }: { outlet: Outlet; onSave: (id: string, patch: Partial<Outlet>) => void; onDelete: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const url = safeHttpUrl(outlet.submissionUrl);
  const feature = safeHttpUrl(outlet.featureLink);
  return (
    <>
      <tr className={due(outlet) ? "row-due" : undefined}>
        <td data-label="Outlet">
          <div className="outlet-name">{outlet.name}</div>
          <button className="icon-button" type="button" onClick={() => setOpen((value) => !value)}>
            {open ? "Hide details" : "Details"}
          </button>
          {due(outlet) ? <div className="tiny">Follow-up due</div> : null}
        </td>
        <td data-label="Group">
          <div>{groupLabel(outlet)}</div>
          {outlet.stateRegion ? <div className="tiny muted">{outlet.stateRegion}</div> : null}
        </td>
        <td data-label="Type">{outlet.outletType}</td>
        <td data-label="Cost">{outlet.costLabel || outlet.cost}</td>
        <td data-label="Contact">
          <div>{outlet.contactEmail || "—"}</div>
          {outlet.contactEmail ? (
            <button className="icon-button" type="button" onClick={() => void navigator.clipboard.writeText(outlet.contactEmail)}>
              Copy
            </button>
          ) : null}
        </td>
        <td data-label="Link">
          {url ? <a href={url} target="_blank" rel="noreferrer">Open</a> : "—"}
        </td>
        <td data-label="Status">
          <select className="field status" data-status={outlet.status} aria-label={`Status for ${outlet.name}`} value={outlet.status} onChange={(event) => onSave(outlet.id, { status: event.target.value as Status })}>
            {STATUSES.map((item) => (
              <option key={item} value={item}>{STATUS_LABELS[item]}</option>
            ))}
          </select>
        </td>
        <td data-label="Date sent">
          <input className="field" type="date" aria-label={`Date sent for ${outlet.name}`} value={outlet.dateSent} onChange={(event) => onSave(outlet.id, { dateSent: event.target.value })} />
        </td>
        <td data-label="Follow-up">
          <input className="field" type="date" aria-label={`Follow-up date for ${outlet.name}`} value={outlet.followUpDate} onChange={(event) => onSave(outlet.id, { followUpDate: event.target.value })} />
        </td>
        <td data-label="Response">
          <BlurText value={outlet.response} aria-label={`Response for ${outlet.name}`} onSave={(response) => onSave(outlet.id, { response })} />
        </td>
        <td data-label="Feature">
          <BlurText value={outlet.featureLink} aria-label={`Feature link for ${outlet.name}`} placeholder="https://" onSave={(featureLink) => onSave(outlet.id, { featureLink })} />
          {feature ? <a className="tiny" href={feature} target="_blank" rel="noreferrer">Open feature</a> : null}
        </td>
      </tr>
      {open ? (
        <tr className="details">
          <td colSpan={11}>
            <div className="details-grid">
              <label className="stack">
                <span>Submission method</span>
                <BlurText value={outlet.submissionMethod} onSave={(submissionMethod) => onSave(outlet.id, { submissionMethod })} />
              </label>
              <label className="stack">
                <span>Contact</span>
                <BlurText value={outlet.contactEmail} onSave={(contactEmail) => onSave(outlet.id, { contactEmail })} />
              </label>
              <label className="stack">
                <span>Submission URL</span>
                <BlurText value={outlet.submissionUrl} onSave={(submissionUrl) => onSave(outlet.id, { submissionUrl })} />
              </label>
              <label className="stack">
                <span>Type</span>
                <BlurText value={outlet.outletType} onSave={(outletType) => onSave(outlet.id, { outletType })} />
              </label>
              <label className="stack" style={{ gridColumn: "1 / -1" }}>
                <span>Template notes</span>
                <BlurArea value={outlet.templateNotes} onSave={(templateNotes) => onSave(outlet.id, { templateNotes })} />
              </label>
              <label className="stack" style={{ gridColumn: "1 / -1" }}>
                <span>Feature notes</span>
                <BlurArea value={outlet.featureNotes} onSave={(featureNotes) => onSave(outlet.id, { featureNotes })} />
              </label>
            </div>
            <button className="button ghost" type="button" onClick={() => onDelete(outlet.id)}>Remove outlet</button>
          </td>
        </tr>
      ) : null}
    </>
  );
}

function BlurText({ value, onSave, ...props }: { value: string; onSave: (value: string) => void } & React.InputHTMLAttributes<HTMLInputElement>) {
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setDraft(value);
  }
  return (
    <input
      className="field"
      {...props}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => {
        if (draft !== value) onSave(draft);
      }}
    />
  );
}

function BlurArea({ value, onSave }: { value: string; onSave: (value: string) => void }) {
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setDraft(value);
  }
  return (
    <textarea
      className="field"
      rows={3}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => {
        if (draft !== value) onSave(draft);
      }}
    />
  );
}

function AddOutlet({ onClose, onCreated }: { onClose: () => void; onCreated: (outlet: Outlet) => void }) {
  const [territory, setTerritory] = useState<Territory>("us");
  const [group, setGroup] = useState("US Radio & Charts");
  const [customGroup, setCustomGroup] = useState("");
  const [stateRegion, setStateRegion] = useState("");
  const [name, setName] = useState("");
  const [outletType, setOutletType] = useState("");
  const [cost, setCost] = useState<"free" | "paid">("free");
  const [submissionMethod, setSubmissionMethod] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [templateNotes, setTemplateNotes] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const options = territory === "us" ? US_CATEGORIES : OVERSEAS_COUNTRIES;
  const chosen = group === "other" ? customGroup.trim() : group;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/outlets", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        territory,
        country: territory === "overseas" ? chosen : "",
        category: territory === "us" ? chosen : "",
        stateRegion,
        name,
        outletType,
        cost,
        costLabel: cost === "paid" ? "Paid" : "Free",
        submissionMethod,
        contactEmail,
        submissionUrl,
        templateNotes,
      }),
    });
    const data = (await response.json()) as { outlet?: Outlet; error?: string };
    setPending(false);
    if (!response.ok || !data.outlet) {
      setError(data.error || "Could not add that outlet.");
      return;
    }
    onCreated(data.outlet);
  }

  return (
    <div className="modal-back" role="presentation" onMouseDown={onClose}>
      <form className="modal form-grid" role="dialog" aria-modal="true" aria-labelledby="add-outlet-title" onMouseDown={(event) => event.stopPropagation()} onSubmit={onSubmit}>
        <h2 id="add-outlet-title">Add outlet</h2>
        <label className="stack">
          <span>Region</span>
          <select className="field" value={territory} onChange={(event) => {
            const next = event.target.value as Territory;
            setTerritory(next);
            setGroup(next === "us" ? "US Radio & Charts" : "UK");
          }}>
            <option value="us">US</option>
            <option value="overseas">Overseas</option>
          </select>
        </label>
        <label className="stack">
          <span>{territory === "us" ? "Category" : "Country"}</span>
          <select className="field" value={group} onChange={(event) => setGroup(event.target.value)}>
            {options.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
            <option value="other">Other</option>
          </select>
        </label>
        {group === "other" ? (
          <label className="stack">
            <span>{territory === "us" ? "New category" : "New country"}</span>
            <input className="field" value={customGroup} onChange={(event) => setCustomGroup(event.target.value)} required />
          </label>
        ) : null}
        <label className="stack">
          <span>State / region</span>
          <input className="field" value={stateRegion} onChange={(event) => setStateRegion(event.target.value)} />
        </label>
        <label className="stack">
          <span>Outlet name</span>
          <input className="field" value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="stack">
          <span>Type</span>
          <input className="field" value={outletType} onChange={(event) => setOutletType(event.target.value)} placeholder="Radio Station, Blog, Chart…" />
        </label>
        <label className="stack">
          <span>Cost</span>
          <select className="field" value={cost} onChange={(event) => setCost(event.target.value as "free" | "paid")}>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </label>
        <label className="stack">
          <span>Submission method</span>
          <input className="field" value={submissionMethod} onChange={(event) => setSubmissionMethod(event.target.value)} />
        </label>
        <label className="stack">
          <span>Contact / email</span>
          <input className="field" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} />
        </label>
        <label className="stack">
          <span>Submission URL</span>
          <input className="field" value={submissionUrl} onChange={(event) => setSubmissionUrl(event.target.value)} placeholder="https://" />
        </label>
        <label className="stack">
          <span>Notes</span>
          <textarea className="field" rows={3} value={templateNotes} onChange={(event) => setTemplateNotes(event.target.value)} />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <div className="actions">
          <button className="button" type="submit" disabled={pending}>{pending ? "Saving…" : "Save outlet"}</button>
          <button className="button ghost" type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
