import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type { CampCategory, CampMeta, CampPage } from "./types";

type Sortable = { sort_order: number };
const bySort = (a: Sortable, b: Sortable) => a.sort_order - b.sort_order;

/** Kategórie táborov aj s lokalitami. */
export async function getCampCategories(): Promise<CampCategory[]> {
  "use cache";
  cacheTag(TAGS.camps);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("camp_categories")
    .select(
      `key, label, emoji, summary, price_from, age_range, sort_order,
       camp_locations ( location, description, registration_url, slug, sort_order )`,
    )
    .order("sort_order");

  if (error) throw new Error(`getCampCategories: ${error.message}`);

  const rows = (data ?? []) as unknown as {
    key: string;
    label: string;
    emoji: string | null;
    summary: string;
    price_from: string | null;
    age_range: string | null;
    sort_order: number;
    camp_locations: {
      location: string;
      description: string | null;
      registration_url: string | null;
      slug: string | null;
      sort_order: number;
    }[];
  }[];

  return rows.sort(bySort).map((c) => ({
    key: c.key,
    label: c.label,
    emoji: c.emoji ?? "",
    summary: c.summary,
    priceFrom: c.price_from ?? "",
    ageRange: c.age_range ?? "",
    locations: [...(c.camp_locations ?? [])].sort(bySort).map((l) => ({
      location: l.location,
      description: l.description ?? undefined,
      registrationLink: l.registration_url ?? "",
      slug: l.slug ?? undefined,
    })),
  }));
}

/** Spoločné informácie k táborom — program, cena, prečo, referencie. */
export async function getCampMeta(): Promise<CampMeta> {
  "use cache";
  cacheTag(TAGS.camps);
  cacheLife("max");

  const db = createPublicClient();

  const [schedule, prices, why, testimonials] = await Promise.all([
    db
      .from("camp_schedule_items")
      .select("time_label, activity, sort_order")
      .order("sort_order"),
    db
      .from("camp_price_items")
      .select("kind, text, sort_order")
      .order("sort_order"),
    db
      .from("camp_why_cards")
      .select("emoji, title, text, sort_order")
      .order("sort_order"),
    db
      .from("testimonials")
      .select("quote, author, sort_order")
      .order("sort_order"),
  ]);

  for (const r of [schedule, prices, why, testimonials]) {
    if (r.error) throw new Error(`getCampMeta: ${r.error.message}`);
  }

  const priceRows = (prices.data ?? []) as { kind: string; text: string }[];
  const pick = (kind: string) =>
    priceRows.filter((p) => p.kind === kind).map((p) => p.text);

  return {
    dailySchedule: (schedule.data ?? []).map((s) => ({
      time: s.time_label as string,
      activity: s.activity as string,
    })),
    priceIncludes: pick("include"),
    priceExcludes: pick("exclude"),
    priceNotes: pick("note"),
    whyCards: (why.data ?? []).map((w) => ({
      emoji: (w.emoji as string) ?? "",
      title: w.title as string,
      text: w.text as string,
    })),
    testimonials: (testimonials.data ?? []).map((t) => ({
      quote: t.quote as string,
      author: t.author as string,
    })),
  };
}

/*
  Jedna stránka tábora.

  Adresy jsou převzaté ze starého webu (např. /inline-primestsky-tabor-cerny-most),
  aby odkazy z Googlu, letáků a e-mailů dál fungovaly. Proto se neskládají
  z názvu, ale čtou z databáze.
*/
export async function getCampPage(slug: string): Promise<CampPage | undefined> {
  "use cache";
  cacheTag(TAGS.camps);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("camp_locations")
    .select(
      `location, description, registration_url, slug,
       intro, activities, venue_short, venue_description, day_program,
       schedule, price_note, reasons, support_note,
       camp_categories ( key, label, emoji, summary, price_from, age_range )`,
    )
    .eq("slug", slug)
    .is("deleted_at", null)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw new Error(`getCampPage(${slug}): ${error.message}`);
  if (!data) return undefined;

  const r = data as unknown as {
    location: string;
    description: string | null;
    registration_url: string | null;
    slug: string;
    intro: string;
    activities: string;
    venue_short: string;
    venue_description: string;
    day_program: string;
    schedule: string;
    price_note: string;
    reasons: string;
    support_note: string;
    camp_categories: {
      key: string;
      label: string;
      emoji: string | null;
      summary: string | null;
      price_from: string | null;
      age_range: string | null;
    } | null;
  };

  return {
    slug: r.slug,
    location: r.location,
    categoryKey: r.camp_categories?.key ?? "",
    categoryLabel: r.camp_categories?.label ?? "",
    categoryEmoji: r.camp_categories?.emoji ?? "",
    categorySummary: r.camp_categories?.summary ?? "",
    priceFrom: r.camp_categories?.price_from ?? "",
    ageRange: r.camp_categories?.age_range ?? "",
    registrationLink: r.registration_url ?? "",
    description: r.description ?? "",
    intro: r.intro ?? "",
    activities: naRiadky(r.activities),
    venueShort: r.venue_short ?? "",
    venueDescription: r.venue_description ?? "",
    dayProgram: naRiadky(r.day_program),
    schedule: r.schedule ?? "",
    priceNote: r.price_note ?? "",
    reasons: naRiadky(r.reasons),
    supportNote: r.support_note ?? "",
  };
}

/** Adresy všech táborů, které mají vlastní stránku. */
export async function getCampPageSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(TAGS.camps);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("camp_locations")
    .select("slug")
    .not("slug", "is", null)
    .is("deleted_at", null)
    .eq("is_published", true);

  if (error) throw new Error(`getCampPageSlugs: ${error.message}`);
  return ((data ?? []) as { slug: string }[]).map((r) => r.slug);
}

/** Jeden řádek = jedna odrážka. Prázdné řádky se zahodí. */
function naRiadky(hodnota: string | null): string[] {
  return (hodnota ?? "")
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean);
}
