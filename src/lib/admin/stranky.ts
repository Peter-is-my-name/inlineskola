import "server-only";
import { createClient } from "@/lib/supabase/server";
import { STRANKY, specSablony, type SpecStranky } from "./stranky-spec";

/*
  Stránky pro administraci.

  Dva zdroje: pevný seznam v `stranky-spec.ts` (stránky s vlastním kódem)
  a stránky podle šablony v tabulce `pages` (šest původních z „Dále
  nabízíme" plus ty, které si klient vytvoří). Obojí vychází jako stejný
  tvar, takže seznam i editor s nimi pracují stejně.
*/
export type AdminStranka = SpecStranky & {
  id: string | null;
  maKoncept: boolean;
  /** Je na webu? Nová stránka vzniká skrytá. */
  isPublished: boolean;
  /** Systémové stránky nejdou smazat. */
  jeSystemova: boolean;
  /** Název šablony, nebo null u stránek s vlastním kódem. */
  sablona: string | null;
  /** Hodnoty vrátane rozpracovaných zmien. */
  hodnoty: Record<string, string | string[]>;
};

type Riadok = {
  id: string;
  slug: string;
  title: string;
  blocks: Record<string, unknown> | null;
  draft: { blocks?: Record<string, unknown> } | null;
  is_published: boolean;
  is_system: boolean;
  template: string | null;
  sort_order: number;
};

const STLPCE =
  "id, slug, title, blocks, draft, is_published, is_system, template, sort_order";

function zluc(r: Riadok | undefined): {
  maKoncept: boolean;
  hodnoty: Record<string, string | string[]>;
} {
  const publikovane = (r?.blocks ?? {}) as Record<string, unknown>;
  /*
    Koncept bez jediného pole se chová jako žádný koncept — jinak by
    editor ukázal prázdná pole místo textu, který je na webu.
  */
  const surovyKoncept = r?.draft?.blocks as Record<string, unknown> | undefined;
  const koncept =
    surovyKoncept && Object.keys(surovyKoncept).length > 0
      ? surovyKoncept
      : undefined;
  const zdroj = (koncept ?? publikovane) as Record<string, unknown>;

  const hodnoty: Record<string, string | string[]> = {};
  for (const [k, v] of Object.entries(zdroj)) {
    if (Array.isArray(v)) {
      hodnoty[k] = v.filter((x): x is string => typeof x === "string");
    } else if (typeof v === "string") {
      hodnoty[k] = v;
    }
  }

  return { maKoncept: Boolean(koncept), hodnoty };
}

function zoSpecifikacie(spec: SpecStranky, r: Riadok | undefined): AdminStranka {
  return {
    ...spec,
    id: r?.id ?? null,
    isPublished: r?.is_published ?? true,
    jeSystemova: r?.is_system ?? true,
    sablona: r?.template ?? null,
    ...zluc(r),
  };
}

/*
  Editor má ukazovat i rozpracovaný název, proto se spec skládá z konceptu,
  když existuje. Jinak by klient přejmenoval stránku a v nadpisu editoru
  by dál svítilo staré jméno.
*/
function zoSablony(r: Riadok): AdminStranka {
  const bloky = (r.draft?.blocks ?? r.blocks) as Record<string, unknown> | null;
  return zoSpecifikacie(
    specSablony({ slug: r.slug, title: r.title, blocks: bloky }),
    r,
  );
}

export async function getAdminStranky(): Promise<AdminStranka[]> {
  const db = await createClient();
  const { data } = await db.from("pages").select(STLPCE).is("deleted_at", null);
  const riadky = (data ?? []) as unknown as Riadok[];
  const podlaSlug = new Map(riadky.map((r) => [r.slug, r]));

  const pevne = STRANKY.map((spec) =>
    zoSpecifikacie(spec, podlaSlug.get(spec.slug)),
  );

  const podlaSablony = riadky
    .filter((r) => r.template && !STRANKY.some((s) => s.slug === r.slug))
    .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "cs"))
    .map(zoSablony);

  return [...pevne, ...podlaSablony];
}

export async function getAdminStranku(
  slug: string,
): Promise<AdminStranka | null> {
  const db = await createClient();
  const { data } = await db
    .from("pages")
    .select(STLPCE)
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();
  const r = (data as unknown as Riadok | null) ?? undefined;

  const spec = STRANKY.find((s) => s.slug === slug);
  if (spec) return zoSpecifikacie(spec, r);
  if (r?.template) return zoSablony(r);
  return null;
}
