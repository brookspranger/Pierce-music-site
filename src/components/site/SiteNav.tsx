"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home" },
  { href: "/music", label: "Music" },
  { href: "/love-bucket", label: "Love Bucket" },
  { href: "/about", label: "About" },
  { href: "/epk", label: "Press Kit" },
] as const;

export function SiteNav() {
  const path = usePathname();

  return (
    <nav className="nav nav-tabs" aria-label="Site">
      {TABS.map((tab) => {
        const active = tab.href === "/" ? path === "/" : path === tab.href;
        return (
          <Link key={tab.href} href={tab.href} aria-current={active ? "page" : undefined}>
            {tab.label}
          </Link>
        );
      })}
      <Link className="nav-quiet" href="/manager">
        Manager
      </Link>
    </nav>
  );
}
