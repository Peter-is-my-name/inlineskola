import "server-only";
import { createClient } from "@/lib/supabase/server";

/*
  História zmien.

  Slúži na dve veci: klient si vie overiť, čo sa kedy zmenilo, a vie sa
  vrátiť k predchádzajúcej verzii, keď niečo prepíše omylom.
*/
export const NAZVY_ENTIT: Record<string, string> = {
  sports: "Sport",
  sport_details: "Úvodní blok sportu",
  sport_topics: "Cíl kurzu",
  sport_services: "Typ kurzu",
  service_entries: "Lokalita kurzu",
  camp_categories: "Zaměření tábora",
  camp_locations: "Termín tábora",
  page_cards: "Karta na stránce",
  camp_schedule_items: "Bod programu",
  camp_price_items: "Položka ceny",
  camp_why_cards: "Karta Proč k nám",
  testimonials: "Reference",
  gallery_categories: "Kategorie galerie",
  gallery_albums: "Album",
  team_members: "Člen týmu",
  pages: "Stránka",
  media: "Obrázek",
  settings: "Nastavení",
  profiles: "Účet",
};

export const NAZVY_AKCII: Record<string, string> = {
  koncept: "uložil koncept",
  publikace: "zveřejnil",
  "zahozeni-konceptu": "zahodil koncept",
  smazani: "smazal",
  vytvoreni: "vytvořil",
  zobrazeni: "zobrazil na webu",
  skryti: "skryl z webu",
  "zmena-poradi": "změnil pořadí",
  uprava: "upravil",
  "zmena-hesla": "změnil heslo",
  obnoveni: "vrátil starší verzi",
};

export type ZaznamHistorie = {
  id: string;
  entita: string;
  entitaNazov: string;
  akcia: string;
  akciaNazov: string;
  popis: string | null;
  autor: string | null;
  kedy: string;
};

export async function getHistoriu(limit = 60): Promise<ZaznamHistorie[]> {
  const db = await createClient();
  const { data } = await db
    .from("audit_log")
    .select("id, entity, entity_id, action, changes, created_at, profiles ( full_name )")
    .order("created_at", { ascending: false })
    .limit(limit);

  type Riadok = {
    id: string;
    entity: string;
    action: string;
    changes: Record<string, unknown> | null;
    created_at: string;
    profiles: { full_name: string | null } | null;
  };

  return ((data ?? []) as unknown as Riadok[]).map((r) => ({
    id: r.id,
    entita: r.entity,
    entitaNazov: NAZVY_ENTIT[r.entity] ?? r.entity,
    akcia: r.action,
    akciaNazov: NAZVY_AKCII[r.action] ?? r.action,
    popis: popisZmeny(r.changes),
    autor: r.profiles?.full_name ?? null,
    kedy: r.created_at,
  }));
}

/** Prvá zmenená hodnota — stačí na to, aby klient poznal, o čo šlo. */
function popisZmeny(changes: Record<string, unknown> | null): string | null {
  if (!changes) return null;
  const zaznamy = Object.entries(changes);
  if (zaznamy.length === 0) return null;

  const [kluc, hodnota] = zaznamy[0];
  if (typeof hodnota !== "string") return kluc;

  const skratene =
    hodnota.length > 70 ? `${hodnota.slice(0, 70).trimEnd()}…` : hodnota;
  return zaznamy.length > 1
    ? `${skratene} (a ${zaznamy.length - 1} další)`
    : skratene;
}

export type StarsiaVerzia = {
  id: string;
  entita: string;
  entitaNazov: string;
  entitaId: string;
  nazov: string;
  kedy: string;
};

/*
  Zoznam verzií, ku ktorým sa dá vrátiť.

  Ukladajú sa pri publikovaní, takže každý záznam je stav, ktorý bol
  naozaj na webe.
*/
export async function getVerzie(limit = 40): Promise<StarsiaVerzia[]> {
  const db = await createClient();
  const { data } = await db
    .from("content_versions")
    .select("id, entity, entity_id, snapshot, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  type Riadok = {
    id: string;
    entity: string;
    entity_id: string;
    snapshot: Record<string, unknown>;
    created_at: string;
  };

  return ((data ?? []) as unknown as Riadok[]).map((r) => ({
    id: r.id,
    entita: r.entity,
    entitaNazov: NAZVY_ENTIT[r.entity] ?? r.entity,
    entitaId: r.entity_id,
    nazov: nazovZoSnapshotu(r.snapshot),
    kedy: r.created_at,
  }));
}

/** Ľudské pomenovanie záznamu — každá tabuľka ho má v inom stĺpci. */
function nazovZoSnapshotu(snapshot: Record<string, unknown>): string {
  /*
    `slug` je až na konci, ale u stránek bývá jediný, co snapshot má —
    bez něj by v seznamu stálo „(bez názvu)" a klient by netušil, kterou
    stránku vrací.
  */
  for (const kluc of [
    "name",
    "label",
    "title",
    "location",
    "author",
    "text",
    "slug",
  ]) {
    const v = snapshot[kluc];
    if (typeof v === "string" && v.trim()) {
      return v.length > 60 ? `${v.slice(0, 60).trimEnd()}…` : v;
    }
  }
  return "(bez názvu)";
}
