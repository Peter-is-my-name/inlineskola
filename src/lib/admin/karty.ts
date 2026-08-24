import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { PolozkaZoznamu } from "@/components/admin/ui/ZoznamPoloziek";

/*
  Karty podstránek pro administraci.

  Vrací hodnoty už i s rozpracovanými změnami, aby klient v editoru viděl
  to, co bude po publikování na webu — ne to, co tam je teď.
*/
const STLPCE = ["badge", "title", "text", "detail"] as const;

export async function getKartyStranky(slug: string): Promise<{
  karty: PolozkaZoznamu[];
  kroky: PolozkaZoznamu[];
}> {
  const db = await createClient();
  const { data, error } = await db
    .from("page_cards")
    .select("id, kind, is_published, draft, badge, title, text, detail")
    .eq("page_slug", slug)
    .is("deleted_at", null)
    .order("sort_order");

  if (error) throw new Error(`getKartyStranky(${slug}): ${error.message}`);

  const polozky = (data as unknown as Record<string, unknown>[]).map((r) => {
    const draft = (r.draft ?? {}) as Record<string, unknown>;
    const hodnoty: Record<string, string | null> = {};
    for (const stlpec of STLPCE) {
      const surova = stlpec in draft ? draft[stlpec] : r[stlpec];
      hodnoty[stlpec] = surova == null ? null : String(surova);
    }
    return {
      polozka: {
        id: String(r.id),
        hodnoty,
        maKoncept: Object.keys(draft).length > 0,
        isPublished: r.is_published === true,
      },
      druh: String(r.kind),
    };
  });

  return {
    karty: polozky.filter((p) => p.druh === "karta").map((p) => p.polozka),
    kroky: polozky.filter((p) => p.druh === "krok").map((p) => p.polozka),
  };
}
