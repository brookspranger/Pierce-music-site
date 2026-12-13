import type { Metadata } from "next";
import Image from "next/image";
import { Photo } from "@/components/site/Photo";
import { LINKS } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Music — Pierce",
};

export default function MusicPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Music</p>
        <h1>On record</h1>
        <p>Four verified releases. No extra dates or links beyond what is on file.</p>
      </header>

      <section className="section tight">
        <div className="catalog">
          <article className="release current">
            <strong>Boil My Blood</strong>
            <span>November 13, 2026 · Folk-blues solo single · 3:50 · Self-produced</span>
          </article>
          <article className="release">
            <strong>The Rain</strong>
            <span>February 2026 · Soul single · Happy Frown Records</span>
          </article>
          <article className="release">
            <strong>On Tape</strong>
            <span>Recorded at Green Lung Studios in Nashville</span>
          </article>
          <article className="release">
            <strong>The Slide Session</strong>
            <span>2022 · Blues EP</span>
          </article>
        </div>
      </section>

      <section className="section tight">
        <div className="photo-row">
          <Photo frame="stage" position="40% 18%" src="/images/pierce/04-bw-slide-guitar.jpg" alt="Black-and-white photo of Pierce playing slide guitar" />
          <Photo frame="stage" position="center 24%" src="/images/pierce/07-live-closeup-mic.jpg" alt="Close live photo of Pierce at a microphone" />
          <Photo frame="stage" position="58% 42%" src="/images/pierce/10-sunflower-slide-guitar.jpg" alt="Pierce playing slide guitar beside sunflowers" />
        </div>
      </section>

      <section className="section tight" id="watch">
        <div className="latest">
          <div className="sleeve">
            <Image
              src="/press/boil-my-blood-cover.jpg"
              alt="Cover art for Boil My Blood, with mirrored red and white lettering around an illustrated hand holding a heart"
              width={1400}
              height={1400}
            />
          </div>
          <div>
            <p className="kicker">Latest single</p>
            <h2>Boil My Blood</h2>
            <p>November 13, 2026 · Folk-blues · 3:50 · Self-produced</p>
            <div className="listen-row">
              <a className="text-link" href={LINKS.appleTrack}>Apple Music</a>
              <a className="text-link" href={LINKS.youtubeVideo}>YouTube</a>
              <a className="text-link" href={LINKS.youtubeChannel}>@alrightpierce</a>
              <a className="text-link" href={LINKS.appleArtist}>Artist page</a>
            </div>
            <p>
              <a className="button prominent" href={LINKS.wavMaster} target="_blank" rel="noopener noreferrer">
                Hi-Res Audio (WAV) Download
              </a>
            </p>
            <div className="player">
              <iframe
                src="https://www.youtube-nocookie.com/embed/xKGzWkyG3wg"
                title="Pierce — Boil My Blood official video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <aside className="archive-note">
          <p className="kicker">Archive</p>
          <p>
            Pierce formerly fronted the Houston roots-rock band Pierce and the Purple Moon. The band has disbanded. Its live sets leaned into Howlin&apos; Wolf — &quot;Smokestack Lightnin&apos;&quot; and &quot;Spoonful.&quot;
          </p>
          <div className="actions">
            <a className="button ghost" href={LINKS.bandSite}>Band site (archive)</a>
            <a className="button ghost" href={LINKS.facebook}>Facebook (archive)</a>
          </div>
        </aside>
      </section>
    </main>
  );
}
