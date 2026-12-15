import type { Metadata } from "next";
import { FollowLinks } from "@/components/site/FollowLinks";
import { GREEN_LUNG, PRESS_CONTACT } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Green Lung Records",
};

export default function GreenLungPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Recording studio</p>
        <h1>Green Lung Records</h1>
        <p>{GREEN_LUNG}</p>
      </header>
      <section className="section tight">
        <p>
          <a href={PRESS_CONTACT.phoneTel}>{PRESS_CONTACT.name}</a>
          {" · "}
          <a href={PRESS_CONTACT.phoneTel}>{PRESS_CONTACT.phoneDisplay}</a>
        </p>
        <FollowLinks />
      </section>
    </main>
  );
}
