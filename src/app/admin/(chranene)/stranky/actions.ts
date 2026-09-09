"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { TAGS } from "@/lib/content/tags";
import {
  jeEditovatelnaStranka,
  slotyStranky,
  jeSablona,
  SABLONY,
} from "@/lib/admin/stranky-spec";
import { vytiahniYoutubeId } from "@/lib/youtube";
import {
  ulozPolozkuZoznamu,
  type StavZoznamu,
} from "@/lib/admin/zoznam-actions";
import {
  vytvor,
  zmaz,
  zmenPoradie,
  nastavViditelnost,
  publikuj,
} from "@/lib/admin/content-actions";
import { redirect } from "next/navigation";
import { SLUG_VZOR } from "@/lib/slug";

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

/** Obnoví web i administraci po zveřejnění stránky nebo jejích karet. */
function obnovPoPublikovani(slug: string) {
  updateTag(TAGS.pages);
  updateTag(TAGS.page(slug));
  revalidatePath(`/admin/stranky/${slug}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
}

/*
  Zveřejní i karty a kroky téhle stránky.

  Z pohledu klienta je stránka i s kartami jedna věc — vyplní kartu,
  klikne na Publikovat a čeká, že tam bude. Kdyby se publikovaly zvlášť,
  karta by na webu nikdy neskončila, protože samostatné tlačítko na ni
  nikde není.
*/
async function publikujKartyStranky(slug: string) {
  const db = await createClient();
  const { data } = await db
    .from("page_cards")
    .select("id")
    .eq("page_slug", slug)
    .is("deleted_at", null)
    .or("draft.not.is.null,is_published.eq.false");

  const karty = (data ?? []) as { id: string }[];
  let zverejnene = 0;
  for (const k of karty) {
    const r = await publikuj("page_cards", k.id);
    if (r.ok) zverejnene += 1;
    /*
      Tichý neúspěch by byl to nejhorší — klient by viděl „publikováno"
      a na webu nic. Když se karta nezveřejní, zůstane v editoru žlutý
      pruh a důvod je vidět v logu.
    */
    else console.error(`Kartu ${k.id} se nepodařilo zveřejnit: ${r.error}`);
  }
  return zverejnene;
}

export async function publikujStranku(formData: FormData) {
  const user = await requireUser();
  const slug = String(formData.get("slug") ?? "");
  if (!jeEditovatelnaStranka(slug)) return;

  const pocetKariet = await publikujKartyStranky(slug);

  const db = await createClient();
  const { data } = await db
    .from("pages")
    .select("id, blocks, draft, is_published")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) {
    if (pocetKariet > 0) obnovPoPublikovani(slug);
    return;
  }
  const r = data as {
    id: string;
    blocks: unknown;
    draft: { blocks?: unknown } | null;
    is_published: boolean;
  };
  /*
    Pojistka: koncept bez jediného pole není co publikovat. Bez ní by
    chyba v seznamu polí smazala publikovaný text stránky.
  */
  const koncept = r.draft?.blocks;
  const maObsah =
    koncept !== null &&
    typeof koncept === "object" &&
    Object.keys(koncept as Record<string, unknown>).length > 0;
  if (!maObsah) {
    /*
      Skrytá stránka bez rozepsaných změn: publikováním se má vrátit na
      web. Bez tohohle by tlačítko slibovalo něco, co neudělá — pruh
      říká „stránka se objeví", ale stránka by zůstala schovaná.
    */
    if (!r.is_published) {
      await db
        .from("pages")
        .update({ is_published: true, updated_by: user.id })
        .eq("id", r.id);
      await db.from("audit_log").insert({
        user_id: user.id,
        entity: "pages",
        entity_id: r.id,
        action: "zobrazeni",
        changes: { slug },
      });
      obnovPoPublikovani(slug);
      return;
    }
    // Texty se nezměnily, ale karty ano — web je i tak potřeba obnovit.
    if (pocetKariet > 0) obnovPoPublikovani(slug);
    return;
  }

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
      blocks: koncept,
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

  obnovPoPublikovani(slug);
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

/* ── Stránky podle šablony ───────────────────────────────────────────── */

export type StavNovejStranky = {
  error?: string;
  chyby?: Record<string, string>;
};

/*
  Vytvoří novou stránku podle šablony.

  Vzniká skrytá a s předvyplněným konceptem, aby se na webu nikdy
  neobjevila rozdělaná — klient ji nejdřív dopíše a pak publikuje.
  Adresa se skládá z prefixu šablony a části, kterou zadal; tvar i
  jedinečnost se hlídají tady, ne až chybou z databáze.
*/
export async function vytvorStranku(
  _prev: StavNovejStranky,
  formData: FormData,
): Promise<StavNovejStranky> {
  const user = await requireUser();

  const nazov = String(formData.get("nazov") ?? "").trim();
  const adresa = String(formData.get("adresa") ?? "").trim();
  const sablona = String(formData.get("sablona") ?? "");

  const chyby: Record<string, string> = {};
  if (nazov.length < 2) chyby.nazov = "Zadejte název stránky (alespoň 2 znaky).";
  if (nazov.length > 120) chyby.nazov = "Název je příliš dlouhý.";
  if (!SLUG_VZOR.test(adresa)) {
    chyby.adresa =
      "Adresa smí obsahovat jen malá písmena bez háčků, číslice a spojovníky — například nocni-jizdy-praha.";
  }
  if (!jeSablona(sablona)) chyby.sablona = "Vyberte šablonu.";
  if (Object.keys(chyby).length > 0) return { chyby };
  if (!jeSablona(sablona)) return { chyby };

  const slug = `${SABLONY[sablona].prefix}${adresa}`;
  const db = await createClient();

  // Jedinečnost — včetně smazaných stránek, adresa v databázi je jedinečná.
  const { data: obsadene } = await db
    .from("pages")
    .select("id, deleted_at")
    .eq("slug", slug)
    .maybeSingle();
  if (obsadene) {
    return {
      chyby: {
        adresa: (obsadene as { deleted_at: string | null }).deleted_at
          ? "Tuhle adresu měla dřív smazaná stránka. Zvolte jinou."
          : "Tuhle adresu už používá jiná stránka. Zvolte jinou.",
      },
    };
  }

  const { data: posledna } = await db
    .from("pages")
    .select("sort_order")
    .eq("template", sablona)
    .is("deleted_at", null)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const bloky = SABLONY[sablona].predvolene(nazov);
  const { data: nova, error } = await db
    .from("pages")
    .insert({
      slug,
      title: nazov,
      template: sablona,
      is_system: false,
      is_published: false,
      blocks: bloky,
      draft: { blocks: bloky },
      sort_order: ((posledna?.sort_order as number | undefined) ?? 0) + 1,
      updated_by: user.id,
    })
    .select("id")
    .single();

  if (error || !nova) return { error: error?.message ?? "Stránku se nepodařilo vytvořit." };

  await db.from("audit_log").insert({
    user_id: user.id,
    entity: "pages",
    entity_id: nova.id,
    action: "vytvoreni",
    changes: { slug, template: sablona },
  });

  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
  redirect(`/admin/stranky/${slug}`);
}

/** Skryje stránku z webu, nebo ji zase ukáže. Nic se nemaže. */
export async function prepniViditelnostStranky(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const viditelne = formData.get("viditelne") === "1";
  if (!id || !jeEditovatelnaStranka(slug)) return;

  await nastavViditelnost("pages", id, viditelne);
  revalidatePath(`/admin/stranky/${slug}`);
  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
}

/*
  Smazání je měkké a systémové stránky odmítne sám `zmaz`. Po smazání
  se vracíme na seznam — stránka, na které jsme byli, už neexistuje.
*/
export async function zmazStranku(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  const slug = String(formData.get("slug") ?? "");
  if (!id || !jeEditovatelnaStranka(slug)) return;

  const r = await zmaz("pages", id);
  if (!r.ok) return;

  revalidatePath("/admin/stranky");
  revalidatePath("/admin");
  redirect("/admin/stranky");
}
