"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ManagerUser } from "@/lib/types";

export function Account({ current, people }: { current: ManagerUser; people: ManagerUser[] }) {
  const router = useRouter();
  const [users, setUsers] = useState(people);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [userError, setUserError] = useState("");

  async function changePassword(event: React.FormEvent) {
    event.preventDefault();
    setPasswordError("");
    setPasswordMessage("");
    const response = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ currentPassword, nextPassword }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setPasswordError(data.error || "Could not change the password.");
      return;
    }
    setCurrentPassword("");
    setNextPassword("");
    setPasswordMessage("Password updated.");
    router.refresh();
  }

  async function addPerson(event: React.FormEvent) {
    event.preventDefault();
    setUserError("");
    setUserMessage("");
    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ displayName, username, email, password }),
    });
    const data = (await response.json()) as { user?: ManagerUser; error?: string };
    if (!response.ok || !data.user) {
      setUserError(data.error || "Could not add that person.");
      return;
    }
    setUsers((list) => [...list, data.user!]);
    setDisplayName("");
    setUsername("");
    setEmail("");
    setPassword("");
    setUserMessage(`${data.user.displayName} can sign in with username ${data.user.username}. Share the password you just set, and ask them to change it.`);
  }

  return (
    <div className="desk-main">
      <p className="kicker">Account</p>
      <h1>Who has the desk</h1>
      <p>Signed in as {current.displayName} ({current.username}).</p>
      <ul>
        {users.map((person) => (
          <li key={person.id}>
            {person.displayName} · {person.username} · {person.email}
            {person.role === "admin" ? " · admin" : ""}
            {person.mustChangePassword ? " · password change required" : ""}
          </li>
        ))}
      </ul>

      <form className="form-grid" onSubmit={changePassword} style={{ maxWidth: 520 }}>
        <h2>Change password</h2>
        <label className="stack">
          <span>Current password</span>
          <input className="field" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
        </label>
        <label className="stack">
          <span>New password</span>
          <input className="field" type="password" autoComplete="new-password" value={nextPassword} onChange={(event) => setNextPassword(event.target.value)} required minLength={10} />
        </label>
        {passwordError ? <p className="error">{passwordError}</p> : null}
        {passwordMessage ? <p>{passwordMessage}</p> : null}
        <button className="button" type="submit">Update password</button>
      </form>

      {current.role === "admin" && !current.mustChangePassword ? (
      <form className="form-grid" onSubmit={addPerson} style={{ maxWidth: 520, marginTop: "2rem" }}>
        <h2>Add a sign-in</h2>
        <p className="note">Another person for the desk. They can work the outlets, and only an admin can add accounts.</p>
        <label className="stack">
          <span>Name</span>
          <input className="field" value={displayName} onChange={(event) => setDisplayName(event.target.value)} required />
        </label>
        <label className="stack">
          <span>Username</span>
          <input className="field" value={username} onChange={(event) => setUsername(event.target.value)} required autoComplete="off" />
        </label>
        <label className="stack">
          <span>Email</span>
          <input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="stack">
          <span>Password</span>
          <input className="field" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={10} autoComplete="new-password" />
        </label>
        {userError ? <p className="error">{userError}</p> : null}
        {userMessage ? <p>{userMessage}</p> : null}
        <button className="button" type="submit">Add sign-in</button>
      </form>
      ) : null}
    </div>
  );
}
