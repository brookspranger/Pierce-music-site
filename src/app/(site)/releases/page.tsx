import type { Metadata } from "next";
import Image from "next/image";
import { Photo } from "@/components/site/Photo";
import { RELEASES } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Releases — Pierce",
};

export default function ReleasesPage() {
  const [latest, ...earlier] = RELEASES;

  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">New releases</p>
        <h1>On record</h1>
      </header>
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
            <h2>{latest.title}</h2>
            <p>{latest.detail}</p>
            <div className="listen-row">
              {latest.links.map((link) => (
                <a key={link.href} className="text-link" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            {latest.youtubeId ? (
              <div className="player">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${latest.youtubeId}`}
                  title="Pierce — Boil My Blood official video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : null}
          </div>
        </div>
        {earlier.length ? (
          <div className="catalog" style={{ marginTop: "1.4rem" }}>
            {earlier.map((release) => (
              <article className="release" key={release.title}>
                <strong>{release.title}</strong>
                <span>{release.detail}</span>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
