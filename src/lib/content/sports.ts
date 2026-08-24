import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type { SportDetail, SportNavRow, TopicTone } from "./types";

type Sortable = { sort_order: number };
const bySort = (a: Sortable, b: Sortable) => a.sort_order - b.sort_order;

/** Športy do navigácie, dlaždíc na homepage a footera. */
export async function getSportNavRows(): Promise<SportNavRow[]> {
  "use cache";
  cacheTag(TAGS.sports);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("sports")
    .select("slug, label, strip_label, icon_path, sort_order")
    .eq("is_active", true)
    .order("sort_order");

  if (error) throw new Error(`getSportNavRows: ${error.message}`);

  return (data ?? []).map((r) => ({
    slug: r.slug,
    label: r.label,
    stripLabel: r.strip_label ?? undefined,
    icon: r.icon_path,
  }));
}

/** Kompletný detail športu vrátane typov kurzov a lokalít. */
export async function getSportDetail(
  slug: string,
): Promise<SportDetail | undefined> {
  "use cache";
  cacheTag(TAGS.sports, TAGS.sport(slug));
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("sports")
    .select(
      `slug, label,
       sport_details ( pill_label, title, description, video_youtube_id, media ( public_url ) ),
       sport_topics ( label, tone, sort_order ),
       sport_services ( label, description, sort_order,
         service_entries ( location, schedule, description, registration_url,
                           more_info_url, more_info_label, sort_order )
       )`,
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw new Error(`getSportDetail(${slug}): ${error.message}`);
  if (!data) return undefined;

  const row = data as unknown as {
    slug: string;
    sport_details: {
      pill_label: string;
      title: string;
      description: string;
      video_youtube_id: string | null;
      media: { public_url: string } | null;
    } | null;
    sport_topics: { label: string; tone: TopicTone; sort_order: number }[];
    sport_services: {
      label: string;
      description: string;
      sort_order: number;
      service_entries: {
        location: string;
        schedule: string;
        description: string;
        registration_url: string | null;
        more_info_url: string | null;
        more_info_label: string | null;
        sort_order: number;
      }[];
    }[];
  };

  const detail = row.sport_details;
  if (!detail) return undefined;

  return {
    slug: row.slug,
    pillLabel: detail.pill_label,
    title: detail.title,
    description: detail.description,
    poster: detail.media?.public_url ?? "",
    videoYoutubeId: detail.video_youtube_id ?? undefined,
    topics: [...(row.sport_topics ?? [])]
      .sort(bySort)
      .map((t) => ({ label: t.label, tone: t.tone })),
    services: [...(row.sport_services ?? [])].sort(bySort).map((s) => ({
      label: s.label,
      description: s.description ?? "",
      entries: [...(s.service_entries ?? [])].sort(bySort).map((e) => ({
        location: e.location,
        schedule: e.schedule,
        description: e.description,
        registrationLink: e.registration_url ?? "",
        moreInfoLink: e.more_info_url ?? undefined,
        moreInfoLabel: e.more_info_label ?? undefined,
      })),
    })),
  };
}
