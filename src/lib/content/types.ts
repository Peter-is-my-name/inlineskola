/*
  Doménové typy obsahu.

  Zámerne totožné s tvarmi, ktoré doteraz žili v src/data/*.ts — vďaka tomu
  sa komponenty nemuseli pri prechode na databázu vôbec meniť. Po odstránení
  dátových súborov ostávajú tieto typy jediným zdrojom pravdy.
*/

export type TopicTone =
  | "yellow"
  | "green"
  | "blue"
  | "pink"
  | "lilac"
  | "orange"
  | "mint";

/* ---------- Športy ---------- */

export interface SportNavRow {
  slug: string;
  label: string;
  /** Kratší popis na dlaždici na homepage (napr. „Koloběžky"). */
  stripLabel?: string;
  icon: string;
}

export interface CourseEntry {
  location: string;
  schedule: string;
  description: string;
  registrationLink: string;
  moreInfoLink?: string;
  moreInfoLabel?: string;
}

export interface ServiceType {
  label: string;
  /** Pár vět o tom, co typ kurzu obnáší. Prázdné = nic se nezobrazí. */
  description: string;
  entries: CourseEntry[];
}

export interface SportDetail {
  slug: string;
  pillLabel: string;
  title: string;
  description: string;
  poster: string;
  videoYoutubeId?: string;
  topics: { label: string; tone: TopicTone }[];
  services: ServiceType[];
}

/* ---------- Tábory ---------- */

export interface CampLocation {
  location: string;
  description?: string;
  registrationLink: string;
  /** Adresa vlastní stránky tábora, bez lomítek. Prázdné = stránku nemá. */
  slug?: string;
}

/** Vlastní stránka jednoho tábora. */
export interface CampPage {
  slug: string;
  location: string;
  /** Zaměření, pod které tábor patří — pro drobečky a barvu stránky. */
  categoryKey: string;
  categoryLabel: string;
  categoryEmoji: string;
  /** Popis celého zaměření — použije se, když tábor nemá vlastní úvod. */
  categorySummary: string;
  priceFrom: string;
  ageRange: string;
  registrationLink: string;
  description: string;
  intro: string;
  activities: string[];
  venueShort: string;
  venueDescription: string;
  dayProgram: string[];
  schedule: string;
  priceNote: string;
  reasons: string[];
  supportNote: string;
}

export interface CampCategory {
  key: string;
  label: string;
  emoji: string;
  summary: string;
  priceFrom: string;
  ageRange: string;
  locations: CampLocation[];
}

export interface CampMeta {
  dailySchedule: { time: string; activity: string }[];
  priceIncludes: string[];
  priceExcludes: string[];
  priceNotes: string[];
  whyCards: { emoji: string; title: string; text: string }[];
  testimonials: { quote: string; author: string }[];
}

/* ---------- Galéria ---------- */

export interface GalleryAlbum {
  title: string;
  dateRange: string;
  photoCount: number;
  url: string;
  thumbnail: string;
}

export interface GalleryCategory {
  key: string;
  label: string;
  icon: string;
  albums: GalleryAlbum[];
}

/* ---------- Tím ---------- */

export interface TeamMember {
  name: string;
  photo: string;
  bio?: string;
}

/* ---------- Nastavenia ---------- */

export interface ContactSettings {
  email: string;
  phones: string[];
}

export interface SocialSettings {
  facebook?: string;
  instagram?: string;
  youtube?: string;
  rajce?: string;
}

export interface LegalEntity {
  name: string;
  ic: string;
  address: string;
  description: string;
}

export interface Supporter {
  name: string;
  description: string;
}
