import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/site/Photo";
import { LINKS } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Love Bucket — Pierce",
};

export default function LoveBucketPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Current band</p>
        <h1>Love Bucket</h1>
        <p>Pierce&apos;s Nashville ensemble. Original blues, soul, and rock &apos;n&apos; roll.</p>
      </header>
      <section className="section tight">
        <Photo
          frame="stage"
          priority
          position="center 36%"
          sizes="(max-width: 800px) 100vw, 1100px"
          src="/images/pierce/16-live-band-club-stage.jpg"
          alt="Love Bucket on a club stage, Pierce at center in a hat with a talkbox, bandmates on either side"
        />
        <div className="photo-row pair">
          <Photo position="center 20%" src="/images/pierce/12-shark-mural-live.jpg" alt="Pierce performing live in front of a shark mural" />
          <Photo position="center 4%" src="/images/pierce/13-dark-club-aviators-guitar.jpg" alt="Pierce in aviators playing guitar in a dark club" />
        </div>
        <div className="split" style={{ marginTop: "1rem" }}>
          <article className="card">
            <h2>The sound</h2>
            <p>
              Love Bucket plays original blues, soul, and rock &apos;n&apos; roll, led by Pierce from Nashville.
            </p>
          </article>
          <article className="card">
            <h2>2026</h2>
            <p>
              Texas runs in April and November 2026, including Dan Electro&apos;s in Houston and The Alley at ShyKatZ in Galveston. Then back to Nashville to record.
            </p>
          </article>
        </div>
        <div className="player" style={{ marginTop: "1.2rem" }}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/IqTDPGGfn_8"
            title="Love Bucket"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <div className="cta-row">
          <a className="button" href={LINKS.loveBucketInstagram}>Instagram @lovebucketmusic</a>
          <a className="button ghost" href={LINKS.loveBucketVideo}>YouTube</a>
          <Link className="button ghost" href="/releases">Hear the records</Link>
          <Link className="button ghost" href="/epk">Press Kit / Booking</Link>
        </div>
      </section>
    </main>
  );
}
