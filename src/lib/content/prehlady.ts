import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";

/*
  Přehledy podle typu kurzu.

  Stránky jako „Kroužky pro děti“ nebo „Kurzy pro dospělé“ ukazují to samé,
  co je na stránkách sportů — jen seřazené podle typu kurzu místo podle
  sportu. Proto se čtou ze stejných dat: co klient upraví u sportu, se
  projeví i tady a nemůže se to rozejít.
*/
export type PrehladPolozka = {
  sportSlug: string;
  sportLabel: string;
  ikona: string;
  /** Kde a kdy — z jednotlivých lokalit daného typu kurzu. */
  lokality: { location: string; schedule: string }[];
};

export async function getPrehladPodlaTypu(
  nazovTypu: string,
): Promise<PrehladPolozka[]> {
  "use cache";
  cacheTag(TAGS.sports);
  cacheLife("max");

  const db = createPublicClient();
  const { data } = await db
    .from("sports")
    .select(
      `slug, label, icon_path, sort_order,
       sport_services!inner ( label,
         service_entries ( location, schedule, sort_order, is_published, deleted_at ) )`,
    )
    .eq("is_active", true)
    .eq("is_published", true)
    .is("deleted_at", null)
    .eq("sport_services.label", nazovTypu)
    .is("sport_services.deleted_at", null)
    .eq("sport_services.is_published", true)
    .order("sort_order");

  type Riadok = {
    slug: string;
    label: string;
    icon_path: string;
    sport_services: {
      service_entries: {
        location: string;
        schedule: string;
        sort_order: number;
        is_published: boolean;
        deleted_at: string | null;
      }[];
    }[];
  };

  return ((data ?? []) as unknown as Riadok[])
    .map((s) => ({
      sportSlug: s.slug,
      sportLabel: s.label,
      ikona: s.icon_path,
      lokality: s.sport_services
        .flatMap((sv) => sv.service_entries)
        .filter((e) => !e.deleted_at && e.is_published)
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((e) => ({ location: e.location, schedule: e.schedule })),
    }))
    // Sport bez jediné lokality by na přehledu byl prázdná dlaždice
    .filter((s) => s.lokality.length > 0);
}
