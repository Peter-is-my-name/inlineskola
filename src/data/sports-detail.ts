/*
  Per-sport detail page content (Figma node 104:56 — "Detail Kurzu").

  Each entry feeds the /sporty/[slug] template:
   • Sport hero (pill + title + description + sticker decorations)
   • Video / poster image
   • "Co se děti na kurzu naučí?" colored topic chips
   • "Najděte kurz ve své lokalitě" location grid + course details
*/

import type { SportNavSlug } from "./sport-nav";

export type TopicTone =
  | "yellow"
  | "green"
  | "blue"
  | "pink"
  | "lilac"
  | "orange"
  | "mint";

export interface SportCourse {
  /** "Braník" — name of the location/course. */
  location: string;
  /** Short subtitle, e.g. "út + čt 16:00–17:30". */
  schedule: string;
  /** Brief description shown when the course is selected. */
  description: string;
}

export interface SportDetail {
  slug: SportNavSlug;
  /** Pill above the hero title — e.g. "Kroužky", "Kurzy", "Tábory". */
  pillLabel: string;
  /** Big page title, e.g. "Kroužky inline bruslení". */
  title: string;
  /** Lead paragraph below the title. */
  description: string;
  /** Hero photo / video poster path under /public. */
  poster: string;
  /** Topic chips ("Co se děti na kurzu naučí?"). */
  topics: { label: string; tone: TopicTone }[];
  /** Course / location options ("Najděte kurz ve své lokalitě"). */
  courses: SportCourse[];
}

const COMMON_DESC =
  "Pro děti i dospělé pořádáme pravidelné kurzy a kroužky. Učíme zábavnou a hravou formou — různá cvičení prokládáme zajímavými hrami. Naše lekce vedou zkušení trenéři, kteří se vám budou věnovat individuálně a pomohou vám zlepšit techniku.";

const COMMON_COURSES: SportCourse[] = [
  {
    location: "Braník",
    schedule: "po + st · 16:00 – 17:30",
    description:
      "Začátečnický i pokročilý kurz pro děti od 6 let. Lekce probíhají pod dohledem zkušených trenérů a navazují na sebe v přehledné sezónní struktuře.",
  },
  {
    location: "Letná",
    schedule: "út + čt · 16:30 – 18:00",
    description:
      "Otevřený kurz pro všechny věkové kategorie. Pracujeme s technikou, rovnováhou a hrami — vhodné pro mírně pokročilé i pokročilé bruslaře.",
  },
  {
    location: "Stromovka",
    schedule: "so · 9:00 – 10:30",
    description:
      "Víkendové lekce v parku. Ideální pro celé rodiny — nabízíme paralelní skupiny pro děti a dospělé.",
  },
  {
    location: "Hostivař",
    schedule: "ne · 10:00 – 11:30",
    description:
      "Nedělní lekce u přehrady — krásné prostředí, klidná dráha a přátelská atmosféra.",
  },
];

const COMMON_TOPICS_KIDS: { label: string; tone: TopicTone }[] = [
  { label: "Správný postoj", tone: "yellow" },
  { label: "Brždění a zatáčení", tone: "green" },
  { label: "Rovnováha", tone: "lilac" },
  { label: "Hravou formou", tone: "pink" },
  { label: "Týmová spolupráce", tone: "blue" },
  { label: "Pohybové dovednosti", tone: "orange" },
  { label: "Bezpečnost", tone: "mint" },
];

export const SPORTS_DETAIL: Record<SportNavSlug, SportDetail> = {
  brusleni: {
    slug: "brusleni",
    pillLabel: "Kroužky",
    title: "Kroužky inline bruslení",
    description:
      "Pro děti i dospělé pořádáme pravidelné kurzy inline bruslení. Naučíte se správný postoj, brždění, jízdu v zatáčkách i pokročilé techniky — vše hravou a zábavnou formou pod dohledem zkušených instruktorů.",
    poster: "/photos/hero-skatepark.jpg",
    topics: COMMON_TOPICS_KIDS,
    courses: COMMON_COURSES,
  },
  "freestyle-kolobezky": {
    slug: "freestyle-kolobezky",
    pillLabel: "Kurzy",
    title: "Kurzy freestyle koloběžek",
    description:
      "Freestyle koloběžky jsou jeden z nejrychleji rostoucích sportů. Naučíme vás základní techniku jízdy, skoky a triky, které zvládnete bezpečně a s radostí. Lekce probíhají v moderních skateparcích.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Skoky a triky", tone: "yellow" },
      { label: "Rovnováha", tone: "green" },
      { label: "Bezpečné dopady", tone: "lilac" },
      { label: "Trikové základy", tone: "pink" },
      { label: "Skateparkové prvky", tone: "blue" },
      { label: "Sebejistota", tone: "orange" },
    ],
    courses: COMMON_COURSES,
  },
  "ledni-brusleni": {
    slug: "ledni-brusleni",
    pillLabel: "Kroužky",
    title: "Kroužky ledního bruslení",
    description:
      "Lední bruslení rozvíjí rovnováhu, koordinaci a kondici jako málokterý sport. Pro děti i dospělé vedeme začátečnické i pokročilé skupiny na pražských zimních stadionech.",
    poster: "/photos/kid-D190.jpg",
    topics: [
      { label: "Správný postoj", tone: "yellow" },
      { label: "Skluz a rovnováha", tone: "green" },
      { label: "Brždění", tone: "lilac" },
      { label: "Jízda vzad", tone: "pink" },
      { label: "Hravá forma", tone: "blue" },
      { label: "Bezpečnost", tone: "mint" },
    ],
    courses: COMMON_COURSES,
  },
  paddleboardy: {
    slug: "paddleboardy",
    pillLabel: "Výlety",
    title: "Výlety na paddleboardech",
    description:
      "Paddleboarding je krásný letní sport, který zvládne každý. Pořádáme jednodenní výlety i víkendové akce — užijete si pohyb na vodě, krásnou přírodu a skvělou partu.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Bezpečnost na vodě", tone: "yellow" },
      { label: "Pádlování", tone: "green" },
      { label: "Rovnováha", tone: "lilac" },
      { label: "Otáčení a brždění", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Příroda", tone: "mint" },
    ],
    courses: COMMON_COURSES,
  },
  kanoistika: {
    slug: "kanoistika",
    pillLabel: "Kurzy",
    title: "Kurzy kanoistiky",
    description:
      "Vodácké kurzy pro děti i dospělé. Naučíme vás techniku pádlování, manévrování s lodí a bezpečné chování na vodě — pod dohledem zkušených instruktorů a v krásném prostředí.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Technika pádlování", tone: "yellow" },
      { label: "Bezpečnost", tone: "green" },
      { label: "Manévrování", tone: "lilac" },
      { label: "Týmová práce", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Vodácká etika", tone: "orange" },
    ],
    courses: COMMON_COURSES,
  },
  lyzovani: {
    slug: "lyzovani",
    pillLabel: "Kurzy",
    title: "Kurzy lyžování",
    description:
      "Zimní lyžařské kurzy pro děti i dospělé. Pořádáme víkendové i týdenní pobyty na nejlepších českých i rakouských sjezdovkách. Pro začátečníky i pokročilé.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Pluh a oblouky", tone: "yellow" },
      { label: "Carving", tone: "green" },
      { label: "Bezpečnost", tone: "lilac" },
      { label: "Volný terén", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Hravá forma", tone: "mint" },
    ],
    courses: COMMON_COURSES,
  },
  cyklistika: {
    slug: "cyklistika",
    pillLabel: "Kurzy",
    title: "Kurzy cyklistiky",
    description:
      "Naučíme vaše děti bezpečnou jízdu na kole — od prvních metrů bez koleček po jízdu v městském provozu. Pořádáme i sportovní kurzy pro pokročilé.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Rovnováha", tone: "yellow" },
      { label: "Brždění", tone: "green" },
      { label: "Pravidla provozu", tone: "lilac" },
      { label: "Technika jízdy", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Bezpečnost", tone: "mint" },
    ],
    courses: COMMON_COURSES,
  },
};

export function getSportDetail(slug: string): SportDetail | undefined {
  return (SPORTS_DETAIL as Record<string, SportDetail>)[slug];
}
