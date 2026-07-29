import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { PolozkaZoznamu } from "@/components/admin/ui/ZoznamPoloziek";
import { SPECIFIKACIE, type EditovatelnyZoznam } from "./specifikacie";

/*
  Načítanie zoznamov pre admin.

  Ktoré stĺpce sa načítajú, hovorí `SPECIFIKACIE` — vďaka tomu netreba pri
  pridaní poľa zasahovať sem. Draft sa premietne do zobrazených hodnôt,
  takže klient vidí to, čo bude po publikovaní na webe.
*/
export async function getZoznam(
  zoznam: EditovatelnyZoznam,
  filter?: { stlpec: string; hodnota: string },
): Promise<PolozkaZoznamu[]> {
  const spec = SPECIFIKACIE[zoznam];
  const stlpce = spec.polia.map((p) => p.name);
  const db = await createClient();

  let q = db
    .from(spec.tabulka)
    .select(`id, is_published, draft, sort_order, ${stlpce.join(", ")}`)
    .is("deleted_at", null)
    .order("sort_order");

  if (filter) q = q.eq(filter.stlpec, filter.hodnota);

  const { data, error } = await q;
  if (error) throw new Error(`getZoznam(${zoznam}): ${error.message}`);

  return (data as unknown as Record<string, unknown>[]).map((r) => {
    const draft = (r.draft ?? {}) as Record<string, unknown>;
    const hodnoty: Record<string, string | null> = {};

    for (const stlpec of stlpce) {
      const surova = stlpec in draft ? draft[stlpec] : r[stlpec];
      hodnoty[stlpec] = surova == null ? null : String(surova);
    }

    return {
      id: String(r.id),
      hodnoty,
      maKoncept: Object.keys(draft).length > 0,
      isPublished: r.is_published === true,
    };
  });
}

export type ZameranieTabora = {
  id: string;
  label: string;
  lokality: PolozkaZoznamu[];
};

/** Zaměření tábora i s lokalitami pod ním. */
export async function getZameraniaTaborov(): Promise<ZameranieTabora[]> {
  const db = await createClient();
  const { data, error } = await db
    .from("camp_categories")
    .select("id, label, draft")
    .is("deleted_at", null)
    .order("sort_order");

  if (error) throw new Error(`getZameraniaTaborov: ${error.message}`);

  const kategorie = data as unknown as {
    id: string;
    label: string;
    draft: Record<string, unknown> | null;
  }[];

  return Promise.all(
    kategorie.map(async (k) => ({
      id: k.id,
      label: (k.draft?.label as string) ?? k.label,
      lokality: await getZoznam("camp_locations", {
        stlpec: "category_id",
        hodnota: k.id,
      }),
    })),
  );
}
