import type { Metadata } from "next";
import { FollowLinks } from "@/components/site/FollowLinks";

export const metadata: Metadata = {
  title: "Green Lung Records",
};

export default function GreenLungPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Label</p>
        <h1>Green Lung Records</h1>
        <p>More coming soon.</p>
      </header>
      <section className="section tight">
        <FollowLinks />
      </section>
    </main>
  );
}
