import Link from "next/link";
import { LINKS, SITE_DOMAIN } from "@/lib/copy";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>Pierce · Nashville, Tennessee · {SITE_DOMAIN}</div>
      <div>
        <Link href="/about">About</Link>
        {" · "}
        <Link href="/shows">Shows</Link>
        {" · "}
        <Link href="/releases">Releases</Link>
        {" · "}
        <a href={LINKS.instagram}>Instagram</a>
        {" · "}
        <a href={LINKS.youtubeChannel}>YouTube</a>
        {" · "}
        <a href={LINKS.facebook}>Purple Moon Facebook (archive)</a>
        {" · "}
        <a href={LINKS.bandSite}>Purple Moon site (archive)</a>
        {" · "}
        <Link href="/manager">Manager login</Link>
      </div>
    </footer>
  );
}
