import { LINKS } from "./copy";

export type Release = {
  title: string;
  detail: string;
  youtubeId?: string;
  links: { label: string; href: string }[];
};

export const RELEASES: Release[] = [
  {
    title: "Boil My Blood",
    detail: "November 13, 2026 · Folk-blues solo single · 3:50 · Self-produced",
    youtubeId: "xKGzWkyG3wg",
    links: [
      { label: "YouTube", href: LINKS.youtubeVideo },
      { label: "Apple Music", href: LINKS.appleTrack },
      { label: "Hi-res WAV", href: LINKS.wavMaster },
    ],
  },
  {
    title: "The Rain",
    detail: "February 2026 · Soul single · Happy Frown Records",
    links: [],
  },
  {
    title: "On Tape",
    detail: "Recorded at Green Lung Studios in Nashville",
    links: [],
  },
  {
    title: "The Slide Session",
    detail: "2022 · Blues EP",
    links: [],
  },
];
