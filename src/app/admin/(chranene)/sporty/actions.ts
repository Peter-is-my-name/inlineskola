"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import {
  ulozKoncept,
  publikuj,
  zahodKoncept,
  zmaz,
  vytvor,
  zmenPoradie,
  type EditovatelnaTabulka,
} from "@/lib/admin/content-actions";
import { createClient } from "@/lib/supabase/server";
import { TAGS } from "@/lib/content/tags";

/*
  Akcie editora športov.

  Všetko beží cez konceptový model — klient si môže rozpísať celú novú
  sezónu a zverejniť ju jedným tlačidlom, keď je hotová.
*/
export type StavFormulara = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

function obnov(slug?: string) {
  revalidatePath("/admin/sporty");
  if (slug) revalidatePath(`/admin/sporty/${slug}`);
  revalidatePath("/admin");
}

function chybyZo(vysledok: z.ZodError): Record<string, string> {
  const chyby: Record<string, string> = {};
  for (const p of vysledok.issues) {
    const pole = String(p.path[0] ?? "");
    if (pole && !chyby[pole]) chyby[pole] = p.message;
  }
  return chyby;
}

/*
  Odkazy na prihlášku vedú na Google Formuláře. Prázdna hodnota je v
  poriadku (kurz sa ešte neotvoril), ale keď už niečo vyplnené je, musí to
  byť skutočná adresa — inak by tlačidlo na webe viedlo nikam.
*/
const odkaz = z
  .string()
  .trim()
  .max(800, "Odkaz je příliš dlouhý.")
  .refine(
    (v) => v === "" || /^https?:\/\/.+/.test(v),
    "Odkaz musí začínat http:// nebo https://",
  )
  .transform((v) => (v === "" ? null : v));

// ── Šport ────────────────────────────────────────────────────────────────

const schemaSportu = z.object({
  label: z
    .string()
    .trim()
    .min(2, "Název musí mít alespoň 2 znaky.")
    .max(120, "Název je příliš dlouhý."),
  strip_label: z
    .string()
    .trim()
    .max(80, "Krátký název je příliš dlouhý.")
    .transform((v) => (v === "" ? null : v)),
});

export async function ulozSport(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const v = schemaSportu.safeParse({
    label: formData.get("label"),
    strip_label: formData.get("strip_label") ?? "",
  });
  if (!v.success) return { chyby: chybyZo(v.error) };

  const r = await ulozKoncept("sports", id, v.data);
  if (!r.ok) return { error: r.error };

  obnov(slug);
  return { ok: true };
}

// ── Detail športu (nadpis, popis, video) ─────────────────────────────────

const schemaDetailu = z.object({
  pill_label: z
    .string()
    .trim()
    .min(2, "Štítek musí mít alespoň 2 znaky.")
    .max(80, "Štítek je příliš dlouhý."),
  title: z
    .string()
    .trim()
    .min(3, "Nadpis musí mít alespoň 3 znaky.")
    .max(200, "Nadpis je příliš dlouhý."),
  description: z
    .string()
    .trim()
    .min(10, "Popis musí mít alespoň 10 znaků.")
    .max(4000, "Popis je příliš dlouhý."),
  video_youtube_id: z
    .string()
    .trim()
    .max(200)
    .transform((v) => vytiahniYoutubeId(v)),
});

/*
  Klient nebude hľadať „ID videa" — skopíruje odkaz z YouTube. Prijmeme
  teda oboje a identifikátor si vytiahneme sami.
*/
function vytiahniYoutubeId(vstup: string): string | null {
  const v = vstup.trim();
  if (!v) return null;
  const vzory = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
    /^([\w-]{11})$/,
  ];
  for (const vzor of vzory) {
    const zhoda = v.match(vzor);
    if (zhoda) return zhoda[1];
  }
  return null;
}

export async function ulozDetailSportu(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const suroveVideo = String(formData.get("video_youtube_id") ?? "").trim();
  const v = schemaDetailu.safeParse({
    pill_label: formData.get("pill_label"),
    title: formData.get("title"),
    description: formData.get("description"),
    video_youtube_id: suroveVideo,
  });
  if (!v.success) return { chyby: chybyZo(v.error) };

  if (suroveVideo && v.data.video_youtube_id === null) {
    return {
      chyby: {
        video_youtube_id:
          "Odkazu nerozumíme. Vložte adresu videa z YouTube, např. https://www.youtube.com/watch?v=…",
      },
    };
  }

  const r = await ulozKoncept("sport_details", id, v.data);
  if (!r.ok) return { error: r.error };

  obnov(slug);
  return { ok: true };
}

export async function nastavPosterSportu(
  detailId: string,
  mediaId: string | null,
) {
  const db = await createClient();
  const { error } = await db
    .from("sport_details")
    .update({ poster_media_id: mediaId })
    .eq("id", detailId);

  if (error) return { ok: false as const, error: error.message };

  revalidateTag(TAGS.sports, "max");
  obnov();
  return { ok: true as const };
}

// ── Cíl kurzu ────────────────────────────────────────────────────────────

const schemaCiela = z.object({
  label: z
    .string()
    .trim()
    .min(2, "Text musí mít alespoň 2 znaky.")
    .max(120, "Text je příliš dlouhý."),
});

export async function ulozCiel(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const v = schemaCiela.safeParse({ label: formData.get("label") });
  if (!v.success) return { chyby: chybyZo(v.error) };

  const r = await ulozKoncept("sport_topics", id, v.data);
  if (!r.ok) return { error: r.error };

  obnov(slug);
  return { ok: true };
}

/** Farby cieľov sa striedajú, aby riadok štítkov nebol jednotvárny. */
const TONY = ["yellow", "mint", "blue", "lilac", "pink"] as const;

export async function pridajCiel(formData: FormData) {
  const sportId = String(formData.get("sportId") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const poradie = Number(formData.get("poradie") ?? 0);
  if (!sportId) return;

  await vytvor("sport_topics", {
    sport_id: sportId,
    label: "Nový cíl",
    tone: TONY[poradie % TONY.length],
    sort_order: poradie,
  });
  obnov(slug);
}

// ── Typ kurzu ────────────────────────────────────────────────────────────

const schemaTypu = z.object({
  label: z
    .string()
    .trim()
    .min(2, "Název musí mít alespoň 2 znaky.")
    .max(160, "Název je příliš dlouhý."),
});

export async function ulozTypKurzu(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const v = schemaTypu.safeParse({ label: formData.get("label") });
  if (!v.success) return { chyby: chybyZo(v.error) };

  const r = await ulozKoncept("sport_services", id, v.data);
  if (!r.ok) return { error: r.error };

  obnov(slug);
  return { ok: true };
}

export async function pridajTypKurzu(formData: FormData) {
  const sportId = String(formData.get("sportId") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const poradie = Number(formData.get("poradie") ?? 0);
  if (!sportId) return;

  await vytvor("sport_services", {
    sport_id: sportId,
    label: "Nový typ kurzu",
    sort_order: poradie,
  });
  obnov(slug);
}

// ── Lokalita ─────────────────────────────────────────────────────────────

const schemaLokality = z.object({
  location: z
    .string()
    .trim()
    .min(2, "Název místa musí mít alespoň 2 znaky.")
    .max(200, "Název místa je příliš dlouhý."),
  schedule: z.string().trim().max(400, "Termín je příliš dlouhý."),
  description: z.string().trim().max(2000, "Popis je příliš dlouhý."),
  registration_url: odkaz,
  more_info_url: odkaz,
  more_info_label: z
    .string()
    .trim()
    .max(120, "Text odkazu je příliš dlouhý.")
    .transform((v) => (v === "" ? null : v)),
});

export async function ulozLokalitu(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const v = schemaLokality.safeParse({
    location: formData.get("location"),
    schedule: formData.get("schedule") ?? "",
    description: formData.get("description") ?? "",
    registration_url: formData.get("registration_url") ?? "",
    more_info_url: formData.get("more_info_url") ?? "",
    more_info_label: formData.get("more_info_label") ?? "",
  });
  if (!v.success) return { chyby: chybyZo(v.error) };

  const r = await ulozKoncept("service_entries", id, v.data);
  if (!r.ok) return { error: r.error };

  obnov(slug);
  return { ok: true };
}

export async function pridajLokalitu(formData: FormData) {
  const serviceId = String(formData.get("serviceId") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const poradie = Number(formData.get("poradie") ?? 0);
  if (!serviceId) return;

  await vytvor("service_entries", {
    service_id: serviceId,
    location: "Nová lokalita",
    schedule: "",
    description: "",
    sort_order: poradie,
  });
  obnov(slug);
}

// ── Spoločné operácie ────────────────────────────────────────────────────

/*
  Publikovanie, zahodenie a mazanie sú pre všetky úrovne rovnaké, líši sa
  len tabuľka. Tá nikdy neprichádza od klienta voľne — prejde cez tento
  zoznam, takže sa nedá zapisovať mimo editora športov.
*/
const TABULKY_SPORTOV = new Set<EditovatelnaTabulka>([
  "sports",
  "sport_details",
  "sport_topics",
  "sport_services",
  "service_entries",
]);

function overTabulku(hodnota: string): EditovatelnaTabulka | null {
  return TABULKY_SPORTOV.has(hodnota as EditovatelnaTabulka)
    ? (hodnota as EditovatelnaTabulka)
    : null;
}

export async function publikujZaznam(formData: FormData) {
  const tabulka = overTabulku(String(formData.get("tabulka") ?? ""));
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!tabulka || !id) return;

  await publikuj(tabulka, id);
  obnov(slug);
}

export async function zahodZaznam(formData: FormData) {
  const tabulka = overTabulku(String(formData.get("tabulka") ?? ""));
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!tabulka || !id) return;

  await zahodKoncept(tabulka, id);
  obnov(slug);
}

export async function zmazZaznam(formData: FormData) {
  const tabulka = overTabulku(String(formData.get("tabulka") ?? ""));
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!tabulka || !id) return;

  await zmaz(tabulka, id);
  obnov(slug);
}

export async function zmenPoradieZaznamov(
  tabulka: string,
  poradie: string[],
  slug: string,
) {
  const t = overTabulku(tabulka);
  if (!t) return { ok: false as const, error: "Neplatná operace." };

  const r = await zmenPoradie(t, poradie);
  obnov(slug);
  return r;
}

/**
 * Publikuje naraz celý šport aj so všetkým, čo je pod ním.
 *
 * Sezónu klient upravuje po častiach, ale zverejniť ju chce naraz —
 * inak by na webe chvíľu svietil polovičný rozvrh.
 */
export async function publikujCelySport(formData: FormData) {
  const sportId = String(formData.get("sportId") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!sportId) return;

  const db = await createClient();

  const { data: sport } = await db
    .from("sports")
    .select(
      `id, draft,
       sport_details ( id, draft ),
       sport_topics ( id, draft, deleted_at ),
       sport_services ( id, draft, is_published, deleted_at,
         service_entries ( id, draft, is_published, deleted_at ) )`,
    )
    .eq("id", sportId)
    .maybeSingle();

  if (!sport) return;

  const s = sport as unknown as {
    id: string;
    draft: Record<string, unknown> | null;
    sport_details: { id: string; draft: Record<string, unknown> | null } | null;
    sport_topics: {
      id: string;
      draft: Record<string, unknown> | null;
      deleted_at: string | null;
    }[];
    sport_services: {
      id: string;
      draft: Record<string, unknown> | null;
      is_published: boolean;
      deleted_at: string | null;
      service_entries: {
        id: string;
        draft: Record<string, unknown> | null;
        is_published: boolean;
        deleted_at: string | null;
      }[];
    }[];
  };

  const caka = (
    d: Record<string, unknown> | null,
    publikovane = true,
  ): boolean => (d !== null && Object.keys(d).length > 0) || !publikovane;

  const ulohy: Promise<unknown>[] = [];
  if (caka(s.draft)) ulohy.push(publikuj("sports", s.id));
  if (s.sport_details && caka(s.sport_details.draft)) {
    ulohy.push(publikuj("sport_details", s.sport_details.id));
  }
  for (const t of s.sport_topics) {
    if (!t.deleted_at && caka(t.draft)) ulohy.push(publikuj("sport_topics", t.id));
  }
  for (const sv of s.sport_services) {
    if (sv.deleted_at) continue;
    if (caka(sv.draft, sv.is_published)) {
      ulohy.push(publikuj("sport_services", sv.id));
    }
    for (const e of sv.service_entries) {
      if (!e.deleted_at && caka(e.draft, e.is_published)) {
        ulohy.push(publikuj("service_entries", e.id));
      }
    }
  }

  await Promise.all(ulohy);
  obnov(slug);
}
