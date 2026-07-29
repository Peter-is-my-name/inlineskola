import "server-only";
import { createClient } from "@/lib/supabase/server";

/*
  Štatistiky pre prehľad v admine.

  Zámerne BEZ `use cache` — admin musí vidieť aktuálny stav vrátane
  rozpracovaných zmien. Používa prihláseného klienta, takže RLS pustí
  aj nepublikovaný obsah.
*/

/*
  Jediná tabuľka bez mäkkého mazania — detail športu žije a zaniká
  spolu so športom, takže vlastný `deleted_at` nepotrebuje.
*/
const BEZ_MAZANIA = new Set(["sport_details"]);

/** Tabuľky, v ktorých môžu vzniknúť rozpracované zmeny. */
const DRAFTABLE = [
  "sports",
  "sport_details",
  "sport_topics",
  "sport_services",
  "service_entries",
  "camp_categories",
  "camp_locations",
  "camp_schedule_items",
  "camp_price_items",
  "camp_why_cards",
  "testimonials",
  "gallery_categories",
  "gallery_albums",
  "team_members",
  "pages",
] as const;

export type SectionCount = {
  key: string;
  label: string;
  count: number;
  href: string;
  icon: string;
  /** Farba dlaždice — nadväzuje na farebné rozlíšenie sekcií na webe. */
  tint: string;
};

export async function getAdminOverview() {
  const db = await createClient();

  // Zmazané záznamy sa nesmú počítať — inak by v paneli navždy visel
  // údaj o niečom, čo klient práve odstránil.
  const countOf = async (table: string) => {
    let q = db.from(table).select("*", { count: "exact", head: true });
    if (!BEZ_MAZANIA.has(table)) q = q.is("deleted_at", null);
    const { count } = await q;
    return count ?? 0;
  };

  const [
    sports,
    serviceEntries,
    campLocations,
    galleryAlbums,
    teamMembers,
    media,
  ] = await Promise.all([
    countOf("sports"),
    countOf("service_entries"),
    countOf("camp_locations"),
    countOf("gallery_albums"),
    countOf("team_members"),
    countOf("media"),
  ]);

  // Rozpracované = má čakajúce zmeny (draft) alebo ešte nikdy nebolo publikované
  const draftCounts = await Promise.all(
    DRAFTABLE.map(async (t) => {
      let q = db
        .from(t)
        .select("*", { count: "exact", head: true })
        .or("draft.not.is.null,is_published.eq.false");
      if (!BEZ_MAZANIA.has(t)) q = q.is("deleted_at", null);
      const { count } = await q;
      return count ?? 0;
    }),
  );
  const unpublished = draftCounts.reduce((a, b) => a + b, 0);

  const sections: SectionCount[] = [
    {
      key: "sporty",
      label: "Sporty a kurzy",
      count: serviceEntries,
      href: "/admin/sporty",
      icon: "/illustrations/brusleni.svg",
      tint: "bg-brand-yellow",
    },
    {
      key: "tabory",
      label: "Příměstské tábory",
      count: campLocations,
      href: "/admin/tabory",
      icon: "/illustrations/orange-tent.svg",
      tint: "bg-cat-blue",
    },
    {
      key: "galerie",
      label: "Fotogalerie",
      count: galleryAlbums,
      href: "/admin/galerie",
      icon: "/illustrations/paddleboardy.svg",
      tint: "bg-cat-lilac",
    },
    {
      key: "tym",
      label: "Náš tým",
      count: teamMembers,
      href: "/admin/tym",
      icon: "/illustrations/cyklistika.svg",
      tint: "bg-cat-mint",
    },
  ];

  return { sports, media, unpublished, sections };
}

export type RecentChange = {
  id: string;
  entity: string;
  action: string;
  createdAt: string;
  author: string | null;
};

export async function getRecentChanges(limit = 6): Promise<RecentChange[]> {
  const db = await createClient();
  const { data } = await db
    .from("audit_log")
    .select("id, entity, action, created_at, profiles ( full_name )")
    .order("created_at", { ascending: false })
    .limit(limit);

  return (data ?? []).map((r) => {
    const row = r as unknown as {
      id: string;
      entity: string;
      action: string;
      created_at: string;
      profiles: { full_name: string | null } | null;
    };
    return {
      id: row.id,
      entity: row.entity,
      action: row.action,
      createdAt: row.created_at,
      author: row.profiles?.full_name ?? null,
    };
  });
}
