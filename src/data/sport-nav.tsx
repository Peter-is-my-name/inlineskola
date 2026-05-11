/*
  Single source for the homepage sport strip, mobile sport menu, footer
  links and /sporty/[slug] landing stubs — matches Figma frame 1:8093.

  Each row points to a hand-drawn SVG in /public/illustrations/<slug>.svg
  exported directly from the Figma design file.
*/
export const SPORT_NAV_ROWS = [
  {
    slug: "brusleni",
    label: "Bruslení",
    icon: "/illustrations/brusleni.svg",
  },
  {
    slug: "freestyle-kolobezky",
    label: "Freestyle koloběžky",
    stripLabel: "Koloběžky",
    icon: "/illustrations/kolobezky.svg",
  },
  {
    slug: "ledni-brusleni",
    label: "Lední bruslení",
    icon: "/illustrations/ledni-brusleni.svg",
  },
  {
    slug: "paddleboardy",
    label: "Paddleboardy",
    icon: "/illustrations/paddleboardy.svg",
  },
  {
    slug: "kanoistika",
    label: "Kanoistika",
    icon: "/illustrations/kanoistika.svg",
  },
  {
    slug: "lyzovani",
    label: "Lyžování",
    icon: "/illustrations/lyzovani.svg",
  },
  {
    slug: "cyklistika",
    label: "Cyklistika",
    icon: "/illustrations/cyklistika.svg",
  },
] as const satisfies ReadonlyArray<{
  slug: string;
  label: string;
  /** Shorter label on the homepage sport strip (Figma “Koloběžky”). */
  stripLabel?: string;
  icon: string;
}>;

export type SportNavSlug = (typeof SPORT_NAV_ROWS)[number]["slug"];
export type SportNavRow = (typeof SPORT_NAV_ROWS)[number];

/** Label for homepage strip + mobile sport sheet (optional shorter `stripLabel`). */
export function sportStripLabel(row: SportNavRow): string {
  return "stripLabel" in row && row.stripLabel ? row.stripLabel : row.label;
}
