import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type { GalleryCategory } from "./types";

type Sortable = { sort_order: number };
const bySort = (a: Sortable, b: Sortable) => a.sort_order - b.sort_order;

/** Kategórie galérie aj s albumami a náhľadmi. */
export async function getGalleryCategories(): Promise<GalleryCategory[]> {
  "use cache";
  cacheTag(TAGS.gallery);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("gallery_categories")
    .select(
      `key, label, icon_path, sort_order,
       gallery_albums ( title, date_range, photo_count, url, sort_order,
                        media ( public_url ) )`,
    )
    .order("sort_order");

  if (error) throw new Error(`getGalleryCategories: ${error.message}`);

  const rows = (data ?? []) as unknown as {
    key: string;
    label: string;
    icon_path: string | null;
    sort_order: number;
    gallery_albums: {
      title: string;
      date_range: string | null;
      photo_count: number | null;
      url: string;
      sort_order: number;
      media: { public_url: string } | null;
    }[];
  }[];

  return rows.sort(bySort).map((c) => ({
    key: c.key,
    label: c.label,
    icon: c.icon_path ?? "",
    albums: [...(c.gallery_albums ?? [])].sort(bySort).map((a) => ({
      title: a.title,
      dateRange: a.date_range ?? "",
      photoCount: a.photo_count ?? 0,
      url: a.url,
      thumbnail: a.media?.public_url ?? "",
    })),
  }));
}
