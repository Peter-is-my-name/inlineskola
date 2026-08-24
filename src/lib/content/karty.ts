import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";

/*
  Karty na podstránkách.

  Jedna tabulka pro všechny stránky — liší se jen `page_slug` a `kind`.
  Díky tomu má administrace pro každou stránku stejné ovládání a přidání
  další stránky neznamená psát nový editor.
*/
export type KartaStranky = {
  id: string;
  badge: string;
  title: string;
  text: string;
  detail: string;
};

export async function getKartyStranky(
  slug: string,
): Promise<{ karty: KartaStranky[]; kroky: KartaStranky[] }> {
  "use cache";
  cacheTag(TAGS.pages, TAGS.page(slug));
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("page_cards")
    .select("id, kind, badge, title, text, detail, sort_order")
    .eq("page_slug", slug)
    .is("deleted_at", null)
    .eq("is_published", true)
    .order("sort_order");

  if (error) throw new Error(`getKartyStranky(${slug}): ${error.message}`);

  const riadky = (data ?? []) as unknown as {
    id: string;
    kind: string;
    badge: string | null;
    title: string;
    text: string | null;
    detail: string | null;
  }[];

  const prevod = (r: (typeof riadky)[number]): KartaStranky => ({
    id: r.id,
    badge: r.badge ?? "",
    title: r.title,
    text: r.text ?? "",
    detail: r.detail ?? "",
  });

  return {
    karty: riadky.filter((r) => r.kind === "karta").map(prevod),
    kroky: riadky.filter((r) => r.kind === "krok").map(prevod),
  };
}
