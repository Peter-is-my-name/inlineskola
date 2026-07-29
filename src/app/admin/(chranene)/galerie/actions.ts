"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import {
  ulozPolozkuZoznamu,
  pridajPolozkuZoznamu,
  type StavZoznamu,
} from "@/lib/admin/zoznam-actions";
import { publikuj, zmaz, zmenPoradie } from "@/lib/admin/content-actions";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/dal";
import { TAGS } from "@/lib/content/tags";

function obnov() {
  revalidatePath("/admin/galerie");
  revalidatePath("/admin");
}

export async function ulozAlbum(
  _prev: StavZoznamu,
  formData: FormData,
): Promise<StavZoznamu> {
  const id = String(formData.get("id") ?? "");
  const r = await ulozPolozkuZoznamu("gallery_albums", id, formData);
  if (r.ok) obnov();
  return r;
}

export async function pridajAlbum(formData: FormData) {
  const kategoriaId = String(formData.get("rodicId") ?? "");
  if (!kategoriaId) return;

  await pridajPolozkuZoznamu("gallery_albums", {
    stlpec: "category_id",
    hodnota: kategoriaId,
  });
  obnov();
}

export async function zmazAlbum(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await zmaz("gallery_albums", id);
  obnov();
}

/**
 * Priradí náhľadový obrázok albumu.
 *
 * Ukladá sa rovno — náhľad je vizuálna vec a klient chce hneď vidieť,
 * jak dlaždice v galerii vypadají.
 */
export async function nastavNahladAlba(
  albumId: string,
  mediaId: string | null,
) {
  await requireUser();
  const db = await createClient();
  const { error } = await db
    .from("gallery_albums")
    .update({ thumbnail_media_id: mediaId })
    .eq("id", albumId);

  if (error) return { ok: false as const, error: error.message };

  revalidateTag(TAGS.gallery, "max");
  obnov();
  return { ok: true as const };
}

/** Uloží nové pořadí alb po přetažení. */
export async function zmenPoradieAlb(_zoznam: string, poradie: string[]) {
  await zmenPoradie("gallery_albums", poradie);
  obnov();
}

export async function publikujGalerii() {
  const db = await createClient();

  for (const tabulka of ["gallery_categories", "gallery_albums"] as const) {
    const { data } = await db
      .from(tabulka)
      .select("id")
      .is("deleted_at", null)
      .or("draft.not.is.null,is_published.eq.false");

    const riadky = (data ?? []) as { id: string }[];
    await Promise.all(riadky.map((r) => publikuj(tabulka, r.id)));
  }

  obnov();
}
