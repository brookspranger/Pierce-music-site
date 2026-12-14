import Link from "next/link";
import { LogoutButton } from "./LogoutButton";
import type { ManagerUser } from "@/lib/types";

export function Shell({ user, children }: { user: ManagerUser; children: React.ReactNode }) {
  return (
    <>
      <header className="desk-header">
        <Link className="brand" href="/">
          Pierce
        </Link>
        <nav className="nav" aria-label="Manager">
          <Link href="/manager">Submissions</Link>
          <Link href="/manager/shows">Shows</Link>
          <Link href="/manager/pitches">Pitches & press</Link>
          <Link href="/manager/account">Account</Link>
          <Link href="/">View site</Link>
        </nav>
        <div className="who">
          {user.displayName} · <LogoutButton />
        </div>
      </header>
      {user.mustChangePassword ? (
        <p className="banner">
          Choose a new password on Account before the desk will save anything.
        </p>
      ) : null}
      <div className="desk">{children}</div>
    </>
  );
}
