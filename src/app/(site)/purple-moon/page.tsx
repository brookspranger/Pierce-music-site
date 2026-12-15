import type { Metadata } from "next";
import { Photo } from "@/components/site/Photo";
import { LINKS } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Pierce and the Purple Moon",
};

export default function PurpleMoonPage() {
  return (
    <main className="paper">
      <header className="page-intro">
        <p className="kicker">Earlier band · archive</p>
        <h1>Pierce and the Purple Moon</h1>
        <p>Pierce formerly fronted this Houston roots-rock band. The band has disbanded.</p>
      </header>
      <section className="section tight">
        <Photo
          frame="stage"
          priority
          position="center 24%"
          sizes="(max-width: 800px) 100vw, 900px"
          src="/images/pierce/03-bw-gibson-hollowbody.jpg"
          alt="Black-and-white portrait of Pierce with a Gibson hollowbody guitar"
        />
        <div className="prose section-narrow">
          <p>
            In Texas he sang and played guitar and keys. The band blended roots-rock with soulful, cosmic Americana. Its live sets leaned into Howlin&apos; Wolf — &quot;Smokestack Lightnin&apos;&quot; and &quot;Spoonful.&quot;
          </p>
          <p>He now leads Love Bucket from Nashville.</p>
        </div>
        <div className="actions">
          <a className="button" href={LINKS.purpleMoonApple}>Listen on Apple Music</a>
          <a className="button ghost" href={LINKS.bandSite}>Band site (archive)</a>
          <a className="button ghost" href={LINKS.facebook}>Facebook (archive)</a>
        </div>
      </section>
    </main>
  );
}
