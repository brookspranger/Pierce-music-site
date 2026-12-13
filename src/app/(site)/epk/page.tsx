import type { Metadata } from "next";
import { CopyButton } from "@/components/site/CopyButton";
import { Photo } from "@/components/site/Photo";
import { BIO_30, BIO_FULL, BIO_SHORT, LINKS, PRESS_CONTACT, SITE_DOMAIN, wordCount } from "@/lib/copy";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

const PRESS_PHOTOS = [
  { file: "01-aviators-talkbox-hero.jpg", position: "center 18%", label: "Aviators and talkbox", alt: "Pierce in aviators singing into a talkbox microphone" },
  { file: "03-bw-gibson-hollowbody.jpg", position: "center 24%", label: "Gibson hollowbody", alt: "Black-and-white portrait of Pierce with a Gibson hollowbody guitar" },
  { file: "04-bw-slide-guitar.jpg", position: "40% 18%", label: "Slide guitar", alt: "Black-and-white photo of Pierce playing slide guitar" },
  { file: "05-barefoot-brickhouse.jpg", position: "center 12%", label: "Brick house", alt: "Pierce barefoot outside a brick house" },
  { file: "06-red-stage-hat-portrait.jpg", position: "center 6%", label: "Red stage", alt: "Portrait of Pierce in a hat on a red-lit stage" },
  { file: "08-red-curtain-hat-mic.jpg", position: "66% 46%", label: "Red curtain", alt: "Pierce in a hat singing into a microphone against a red curtain, a bandmate beside him" },
  { file: "09-amber-seated-cropped.jpg", position: "center 28%", label: "Amber light", alt: "Pierce seated in amber light with a guitar" },
  { file: "11-sunflower-aviators-mic.jpg", position: "center 42%", label: "Sunflowers", alt: "Pierce in aviators at a microphone with sunflowers" },
] as const;

export const metadata: Metadata = {
  title: "Press Kit — Pierce",
};

export default async function EpkPage() {
  const settings = await getSettings();
  const full = BIO_FULL.join("\n\n");

  return (
    <main className="paper">
      <header className="epk-hero">
        <p className="kicker">Electronic press kit</p>
        <h1>Boil My Blood</h1>
        <p>
          Pierce · Nashville, Tennessee · November 13, 2026 · 3:50 · self-produced folk-blues single.
          He leads Love Bucket. He formerly fronted the Houston band Pierce and the Purple Moon, which has disbanded. Originally from northeast Indiana.
        </p>
      </header>

      <section className="section" style={{ paddingTop: "1.5rem" }}>
        <h2>Downloads</h2>
        <div className="downloads">
          <article className="card wav-card">
            <h3>Hi-res audio</h3>
            <p>WAV master of Boil My Blood for radio and press.</p>
            <div className="actions">
              <a className="button prominent" href={LINKS.wavMaster} target="_blank" rel="noopener noreferrer">
                Hi-Res Audio (WAV) Download
              </a>
            </div>
          </article>
          <article className="card">
            <h3>One-sheet</h3>
            <p>The single one-sheet for radio, blogs, and press.</p>
            <div className="actions">
              <a className="button" href="/press/Pierce-Boil-My-Blood-One-Sheet.pdf" download>
                Download PDF
              </a>
            </div>
          </article>
          <article className="card">
            <h3>Cover art</h3>
            <p>Public cover, 1400×1400. The press folder checklist still calls for a higher-resolution master when the artist supplies it.</p>
            <div className="actions">
              <a className="button" href="/press/boil-my-blood-cover.jpg" download>
                Download JPG
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section tight">
        <h2>High-res press photos</h2>
        <p>Full-resolution files for press and radio. Download the original JPG.</p>
        <div className="press-grid">
          {PRESS_PHOTOS.map((photo) => (
            <article key={photo.file}>
              <Photo frame="stage" position={photo.position} src={`/images/pierce/${photo.file}`} alt={photo.alt} sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 25vw" />
              <h3>{photo.label}</h3>
              <a className="button ghost" href={`/images/pierce/${photo.file}`} download>
                Download
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <h2>Bios</h2>
        <div className="bio-grid">
          <article className="card">
            <h3>30-word bio</h3>
            <p className="note">{wordCount(BIO_30)} words. Fits Bluesbunny&apos;s 30-word limit.</p>
            <p>{BIO_30}</p>
            <CopyButton text={BIO_30} label="Copy 30-word bio" />
          </article>
          <article className="card">
            <h3>Short bio</h3>
            <p className="note">Radio and blog intros.</p>
            <p>{BIO_SHORT}</p>
            <CopyButton text={BIO_SHORT} label="Copy short bio" />
          </article>
        </div>
        <article className="card" style={{ marginTop: "1rem" }}>
          <h3>Full bio</h3>
          <p className="note">EPK and press pages.</p>
          {BIO_FULL.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
          <CopyButton text={full} label="Copy full bio" />
        </article>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <h2>Contact</h2>
        <article className="card">
          <p>{PRESS_CONTACT.name}</p>
          <p><a href={PRESS_CONTACT.phoneTel}>{PRESS_CONTACT.phoneDisplay}</a></p>
          <p>{SITE_DOMAIN}</p>
          <p><a href={LINKS.instagram}>Instagram @alrightpierce</a></p>
          <p className="note">For airplay, reviews, interviews, and booking.</p>
          {settings.cleanExplicit !== "unconfirmed" ? (
            <p>Clean / explicit: {settings.cleanExplicit === "clean" ? "Clean" : "Explicit"}.</p>
          ) : null}
          <div className="actions">
            <a className="button ghost" href={LINKS.youtubeVideo}>Official video</a>
            <a className="button ghost" href={LINKS.appleTrack}>Apple Music</a>
            <a className="button ghost" href={LINKS.appleArtist}>Artist page</a>
            <a className="button ghost" href={LINKS.instagram}>Instagram</a>
            <a className="button ghost" href={LINKS.bandSite}>Purple Moon site (archive)</a>
            <a className="button ghost" href={LINKS.facebook}>Purple Moon Facebook (archive)</a>
          </div>
        </article>
      </section>
    </main>
  );
}
