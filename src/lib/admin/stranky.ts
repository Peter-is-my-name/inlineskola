import "server-only";
import { createClient } from "@/lib/supabase/server";
import { STRANKY, type SpecStranky } from "./stranky-spec";

export type AdminStranka = SpecStranky & {
  maKoncept: boolean;
  /** Hodnoty vrátane rozpracovaných zmien. */
  hodnoty: Record<string, string | string[]>;
};

type Riadok = {
  slug: string;
  blocks: Record<string, unknown> | null;
  draft: { blocks?: Record<string, unknown> } | null;
};

function zluc(r: Riadok | undefined): {
  maKoncept: boolean;
  hodnoty: Record<string, string | string[]>;
} {
  const publikovane = (r?.blocks ?? {}) as Record<string, unknown>;
  const koncept = r?.draft?.blocks;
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

export async function getAdminStranky(): Promise<AdminStranka[]> {
  const db = await createClient();
  const { data } = await db
    .from("pages")
    .select("slug, blocks, draft")
    .is("deleted_at", null);

  const podlaSlug = new Map(
    ((data ?? []) as unknown as Riadok[]).map((r) => [r.slug, r]),
  );

  return STRANKY.map((spec) => ({
    ...spec,
    ...zluc(podlaSlug.get(spec.slug)),
  }));
}

export async function getAdminStranku(
  slug: string,
): Promise<AdminStranka | null> {
  const spec = STRANKY.find((s) => s.slug === slug);
  if (!spec) return null;

  const db = await createClient();
  const { data } = await db
    .from("pages")
    .select("slug, blocks, draft")
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();

  return { ...spec, ...zluc((data as unknown as Riadok) ?? undefined) };
}
