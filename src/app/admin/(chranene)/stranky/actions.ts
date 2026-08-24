"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { TAGS } from "@/lib/content/tags";
import {
  jeEditovatelnaStranka,
  slotyStranky,
} from "@/lib/admin/stranky-spec";
import { vytiahniYoutubeId } from "@/lib/youtube";
import {
  ulozPolozkuZoznamu,
  type StavZoznamu,
} from "@/lib/admin/zoznam-actions";
import { vytvor, zmaz, zmenPoradie } from "@/lib/admin/content-actions";

/*
  Ukladanie textov podstránok.

  Zapisujú sa výhradne miesta, ktoré sú v špecifikácii — čo klient pošle
  navyše, sa ignoruje. Ukladá sa do konceptu, publikuje sa zvlášť, aby si
  klient mohol text v pokoji rozpísať.
*/
export type StavStranky = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

export async function ulozStranku(
  _prev: StavStranky,
  formData: FormData,
): Promise<StavStranky> {
  await requireUser();

  const slug = String(formData.get("slug") ?? "");
  if (!jeEditovatelnaStranka(slug)) return { error: "Neznámá stránka." };

  const sloty = slotyStranky(slug);
  const chyby: Record<string, string> = {};
  const hodnoty: Record<string, string | string[]> = {};

  for (const slot of sloty) {
    const surova = String(formData.get(slot.name) ?? "").trim();

    if (slot.typ === "video") {
      /*
        Ukládá se samotné ID, ne celý odkaz — přehrávač ho potřebuje
        v tomhle tvaru a klient tak může vložit jakoukoli podobu adresy.
      */
      if (surova === "") {
        hodnoty[slot.name] = "";
        continue;
      }
      const id = vytiahniYoutubeId(surova);
      if (!id) {
        chyby[slot.name] =
          "Odkazu nerozumíme. Vložte adresu videa z YouTube, např. https://www.youtube.com/watch?v=…";
        continue;
      }
      hodnoty[slot.name] = id;
      continue;
    }

    if (slot.typ === "zoznam") {
      // Jeden riadok = jedna odrážka. Prázdne riadky sa zahodia, aby
      // omylom vložený enter nevytvoril prázdnu odrážku na webe.
      hodnoty[slot.name] = surova
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean);
      continue;
    }

    if (slot.maxDlzka && surova.length > slot.maxDlzka) {
      chyby[slot.name] =
        `Text je příliš dlouhý (max ${slot.maxDlzka} znaků, máte ${surova.length}).`;
      continue;
    }

    hodnoty[slot.name] = surova;
  }

  if (Object.keys(chyby).length > 0) return { chyby };

  const db = await createClient();
  const { error } = await db
    .from("pages")
    .update({ draft: { blocks: hodnoty } })
    .eq("slug", slug);

  if (error) return { error: error.message };

  revalidatePath(`/admin/stranky/${slug}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
  return { ok: true };
}

export async function publikujStranku(formData: FormData) {
  const user = await requireUser();
  const slug = String(formData.get("slug") ?? "");
  if (!jeEditovatelnaStranka(slug)) return;

  const db = await createClient();
  const { data } = await db
    .from("pages")
    .select("id, blocks, draft")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) return;
  const r = data as {
    id: string;
    blocks: unknown;
    draft: { blocks?: unknown } | null;
  };
  if (!r.draft?.blocks) return;

  // Odložiť pôvodné znenie, aby sa dalo vrátiť
  await db.from("content_versions").insert({
    entity: "pages",
    entity_id: r.id,
    snapshot: { id: r.id, slug, blocks: r.blocks },
    created_by: user.id,
  });

  await db
    .from("pages")
    .update({
      blocks: r.draft.blocks,
      draft: null,
      is_published: true,
      updated_by: user.id,
    })
    .eq("id", r.id);

  await db.from("audit_log").insert({
    user_id: user.id,
    entity: "pages",
    entity_id: r.id,
    action: "publikace",
    changes: { slug },
  });

  revalidateTag(TAGS.pages, "max");
  revalidateTag(TAGS.page(slug), "max");
  revalidatePath(`/admin/stranky/${slug}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
}

export async function zahodStranku(formData: FormData) {
  await requireUser();
  const slug = String(formData.get("slug") ?? "");
  if (!jeEditovatelnaStranka(slug)) return;

  const db = await createClient();
  await db.from("pages").update({ draft: null }).eq("slug", slug);

  revalidatePath(`/admin/stranky/${slug}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
}

/* ── Karty na podstránkách ───────────────────────────────────────────── */

/*
  Karty používají stejnou mechaniku jako ostatní seznamy, jen mají dva
  rodičovské údaje místo jednoho: na které stránce jsou a jestli jde
  o kartu, nebo o krok. Obojí projde přes kontrolu níž — ze stránky se
  nedá poslat nic jiného.
*/
function rodicKarty(formData: FormData) {
  const stranka = String(formData.get("stranka") ?? "");
  const druh = String(formData.get("druh") ?? "");
  if (!jeEditovatelnaStranka(stranka)) return null;
  if (druh !== "karta" && druh !== "krok") return null;
  return { stranka, druh };
}

function obnovKarty(stranka: string) {
  revalidatePath(`/admin/stranky/${stranka}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
}

export async function ulozKartu(
  _prev: StavZoznamu,
  formData: FormData,
): Promise<StavZoznamu> {
  await requireUser();
  const rodic = rodicKarty(formData);
  if (!rodic) return { error: "Neznámá stránka." };

  const id = String(formData.get("id") ?? "");
  const r = await ulozPolozkuZoznamu("page_cards", id, formData);
  if (r.ok) obnovKarty(rodic.stranka);
  return r;
}

export async function pridajKartu(formData: FormData) {
  await requireUser();
  const rodic = rodicKarty(formData);
  if (!rodic) return;

  const db = await createClient();
  const { data: posledna } = await db
    .from("page_cards")
    .select("sort_order")
    .eq("page_slug", rodic.stranka)
    .eq("kind", rodic.druh)
    .is("deleted_at", null)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  await vytvor("page_cards", {
    page_slug: rodic.stranka,
    kind: rodic.druh,
    title: rodic.druh === "krok" ? "Nový krok" : "Nová karta",
    text: "",
    badge: "",
    detail: "",
    sort_order: ((posledna?.sort_order as number | undefined) ?? -1) + 1,
  });
  obnovKarty(rodic.stranka);
}

export async function zmazKartu(formData: FormData) {
  await requireUser();
  const rodic = rodicKarty(formData);
  const id = String(formData.get("id") ?? "");
  if (!rodic || !id) return;

  await zmaz("page_cards", id);
  obnovKarty(rodic.stranka);
}

/** Uloží nové pořadí po přetažení. */
export async function zmenPoradieKariet(_zoznam: string, poradie: string[]) {
  await requireUser();
  await zmenPoradie("page_cards", poradie);
  revalidatePath("/admin/stranky");
}
