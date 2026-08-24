import "server-only";
import { createClient } from "@/lib/supabase/server";

/*
  Športy pre admin.

  Štruktúra na webe je trojúrovňová a editor ju musí zachovať:
    šport            → Brusleni, Koloběžky, …
      cíle kurzu     → farebné štítky nad výberom
      typ kurzu      → Kroužky, Individuální výuka, …
        lokalita     → konkrétny termín, cena a odkaz na přihlášku

  Lokalita je to jediné, čo klient reálne mení každú sezónu — preto je
  v editore najviditeľnejšia.
*/
export type AdminLokalita = {
  id: string;
  location: string;
  schedule: string;
  description: string;
  registrationUrl: string | null;
  moreInfoUrl: string | null;
  moreInfoLabel: string | null;
  sortOrder: number;
  isPublished: boolean;
  maKoncept: boolean;
  zobrazene: {
    location: string;
    schedule: string;
    description: string;
    registrationUrl: string | null;
    moreInfoUrl: string | null;
    moreInfoLabel: string | null;
  };
};

export type AdminTypKurzu = {
  id: string;
  label: string;
  /** Základní popis typu kurzu — na webu stojí mezi záložkami a lokalitami. */
  description: string;
  sortOrder: number;
  isPublished: boolean;
  maKoncept: boolean;
  zobrazenyLabel: string;
  lokality: AdminLokalita[];
};

export type AdminCiel = {
  id: string;
  label: string;
  tone: string;
  sortOrder: number;
  maKoncept: boolean;
  zobrazenyLabel: string;
};

export type AdminSport = {
  id: string;
  slug: string;
  label: string;
  stripLabel: string | null;
  iconPath: string;
  sortOrder: number;
  isActive: boolean;
  isSystem: boolean;
  maKoncept: boolean;
  zobrazene: { label: string; stripLabel: string | null };
  /** Počty pre prehľad v zozname. */
  pocetTypov: number;
  pocetLokalit: number;
  rozpracovane: number;
};

export type AdminSportDetail = AdminSport & {
  detail: {
    id: string;
    pillLabel: string;
    title: string;
    description: string;
    posterMediaId: string | null;
    posterUrl: string | null;
    videoYoutubeId: string | null;
    maKoncept: boolean;
    zobrazene: {
      pillLabel: string;
      title: string;
      description: string;
      videoYoutubeId: string | null;
    };
  } | null;
  ciele: AdminCiel[];
  typy: AdminTypKurzu[];
};

type Draft = Record<string, unknown> | null;

function maDraft(d: Draft) {
  return d !== null && Object.keys(d).length > 0;
}

/** Hodnota z konceptu, ak existuje, inak publikovaná. */
function zKonceptu<T>(d: Draft, kluc: string, zaloha: T): T {
  if (d && kluc in d) return d[kluc] as T;
  return zaloha;
}

export async function getAdminSports(): Promise<AdminSport[]> {
  const db = await createClient();

  const { data, error } = await db
    .from("sports")
    .select(
      `id, slug, label, strip_label, icon_path, sort_order, is_active, is_system, draft,
       sport_services ( id, is_published, draft, deleted_at,
         service_entries ( id, is_published, draft, deleted_at ) )`,
    )
    .is("deleted_at", null)
    .order("sort_order");

  if (error) throw new Error(`getAdminSports: ${error.message}`);

  type Riadok = {
    id: string;
    slug: string;
    label: string;
    strip_label: string | null;
    icon_path: string;
    sort_order: number;
    is_active: boolean;
    is_system: boolean;
    draft: Draft;
    sport_services: {
      id: string;
      is_published: boolean;
      draft: Draft;
      deleted_at: string | null;
      service_entries: {
        id: string;
        is_published: boolean;
        draft: Draft;
        deleted_at: string | null;
      }[];
    }[];
  };

  return (data as unknown as Riadok[]).map((r) => {
    const typy = r.sport_services.filter((s) => !s.deleted_at);
    const lokality = typy.flatMap((s) =>
      s.service_entries.filter((e) => !e.deleted_at),
    );

    const rozpracovane =
      (maDraft(r.draft) ? 1 : 0) +
      typy.filter((s) => maDraft(s.draft) || !s.is_published).length +
      lokality.filter((e) => maDraft(e.draft) || !e.is_published).length;

    return {
      id: r.id,
      slug: r.slug,
      label: r.label,
      stripLabel: r.strip_label,
      iconPath: r.icon_path,
      sortOrder: r.sort_order,
      isActive: r.is_active,
      isSystem: r.is_system,
      maKoncept: maDraft(r.draft),
      zobrazene: {
        label: zKonceptu(r.draft, "label", r.label),
        stripLabel: zKonceptu(r.draft, "strip_label", r.strip_label),
      },
      pocetTypov: typy.length,
      pocetLokalit: lokality.length,
      rozpracovane,
    };
  });
}

export async function getAdminSport(
  slug: string,
): Promise<AdminSportDetail | null> {
  const db = await createClient();

  const { data, error } = await db
    .from("sports")
    .select(
      `id, slug, label, strip_label, icon_path, sort_order, is_active, is_system, draft,
       sport_details ( id, pill_label, title, description, poster_media_id, video_youtube_id, draft,
         media ( public_url ) ),
       sport_topics ( id, label, tone, sort_order, draft, deleted_at ),
       sport_services ( id, label, description, sort_order, is_published, draft, deleted_at,
         service_entries ( id, location, schedule, description, registration_url,
           more_info_url, more_info_label, sort_order, is_published, draft, deleted_at ) )`,
    )
    .eq("slug", slug)
    .is("deleted_at", null)
    .maybeSingle();

  if (error) throw new Error(`getAdminSport: ${error.message}`);
  if (!data) return null;

  const r = data as unknown as {
    id: string;
    slug: string;
    label: string;
    strip_label: string | null;
    icon_path: string;
    sort_order: number;
    is_active: boolean;
    is_system: boolean;
    draft: Draft;
    sport_details: {
      id: string;
      pill_label: string;
      title: string;
      description: string;
      poster_media_id: string | null;
      video_youtube_id: string | null;
      draft: Draft;
      media: { public_url: string } | null;
    } | null;
    sport_topics: {
      id: string;
      label: string;
      tone: string;
      sort_order: number;
      draft: Draft;
      deleted_at: string | null;
    }[];
    sport_services: {
      id: string;
      label: string;
      description: string;
      sort_order: number;
      is_published: boolean;
      draft: Draft;
      deleted_at: string | null;
      service_entries: {
        id: string;
        location: string;
        schedule: string;
        description: string;
        registration_url: string | null;
        more_info_url: string | null;
        more_info_label: string | null;
        sort_order: number;
        is_published: boolean;
        draft: Draft;
        deleted_at: string | null;
      }[];
    }[];
  };

  const d = r.sport_details;

  const typy: AdminTypKurzu[] = r.sport_services
    .filter((s) => !s.deleted_at)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => ({
      id: s.id,
      label: s.label,
      description: zKonceptu(s.draft, "description", s.description ?? ""),
      sortOrder: s.sort_order,
      isPublished: s.is_published,
      maKoncept: maDraft(s.draft),
      zobrazenyLabel: zKonceptu(s.draft, "label", s.label),
      lokality: s.service_entries
        .filter((e) => !e.deleted_at)
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((e) => ({
          id: e.id,
          location: e.location,
          schedule: e.schedule,
          description: e.description,
          registrationUrl: e.registration_url,
          moreInfoUrl: e.more_info_url,
          moreInfoLabel: e.more_info_label,
          sortOrder: e.sort_order,
          isPublished: e.is_published,
          maKoncept: maDraft(e.draft),
          zobrazene: {
            location: zKonceptu(e.draft, "location", e.location),
            schedule: zKonceptu(e.draft, "schedule", e.schedule),
            description: zKonceptu(e.draft, "description", e.description),
            registrationUrl: zKonceptu(
              e.draft,
              "registration_url",
              e.registration_url,
            ),
            moreInfoUrl: zKonceptu(e.draft, "more_info_url", e.more_info_url),
            moreInfoLabel: zKonceptu(
              e.draft,
              "more_info_label",
              e.more_info_label,
            ),
          },
        })),
    }));

  const pocetLokalit = typy.reduce((a, t) => a + t.lokality.length, 0);

  return {
    id: r.id,
    slug: r.slug,
    label: r.label,
    stripLabel: r.strip_label,
    iconPath: r.icon_path,
    sortOrder: r.sort_order,
    isActive: r.is_active,
    isSystem: r.is_system,
    maKoncept: maDraft(r.draft),
    zobrazene: {
      label: zKonceptu(r.draft, "label", r.label),
      stripLabel: zKonceptu(r.draft, "strip_label", r.strip_label),
    },
    pocetTypov: typy.length,
    pocetLokalit,
    rozpracovane: 0,
    detail: d
      ? {
          id: d.id,
          pillLabel: d.pill_label,
          title: d.title,
          description: d.description,
          posterMediaId: d.poster_media_id,
          posterUrl: d.media?.public_url ?? null,
          videoYoutubeId: d.video_youtube_id,
          maKoncept: maDraft(d.draft),
          zobrazene: {
            pillLabel: zKonceptu(d.draft, "pill_label", d.pill_label),
            title: zKonceptu(d.draft, "title", d.title),
            description: zKonceptu(d.draft, "description", d.description),
            videoYoutubeId: zKonceptu(
              d.draft,
              "video_youtube_id",
              d.video_youtube_id,
            ),
          },
        }
      : null,
    ciele: r.sport_topics
      .filter((t) => !t.deleted_at)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((t) => ({
        id: t.id,
        label: t.label,
        tone: t.tone,
        sortOrder: t.sort_order,
        maKoncept: maDraft(t.draft),
        zobrazenyLabel: zKonceptu(t.draft, "label", t.label),
      })),
    typy,
  };
}
