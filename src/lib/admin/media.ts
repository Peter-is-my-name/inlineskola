import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Medium, Priecinok } from "./media-typy";

/*
  Knižnica obrázkov pre admin.

  Nahrávanie NEJDE cez server akciu: Vercel obmedzuje telo požiadavky na
  4,5 MB a fotka z telefónu je bežne viac. Prehliadač preto obrázok najprv
  zmenší a pošle ho priamo do Supabase Storage cez podpísanú URL, ktorú
  vydá server. Storage tak zostáva bez verejného zápisu.
*/
export { PRIECINKY, jePriecinok } from "./media-typy";
export type { Priecinok, Medium } from "./media-typy";

type Riadok = {
  id: string;
  public_url: string;
  alt: string;
  title: string | null;
  folder: Priecinok;
  width: number | null;
  height: number | null;
  size_bytes: number | null;
  storage_path: string;
  created_at: string;
};

function priprav(r: Riadok): Medium {
  return {
    id: r.id,
    url: r.public_url,
    alt: r.alt,
    title: r.title,
    folder: r.folder,
    width: r.width,
    height: r.height,
    sizeBytes: r.size_bytes,
    storagePath: r.storage_path,
    createdAt: r.created_at,
  };
}

const STLPCE =
  "id, public_url, alt, title, folder, width, height, size_bytes, storage_path, created_at";

export async function getMedia(filter?: {
  folder?: Priecinok;
  hladat?: string;
}): Promise<Medium[]> {
  const db = await createClient();
  let q = db
    .from("media")
    .select(STLPCE)
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(300);

  if (filter?.folder) q = q.eq("folder", filter.folder);
  if (filter?.hladat) {
    const vzor = `%${filter.hladat}%`;
    q = q.or(`alt.ilike.${vzor},title.ilike.${vzor},storage_path.ilike.${vzor}`);
  }

  const { data, error } = await q;
  if (error) throw new Error(`getMedia: ${error.message}`);
  return (data as unknown as Riadok[]).map(priprav);
}

export async function getPocetyPriecinkov(): Promise<Record<string, number>> {
  const db = await createClient();
  const { data } = await db.from("media").select("folder").is("deleted_at", null);
  const pocty: Record<string, number> = {};
  for (const r of (data ?? []) as { folder: string }[]) {
    pocty[r.folder] = (pocty[r.folder] ?? 0) + 1;
  }
  return pocty;
}

/*
  Kde všade sa obrázok používa.

  Bez tejto kontroly by zmazanie ticho vyprázdnilo fotku na webe — cudzí
  kľúč je `on delete set null`, takže by sa nič nesťažovalo. Radšej to
  klientovi povieme dopredu.
*/
const POUZITIA = [
  { tabulka: "team_members", stlpec: "photo_media_id", kde: "Náš tým" },
  { tabulka: "sport_details", stlpec: "poster_media_id", kde: "Sporty" },
  { tabulka: "gallery_albums", stlpec: "thumbnail_media_id", kde: "Fotogalerie" },
  { tabulka: "pages", stlpec: "og_media_id", kde: "Stránky" },
] as const;

export async function getPouzitie(mediaId: string): Promise<string[]> {
  const db = await createClient();
  const vysledky = await Promise.all(
    POUZITIA.map(async (p) => {
      const { count } = await db
        .from(p.tabulka)
        .select("id", { count: "exact", head: true })
        .eq(p.stlpec, mediaId)
        .is("deleted_at", null);
      return count && count > 0 ? `${p.kde} (${count}×)` : null;
    }),
  );
  return vysledky.filter((v): v is string => v !== null);
}
