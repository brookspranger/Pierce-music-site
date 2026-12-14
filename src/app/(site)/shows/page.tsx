import type { Metadata } from "next";
import { FollowLinks } from "@/components/site/FollowLinks";
import { listUpcomingShows } from "@/lib/data";
import type { Show } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shows — Pierce",
};

function formatShowDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function actLabel(show: Show): string {
  return show.act === "love_bucket" ? "Love Bucket" : "Pierce";
}

export default async function ShowsPage() {
  const shows = await listUpcomingShows();

  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Live</p>
        <h1>Upcoming Shows</h1>
      </header>
      <section className="section tight">
        {shows.length === 0 ? (
          <div className="empty-shows">
            <p>No shows announced yet, follow on Instagram for dates.</p>
            <FollowLinks />
          </div>
        ) : (
          <ul className="show-list">
            {shows.map((show) => (
              <li key={show.id}>
                <strong>{formatShowDate(show.showDate)}</strong>
                <span>
                  {actLabel(show)} · {show.venue}
                  {show.city ? ` · ${show.city}` : ""}
                </span>
                {show.ticketUrl ? <a href={show.ticketUrl}>Tickets</a> : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
