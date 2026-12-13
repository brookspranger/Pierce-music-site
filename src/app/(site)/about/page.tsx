import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/site/Photo";
import { BIO_FULL, LINKS, PRESS_CONTACT } from "@/lib/copy";

export const metadata: Metadata = {
  title: "About — Pierce",
};

export default function AboutPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">About</p>
        <h1>The story</h1>
        <p className="trail" style={{ color: "#8a5a22" }}>
          <span>Northeast Indiana</span>
          <span aria-hidden="true">→</span>
          <span>Houston, Texas</span>
          <span aria-hidden="true">→</span>
          <span>Nashville, Tennessee</span>
        </p>
      </header>
      <section className="section tight">
        <div className="latest">
          <Photo
            priority
            width={1255}
            height={1056}
            sizes="(max-width: 800px) 100vw, 560px"
            src="/images/pierce/03-bw-gibson-hollowbody.jpg"
            alt="Black-and-white portrait of Pierce with a Gibson hollowbody guitar"
          />
          <div className="photo-row pair">
            <Photo width={1175} height={1152} src="/images/pierce/08-red-curtain-hat-mic-cropped.jpg" alt="Cropped portrait of Pierce in a hat at a microphone against a red curtain" />
            <Photo width={1100} height={833} src="/images/pierce/09-amber-seated-cropped.jpg" alt="Cropped portrait of Pierce seated in amber light" />
          </div>
        </div>
        <div className="prose section-narrow">
          {BIO_FULL.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        <article className="card" style={{ marginTop: "1.2rem" }}>
          <h2>Influences</h2>
          <p>
            With Pierce and the Purple Moon, the live sets leaned into Howlin&apos; Wolf — &quot;Smokestack Lightnin&apos;&quot; and &quot;Spoonful.&quot; That blues grounding is in The Slide Session and in the solo single.
          </p>
        </article>
        <article className="card" style={{ marginTop: "1rem" }}>
          <h2>Booking and contact</h2>
          <p>{PRESS_CONTACT.name}</p>
          <p><a href={PRESS_CONTACT.phoneTel}>{PRESS_CONTACT.phoneDisplay}</a></p>
          <p><a href={LINKS.instagram}>Instagram @alrightpierce</a></p>
          <div className="actions">
            <Link className="button" href="/epk">Press Kit / Booking</Link>
          </div>
        </article>
      </section>
    </main>
  );
}
