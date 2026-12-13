"use client";

import { useState } from "react";

export function SetupForm() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/auth/setup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error || "Could not set the desk password.");
      return;
    }
    window.location.href = "/manager";
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <p>Username <strong>brooks</strong> has no password yet. Enter the setup token from the host settings, then choose the desk password.</p>
      <label className="stack">
        <span>Setup token</span>
        <input className="field" type="password" autoComplete="off" value={token} onChange={(event) => setToken(event.target.value)} required />
      </label>
      <label className="stack">
        <span>New desk password</span>
        <input className="field" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={10} />
      </label>
      {error ? <p className="error">{error}</p> : null}
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Set desk password"}
      </button>
    </form>
  );
}
