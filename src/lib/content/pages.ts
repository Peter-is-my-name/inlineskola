import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";

/*
  Texty podstránok.

  Vracia sa mapa pomenovaných miest — rozloženie stránky zostáva v kóde,
  z databázy prichádzajú len texty. Ak text v databáze nie je, komponent
  použije svoju zálohu, takže stránka nikdy nezostane prázdna.
*/
export type TextyStranky = {
  text: (slot: string, zaloha: string) => string;
  zoznam: (slot: string, zaloha: string[]) => string[];
};

type SurovéTexty = Record<string, unknown>;

async function nacitaj(slug: string): Promise<SurovéTexty> {
  "use cache";
  cacheTag(TAGS.pages, TAGS.page(slug));
  cacheLife("max");

  const db = createPublicClient();
  const { data } = await db
    .from("pages")
    .select("blocks")
    .eq("slug", slug)
    .is("deleted_at", null)
    .eq("is_published", true)
    .maybeSingle();

  const blocks = (data as { blocks: unknown } | null)?.blocks;
  return blocks && typeof blocks === "object" && !Array.isArray(blocks)
    ? (blocks as SurovéTexty)
    : {};
}

export async function getTextyStranky(slug: string): Promise<TextyStranky> {
  const texty = await nacitaj(slug);

  return {
    text(slot, zaloha) {
      const v = texty[slot];
      return typeof v === "string" && v.trim() ? v : zaloha;
    },
    zoznam(slot, zaloha) {
      const v = texty[slot];
      if (!Array.isArray(v)) return zaloha;
      const polozky = v.filter(
        (x): x is string => typeof x === "string" && x.trim() !== "",
      );
      return polozky.length > 0 ? polozky : zaloha;
    },
  };
}
