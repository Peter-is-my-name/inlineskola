import "server-only";
import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser, type AdminUser } from "@/lib/auth/dal";
import { TAGS } from "@/lib/content/tags";

/*
  Generická mechanika draft → publikovanie.

  Model (viď migráciu 0001):
    typované stĺpce = aktuálne PUBLIKOVANÉ hodnoty, ktoré číta verejný web
    draft jsonb     = rozpracované zmeny (NULL = nič nečaká)
    is_published    = bol riadok už niekedy publikovaný?

  Uloženie teda NIKDY nezasiahne web — zapíše sa len do `draft`.
  Publikovanie prenesie draft do stĺpcov, uloží snapshot pre návrat späť
  a zneplatní cache tag, takže sa web obnoví bez redeploya.

  Zneplatňuje sa cez updateTag, NIE revalidateTag(tag, "max") — to druhé
  servíruje starú verziu ešte jednému návštevníkovi (stale-while-revalidate)
  a klient potom nevidí svoju vlastnú zmenu. Podrobne v lib/content/tags.ts.

  BEZPEČNOSŤ: názvy tabuliek nikdy neprichádzajú od klienta ako voľný text —
  chodia cez tento zoznam. Inak by sa dalo zapisovať kamkoľvek.
*/
export const EDITOVATELNE = {
  team_members: { tag: TAGS.team, nazov: "Člen týmu", cesta: "/admin/tym" },
  sports: { tag: TAGS.sports, nazov: "Sport", cesta: "/admin/sporty" },
  sport_details: { tag: TAGS.sports, nazov: "Detail sportu", cesta: "/admin/sporty" },
  sport_topics: { tag: TAGS.sports, nazov: "Cíl kurzu", cesta: "/admin/sporty" },
  sport_services: { tag: TAGS.sports, nazov: "Typ kurzu", cesta: "/admin/sporty" },
  service_entries: { tag: TAGS.sports, nazov: "Lokalita kurzu", cesta: "/admin/sporty" },
  camp_categories: { tag: TAGS.camps, nazov: "Zaměření tábora", cesta: "/admin/tabory" },
  camp_locations: { tag: TAGS.camps, nazov: "Lokalita tábora", cesta: "/admin/tabory" },
  camp_schedule_items: { tag: TAGS.camps, nazov: "Bod programu", cesta: "/admin/tabory" },
  camp_price_items: { tag: TAGS.camps, nazov: "Položka ceny", cesta: "/admin/tabory" },
  camp_why_cards: { tag: TAGS.camps, nazov: "Karta Proč", cesta: "/admin/tabory" },
  testimonials: { tag: TAGS.camps, nazov: "Reference", cesta: "/admin/tabory" },
  gallery_categories: { tag: TAGS.gallery, nazov: "Kategorie galerie", cesta: "/admin/galerie" },
  gallery_albums: { tag: TAGS.gallery, nazov: "Album", cesta: "/admin/galerie" },
  pages: { tag: TAGS.pages, nazov: "Stránka", cesta: "/admin/stranky" },
  page_cards: { tag: TAGS.pages, nazov: "Karta na stránce", cesta: "/admin/stranky" },
} as const;

export type EditovatelnaTabulka = keyof typeof EDITOVATELNE;

/** Stĺpce, ktoré sa nikdy nesmú prepísať cez draft. */
const CHRANENE_STLPCE = new Set([
  "id",
  "draft",
  "is_published",
  "is_system",
  "created_at",
  "updated_at",
  "updated_by",
  "deleted_at",
]);

function ocistiZmeny(zmeny: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(zmeny).filter(([k]) => !CHRANENE_STLPCE.has(k)),
  );
}

async function zapisAudit(
  user: AdminUser,
  entity: string,
  entityId: string | null,
  action: string,
  changes?: unknown,
) {
  const db = await createClient();
  await db.from("audit_log").insert({
    user_id: user.id,
    entity,
    entity_id: entityId,
    action,
    changes: changes ?? null,
  });
}

/**
 * Uloží rozpracované zmeny do `draft`. Web sa NEZMENÍ.
 * Ak sa hodnoty rovnajú publikovaným, draft sa zmaže — nemá zmysel
 * hlásiť „rozpracované", keď používateľ vrátil pôvodný stav.
 */
export async function ulozKoncept(
  tabulka: EditovatelnaTabulka,
  id: string,
  zmeny: Record<string, unknown>,
) {
  const user = await requireUser();
  const db = await createClient();
  const cisteZmeny = ocistiZmeny(zmeny);

  const { data: riadok, error: chybaCitania } = await db
    .from(tabulka)
    .select("*")
    .eq("id", id)
    .single();

  if (chybaCitania || !riadok) {
    return { ok: false as const, error: "Záznam se nepodařilo načíst." };
  }

  const zdroj = riadok as Record<string, unknown>;

  // Ponechať len to, čo sa naozaj líši od publikovaného stavu
  const rozdiely = Object.fromEntries(
    Object.entries(cisteZmeny).filter(
      ([k, v]) => JSON.stringify(zdroj[k]) !== JSON.stringify(v),
    ),
  );

  const maZmeny = Object.keys(rozdiely).length > 0;

  const { error } = await db
    .from(tabulka)
    .update({ draft: maZmeny ? rozdiely : null, updated_by: user.id })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  await zapisAudit(user, tabulka, id, "koncept", rozdiely);
  return { ok: true as const, maZmeny };
}

/**
 * Prenesie draft do publikovaných stĺpcov a obnoví web.
 * Pred zápisom uloží snapshot pôvodného stavu, aby sa dalo vrátiť späť.
 */
export async function publikuj(tabulka: EditovatelnaTabulka, id: string) {
  const user = await requireUser();
  const db = await createClient();

  const { data: riadok, error: chybaCitania } = await db
    .from(tabulka)
    .select("*")
    .eq("id", id)
    .single();

  if (chybaCitania || !riadok) {
    return { ok: false as const, error: "Záznam se nepodařilo načíst." };
  }

  const zdroj = riadok as Record<string, unknown>;
  const draft = (zdroj.draft ?? {}) as Record<string, unknown>;
  const uzPublikovane = zdroj.is_published === true;

  if (Object.keys(draft).length === 0 && uzPublikovane) {
    return { ok: true as const, ziadneZmeny: true };
  }

  // Snapshot pred zmenou — bez neho by sa nedalo vrátiť späť
  const snapshot = { ...zdroj };
  delete snapshot.draft;

  await db.from("content_versions").insert({
    entity: tabulka,
    entity_id: id,
    snapshot,
    created_by: user.id,
  });

  const { error } = await db
    .from(tabulka)
    .update({
      ...ocistiZmeny(draft),
      draft: null,
      is_published: true,
      updated_by: user.id,
    })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  await zapisAudit(user, tabulka, id, "publikace", draft);
  updateTag(EDITOVATELNE[tabulka].tag);

  return { ok: true as const };
}

/** Zahodí rozpracované zmeny a vráti sa k publikovanej verzii. */
export async function zahodKoncept(tabulka: EditovatelnaTabulka, id: string) {
  const user = await requireUser();
  const db = await createClient();

  const { error } = await db
    .from(tabulka)
    .update({ draft: null, updated_by: user.id })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  await zapisAudit(user, tabulka, id, "zahozeni-konceptu");
  return { ok: true as const };
}

/**
 * Skryje alebo zobrazí položku na webe bez toho, aby sa čokoľvek mazalo.
 * Klient tak vie napr. dočasne stiahnuť inštruktora, ktorý je na materskej,
 * a neskôr ho vrátiť aj s textom a fotkou.
 */
export async function nastavViditelnost(
  tabulka: EditovatelnaTabulka,
  id: string,
  viditelne: boolean,
) {
  const user = await requireUser();
  const db = await createClient();

  const { error } = await db
    .from(tabulka)
    .update({ is_published: viditelne, updated_by: user.id })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  await zapisAudit(user, tabulka, id, viditelne ? "zobrazeni" : "skryti");
  updateTag(EDITOVATELNE[tabulka].tag);
  return { ok: true as const };
}

/**
 * Vytvorí novú položku. Vzniká skrytá (`is_published = false`), aby sa
 * rozrobený záznam nikdy neobjavil na webe skôr, než je hotový.
 */
export async function vytvor(
  tabulka: EditovatelnaTabulka,
  hodnoty: Record<string, unknown>,
) {
  const user = await requireUser();
  const db = await createClient();

  const { data, error } = await db
    .from(tabulka)
    .insert({ ...ocistiZmeny(hodnoty), is_published: false, updated_by: user.id })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false as const, error: error?.message ?? "Nepodařilo se vytvořit." };
  }

  await zapisAudit(user, tabulka, data.id, "vytvoreni", hodnoty);
  return { ok: true as const, id: data.id as string };
}

/** Mäkké zmazanie — nič sa fyzicky nestráca, dá sa vrátiť. */
export async function zmaz(tabulka: EditovatelnaTabulka, id: string) {
  const user = await requireUser();
  const db = await createClient();

  const { data: riadok } = await db
    .from(tabulka)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  const zdroj = riadok as Record<string, unknown> | null;

  if (zdroj && zdroj.is_system === true) {
    return {
      ok: false as const,
      error: "Tuto položku nelze smazat — je součástí struktury webu.",
    };
  }

  const { error } = await db
    .from(tabulka)
    .update({ deleted_at: new Date().toISOString(), updated_by: user.id })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  await zapisAudit(user, tabulka, id, "smazani");
  updateTag(EDITOVATELNE[tabulka].tag);
  return { ok: true as const };
}

/** Zmení poradie položiek naraz (drag & drop). */
export async function zmenPoradie(
  tabulka: EditovatelnaTabulka,
  poradie: string[],
) {
  const user = await requireUser();
  const db = await createClient();

  const vysledky = await Promise.all(
    poradie.map((id, index) =>
      db
        .from(tabulka)
        .update({ sort_order: index, updated_by: user.id })
        .eq("id", id),
    ),
  );

  const chyba = vysledky.find((v) => v.error);
  if (chyba?.error) return { ok: false as const, error: chyba.error.message };

  await zapisAudit(user, tabulka, null, "zmena-poradi", { poradie });
  updateTag(EDITOVATELNE[tabulka].tag);
  return { ok: true as const };
}
