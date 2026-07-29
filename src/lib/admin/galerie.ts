import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { PolozkaZoznamu } from "@/components/admin/ui/ZoznamPoloziek";

export type AdminAlbum = PolozkaZoznamu & {
  nahlad: { id: string; url: string; alt: string } | null;
};

export type AdminKategoriaGalerie = {
  id: string;
  label: string;
  alba: AdminAlbum[];
};

/*
  Galéria pre admin.

  Načíta sa aj náhľadový obrázok, aby klient v zozname videl, ako budú
  dlaždice na webe vyzerať — bez toho by pracoval naslepo.
*/
export async function getAdminGalerie(): Promise<AdminKategoriaGalerie[]> {
  const db = await createClient();

  const { data, error } = await db
    .from("gallery_categories")
    .select(
      `id, label, draft,
       gallery_albums ( id, title, date_range, url, is_published, draft, sort_order,
         thumbnail_media_id, deleted_at, media ( public_url, alt ) )`,
    )
    .is("deleted_at", null)
    .order("sort_order");

  if (error) throw new Error(`getAdminGalerie: ${error.message}`);

  type Riadok = {
    id: string;
    label: string;
    draft: Record<string, unknown> | null;
    gallery_albums: {
      id: string;
      title: string;
      date_range: string | null;
      url: string;
      is_published: boolean;
      draft: Record<string, unknown> | null;
      sort_order: number;
      thumbnail_media_id: string | null;
      deleted_at: string | null;
      media: { public_url: string; alt: string } | null;
    }[];
  };

  return (data as unknown as Riadok[]).map((k) => ({
    id: k.id,
    label: (k.draft?.label as string) ?? k.label,
    alba: k.gallery_albums
      .filter((a) => !a.deleted_at)
      .sort((x, y) => x.sort_order - y.sort_order)
      .map((a) => {
        const draft = a.draft ?? {};
        const hodnota = (kluc: string, zaloha: string | null) =>
          kluc in draft ? String(draft[kluc] ?? "") : (zaloha ?? "");

        return {
          id: a.id,
          hodnoty: {
            title: hodnota("title", a.title),
            date_range: hodnota("date_range", a.date_range),
            url: hodnota("url", a.url),
          },
          maKoncept: Object.keys(draft).length > 0,
          isPublished: a.is_published,
          nahlad:
            a.thumbnail_media_id && a.media
              ? {
                  id: a.thumbnail_media_id,
                  url: a.media.public_url,
                  alt: a.media.alt,
                }
              : null,
        };
      }),
  }));
}
