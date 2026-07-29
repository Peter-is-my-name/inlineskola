"use server";

import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPouzitie, jePriecinok, type Priecinok } from "@/lib/admin/media";
import { TAGS } from "@/lib/content/tags";

const BUCKET = "media";

/** Prípony, ktoré vieme spracovať a ktoré dávajú na webe zmysel. */
const POVOLENE_TYPY = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

/** Strop po zmenšení v prehliadači — čo je väčšie, je podozrivé. */
const MAX_BAJTOV = 8 * 1024 * 1024;

function bezpecnyNazov(nazov: string) {
  const bezDiakritiky = nazov
    .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return (
    bezDiakritiky
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "obrazek"
  );
}

/**
 * Vydá jednorazovú URL na nahranie priamo do Storage.
 *
 * Súbor teda nikdy neprejde cez server — obchádza to limit tela požiadavky
 * a klient s pomalým pripojením nečaká dvakrát.
 */
export async function pripravNahranie(vstup: {
  folder: string;
  nazovSuboru: string;
  typ: string;
  velkost: number;
}) {
  await requireUser();

  if (!jePriecinok(vstup.folder)) {
    return { ok: false as const, error: "Neznámá složka." };
  }
  if (!POVOLENE_TYPY.has(vstup.typ)) {
    return {
      ok: false as const,
      error: "Podporujeme jen obrázky JPG, PNG, WebP nebo AVIF.",
    };
  }
  if (vstup.velkost > MAX_BAJTOV) {
    return { ok: false as const, error: "Obrázek je příliš velký." };
  }

  const pripona = vstup.typ === "image/png" ? "png" : "webp";
  // Náhodný sufix bráni prepísaniu súboru s rovnakým menom
  const sufix = crypto.randomUUID().slice(0, 8);
  const cesta = `${vstup.folder}/${bezpecnyNazov(vstup.nazovSuboru)}-${sufix}.${pripona}`;

  const db = createAdminClient();
  const { data, error } = await db.storage
    .from(BUCKET)
    .createSignedUploadUrl(cesta);

  if (error || !data) {
    return { ok: false as const, error: "Nepodařilo se připravit nahrání." };
  }

  return {
    ok: true as const,
    cesta: data.path,
    token: data.token,
    bucket: BUCKET,
  };
}

const schemaDokoncenia = z.object({
  cesta: z.string().min(1),
  folder: z.string().refine(jePriecinok, "Neznámá složka."),
  sirka: z.number().int().positive(),
  vyska: z.number().int().positive(),
  velkost: z.number().int().positive().max(MAX_BAJTOV),
  typ: z.string().refine((t) => POVOLENE_TYPY.has(t), "Nepodporovaný formát."),
  alt: z.string().trim().max(200).default(""),
});

/** Zapíše nahraný súbor do knižnice. Volá sa až keď je súbor v Storage. */
export async function dokonciNahranie(vstup: unknown) {
  const user = await requireUser();
  const r = schemaDokoncenia.safeParse(vstup);
  if (!r.success) {
    return { ok: false as const, error: "Neplatné údaje o obrázku." };
  }

  const admin = createAdminClient();

  // Overiť, že súbor v Storage naozaj existuje — inak by v knižnici vznikol
  // záznam ukazujúci do prázdna.
  const { data: subor } = await admin.storage
    .from(BUCKET)
    .createSignedUrl(r.data.cesta, 60);

  if (!subor) {
    return { ok: false as const, error: "Soubor se nepodařilo najít v úložišti." };
  }

  const { data: verejna } = admin.storage.from(BUCKET).getPublicUrl(r.data.cesta);

  const db = await createClient();
  const { data, error } = await db
    .from("media")
    .insert({
      storage_path: r.data.cesta,
      public_url: verejna.publicUrl,
      alt: r.data.alt,
      folder: r.data.folder as Priecinok,
      width: r.data.sirka,
      height: r.data.vyska,
      size_bytes: r.data.velkost,
      mime_type: r.data.typ,
      created_by: user.id,
    })
    .select("id, public_url")
    .single();

  if (error || !data) {
    return { ok: false as const, error: error?.message ?? "Uložení selhalo." };
  }

  revalidatePath("/admin/media");
  return { ok: true as const, id: data.id as string, url: data.public_url as string };
}

const schemaPopisu = z.object({
  id: z.string().uuid(),
  alt: z
    .string()
    .trim()
    .max(200, "Popis je příliš dlouhý (max 200 znaků).")
    .default(""),
  title: z.string().trim().max(120).optional(),
});

/**
 * Uloží popis obrázka.
 *
 * Popis nie je formalita — čítačky pre nevidiacich ho predčítajú a
 * vyhľadávače podľa neho obrázok zaraďujú. Preto sa ukladá hneď,
 * bez konceptu.
 */
export type StavPopisu = { ok?: boolean; error?: string };

export async function ulozPopisMedia(
  _prev: StavPopisu,
  formData: FormData,
): Promise<StavPopisu> {
  await requireUser();

  const r = schemaPopisu.safeParse({
    id: formData.get("id"),
    alt: formData.get("alt"),
    title: formData.get("title") ?? undefined,
  });

  if (!r.success) {
    return { error: r.error.issues[0]?.message ?? "Neplatné údaje." };
  }

  const db = await createClient();
  const { error } = await db
    .from("media")
    .update({ alt: r.data.alt, title: r.data.title || null })
    .eq("id", r.data.id);

  if (error) return { error: error.message };

  revalidatePath("/admin/media");
  // Popis sa zobrazuje na webe, takže sa musia obnoviť aj stránky s obrázkom
  for (const tag of [TAGS.team, TAGS.gallery, TAGS.sports, TAGS.pages]) {
    revalidateTag(tag, "max");
  }
  return { ok: true };
}

/** Kde všade sa obrázok používa — načíta sa až pri otvorení detailu. */
export async function zistiPouzitie(id: string): Promise<string[]> {
  await requireUser();
  return getPouzitie(id);
}

/** Zmaže obrázok, ale len ak sa nikde nepoužíva. */
export async function zmazMedium(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const pouzitie = await getPouzitie(id);
  if (pouzitie.length > 0) return;

  const db = await createClient();
  await db
    .from("media")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);

  revalidatePath("/admin/media");
}
