import Link from "next/link";
import { FollowLinks } from "@/components/site/FollowLinks";
import { Photo } from "@/components/site/Photo";
import { GREEN_LUNG, LINKS } from "@/lib/copy";
import { WEEKLY_RESIDENCY } from "@/lib/residency";

export default function HomePage() {
  return (
    <main>
      <section className="split-hero">
        <div className="hero-copy">
          <p className="kicker">Nashville, Tennessee</p>
          <h1>Pierce</h1>
          <p className="trail">
            <span>Northeast Indiana</span>
            <span aria-hidden="true">→</span>
            <span>Houston</span>
            <span aria-hidden="true">→</span>
            <span>Nashville</span>
          </p>
          <p className="genres">Blues, folk, soul, and roots-rock. He leads Love Bucket. This is the place for his music.</p>
          <div className="cta-row">
            <Link className="cta cta-solid" href="/releases">Listen</Link>
            <Link className="cta cta-line" href="/epk">Press Kit / Booking</Link>
          </div>
          <div className="jump-row">
            <Link href="/releases">Releases</Link>
            <Link href="/love-bucket">Love Bucket</Link>
            <Link href="/about">About</Link>
            <Link href="/epk">Press Kit</Link>
            <a href={LINKS.instagram}>Instagram</a>
          </div>
        </div>
        <Photo
          frame="hero"
          priority
          position="center 24%"
          sizes="(max-width: 800px) 100vw, 50vw"
          src="/images/pierce/01-aviators-talkbox-hero.jpg"
          alt="Pierce in aviators, curly hair lit warm, singing into a talkbox microphone with a hollowbody guitar"
        />
      </section>

      <section className="paper section tight">
        <div className="hub-grid">
          <Link className="hub-tile" href="/shows">
            <Photo frame="fill" position="center 8%" src="/images/pierce/06-red-stage-hat-portrait.jpg" alt="" sizes="(max-width: 800px) 100vw, 30vw" />
            <span>
              Upcoming Shows
              <small>{WEEKLY_RESIDENCY.line}</small>
            </span>
          </Link>
          <Link className="hub-tile" href="/releases">
            <Photo frame="fill" position="center 18%" src="/images/pierce/02-aviators-hollowbody-wide.jpg" alt="" sizes="(max-width: 800px) 100vw, 30vw" />
            <span>New Releases</span>
          </Link>
          <Link className="hub-tile" href="/love-bucket">
            <Photo frame="fill" position="center 20%" src="/images/pierce/12-shark-mural-live.jpg" alt="" sizes="(max-width: 800px) 100vw, 30vw" />
            <span>
              Love Bucket
              <small>@lovebucketmusic</small>
            </span>
          </Link>
          <Link className="hub-tile" href="/purple-moon">
            <Photo frame="fill" position="66% 46%" src="/images/pierce/08-red-curtain-hat-mic.jpg" alt="" sizes="(max-width: 800px) 100vw, 40vw" />
            <span>
              Pierce and the Purple Moon
              <small>Apple Music</small>
            </span>
          </Link>
          <Link className="hub-tile" href="/green-lung-records">
            <Photo frame="fill" position="58% 42%" src="/images/pierce/10-sunflower-slide-guitar.jpg" alt="" sizes="(max-width: 800px) 100vw, 40vw" />
            <span>
              Green Lung Records
              <small>{GREEN_LUNG}</small>
            </span>
          </Link>
        </div>
        <div className="follow-block">
          <h2>Find and follow</h2>
          <FollowLinks />
        </div>
      </section>
    </main>
  );
}
