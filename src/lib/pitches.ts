import { BIO_30, LINKS, PRESS_CONTACT, SITE_DOMAIN } from "./copy";
import type { Settings } from "./types";

export type PitchDraft = {
  djName: string;
  showName: string;
  stationName: string;
  editorName: string;
  publicationName: string;
};

export const EMPTY_DRAFT: PitchDraft = {
  djName: "",
  showName: "",
  stationName: "",
  editorName: "",
  publicationName: "",
};

function orBracket(value: string, bracket: string): string {
  const text = value.trim();
  return text || bracket;
}

function signature(settings: Settings): string {
  const name = settings.senderName.trim() || PRESS_CONTACT.name;
  const phone = settings.contactPhone.trim() || PRESS_CONTACT.phoneDisplay;
  const role = settings.senderRole.trim();
  return [name, role, phone].filter(Boolean).join("\n");
}

function cleanLine(value: Settings["cleanExplicit"]): string {
  if (value === "clean") return "Clean";
  if (value === "explicit") return "Explicit";
  return "[Clean / Explicit – confirm]";
}

export function buildRadioPitch(settings: Settings, draft: PitchDraft): { subject: string; body: string; audience: string } {
  const show = orBracket(draft.showName, "[Show Name]");
  const stationId =
    settings.stationId === "unavailable"
      ? ""
      : `Pierce would be happy to record a quick personalised station ID or show shout-out for ${show}. Just reply and let me know the wording you'd like.\n\n`;
  const body = `Hi ${orBracket(draft.djName, "[DJ First Name]")},

I'm a long-time listener of ${show} on ${orBracket(draft.stationName, "[Station Name]")}, and I'd like to put a new single on your radar for a future blues/roots show.

Pierce – "Boil My Blood" (3:50, released 13 Nov 2026)
Pierce is a Nashville, Tennessee-based singer-songwriter, originally from northeast Indiana and previously based in the Houston, Texas area. He leads Love Bucket, a Nashville band playing original blues, soul, and rock 'n' roll. Love Bucket toured Texas in April and November 2026, playing Dan Electro's in Houston and The Alley at ShyKatZ in Galveston, then headed back to Nashville to record. He formerly fronted the Houston roots-rock band Pierce and the Purple Moon, which has disbanded. That band covered Howlin' Wolf live, and that blues grounding runs through this solo track.

- Hi-res audio (WAV): ${LINKS.wavMaster}
  WAV master, plus cover art and a one-sheet on the press kit
- Listen first: ${LINKS.youtubeVideo}
- Apple Music: ${LINKS.appleTrack}
- Press kit: ${SITE_DOMAIN}
- Clean/explicit status: ${cleanLine(settings.cleanExplicit)}

${stationId}If it gets a spin, I'd love to share the playlist with Pierce. Thanks for all you do for independent blues.

Best regards,
${signature(settings)}
${LINKS.wavMaster}`;

  return {
    subject: 'New Texas folk-blues single for your show: Pierce, "Boil My Blood" (3:50)',
    audience:
      "For: IBBA (Independent Blues Broadcasters Association) members, BluesMoose Radio, Collectif des Radios Blues francophones (CRB), Phoenix Blues and similar shows",
    body,
  };
}

export function buildBlogPitch(settings: Settings, draft: PitchDraft): { subject: string; body: string; audience: string } {
  const body = `Hi ${orBracket(draft.editorName, "[Editor/Writer Name]")},

I'm writing to submit "Boil My Blood" by Pierce for review consideration at ${orBracket(draft.publicationName, "[Publication Name]")}.

- What: Self-produced folk-blues solo single, 3:50
- Released: 13 November 2026
- Who: Nashville, Tennessee-based singer-songwriter (originally from northeast Indiana, previously in the Houston, Texas area). He leads Love Bucket and formerly fronted the Houston roots-rock band Pierce and the Purple Moon, which has disbanded.
- Listen: ${LINKS.youtubeVideo}
- Apple Music: ${LINKS.appleTrack}
- Hi-res audio (WAV): ${LINKS.wavMaster}
- Press kit (cover art, one-sheet, bios, photos): ${SITE_DOMAIN}

Bio (30 words): ${BIO_30}

I'm happy to send anything else you need, such as more photos or an interview with Pierce. Thank you for your time and for supporting independent blues.

Kind regards,
${signature(settings)}`;

  return {
    subject: 'Review submission: Pierce, "Boil My Blood" (Texas folk-blues single)',
    audience:
      "For: Bluesbunny, Bluestown Music, BluesMagazine.nl and similar outlets. Check each outlet's submission rules first. Bluesbunny asks for a bio of 30 words or fewer, so paste the 30-word bio.",
    body,
  };
}

export function openPlaceholders(settings: Settings): string[] {
  const missing: string[] = [];
  if (settings.stationId === "unconfirmed") missing.push("Station ID availability");
  if (settings.cleanExplicit === "unconfirmed") missing.push("Clean / explicit");
  return missing;
}
