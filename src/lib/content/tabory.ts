import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type { CampCategory, CampMeta } from "./types";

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
       camp_locations ( location, description, registration_url, sort_order )`,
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
