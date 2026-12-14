"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TABS = [
  { href: "/", label: "Home" },
  { href: "/shows", label: "Shows" },
  { href: "/releases", label: "Releases" },
  { href: "/love-bucket", label: "Love Bucket" },
  { href: "/purple-moon", label: "Purple Moon" },
  { href: "/green-lung-records", label: "Green Lung Records" },
  { href: "/epk", label: "Press Kit" },
] as const;

export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <div className="nav-slot">
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" className={open ? "nav nav-tabs is-open" : "nav nav-tabs"} aria-label="Site">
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
    </div>
  );
}
