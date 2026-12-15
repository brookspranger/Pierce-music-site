import { LINKS } from "./copy";

export const FOLLOW = [
  {
    label: "Pierce",
    links: [
      { label: "YouTube", href: LINKS.youtubeChannel },
      { label: "Instagram", href: LINKS.instagram },
    ],
  },
  {
    label: "Love Bucket",
    links: [{ label: "Instagram", href: LINKS.loveBucketInstagram }],
  },
  {
    label: "Pierce and the Purple Moon",
    links: [{ label: "Apple Music", href: LINKS.purpleMoonApple }],
  },
] as const;
