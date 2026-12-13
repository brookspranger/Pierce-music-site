import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/site/Photo";
import { LINKS } from "@/lib/copy";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <main>
      <section className="artist-hero compact">
        <p className="kicker">Nashville, Tennessee</p>
        <h1>Pierce</h1>
        <div className="hero-split">
          <div>
            <p className="trail">
              <span>Northeast Indiana</span>
              <span aria-hidden="true">→</span>
              <span>Houston</span>
              <span aria-hidden="true">→</span>
              <span>Nashville</span>
            </p>
            <p className="genres">Blues, folk, soul, and roots-rock. He leads Love Bucket.</p>
            <div className="cta-row">
              <Link className="cta cta-solid" href="/music">Listen</Link>
              <Link className="cta cta-line" href="/epk">Press Kit / Booking</Link>
            </div>
            <div className="jump-row">
              <Link href="/music">Music</Link>
              <Link href="/love-bucket">Love Bucket</Link>
              <Link href="/about">About</Link>
              <Link href="/epk">Press Kit</Link>
              <a href={LINKS.instagram}>Instagram</a>
            </div>
          </div>
          <Photo
            priority
            width={1440}
            height={1920}
            sizes="(max-width: 800px) 100vw, 520px"
            src="/images/pierce/01-aviators-talkbox-hero.jpg"
            alt="Pierce in aviators, curly hair lit warm, singing into a talkbox microphone with a hollowbody guitar"
          />
        </div>
      </section>

      <section className="paper section tight">
        <article className="feature-card">
          <Image
            src="/press/boil-my-blood-cover.jpg"
            alt="Cover art for Boil My Blood, with mirrored red and white lettering around an illustrated hand holding a heart"
            width={280}
            height={280}
          />
          <div>
            <p className="kicker">Latest release</p>
            <h2>Boil My Blood</h2>
            <p>November 13, 2026 · Folk-blues solo single · 3:50 · Self-produced</p>
            <Link className="button" href="/music">Play and stream</Link>
          </div>
        </article>
        <div className="photo-row">
          <Photo width={1440} height={1910} src="/images/pierce/02-aviators-hollowbody-wide.jpg" alt="Portrait of Pierce in aviators with a hollowbody guitar" />
          <Photo width={1216} height={1520} src="/images/pierce/05-barefoot-brickhouse.jpg" alt="Pierce barefoot outside a brick house" />
          <Photo width={1152} height={2048} src="/images/pierce/06-red-stage-hat-portrait.jpg" alt="Portrait of Pierce in a hat on a red-lit stage" />
        </div>
      </section>
    </main>
  );
}
