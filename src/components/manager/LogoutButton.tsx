"use client";

export function LogoutButton() {
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/manager/login";
  }
  return (
    <button type="button" className="icon-button" onClick={logout} style={{ color: "var(--gold-soft)" }}>
      Log out
    </button>
  );
}
