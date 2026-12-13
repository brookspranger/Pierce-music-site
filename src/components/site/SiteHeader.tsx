import Link from "next/link";
import { LINKS } from "@/lib/copy";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="brand-wrap">
        <Link className="brand" href="/">
          <span className="brand-mark">Pierce</span>
          <span className="brand-sub">Official Music Site</span>
        </Link>
        <a className="header-social" href={LINKS.instagram}>Instagram @alrightpierce</a>
      </div>
      <SiteNav />
    </header>
  );
}
