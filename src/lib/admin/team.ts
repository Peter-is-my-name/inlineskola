import "server-only";
import { createClient } from "@/lib/supabase/server";

/*
  Načítanie tímu pre admin.

  Na rozdiel od verejnej query (`src/lib/content/team.ts`) tu NIE JE cache
  a vracia sa aj rozpracovaný stav — admin musí vidieť, čo ešte nie je
  publikované.
*/
export type AdminTeamMember = {
  id: string;
  memberType: "leadership" | "instructor";
  name: string;
  bio: string | null;
  photoMediaId: string | null;
  photoUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
  /** Má čakajúce zmeny? */
  maKoncept: boolean;
  /** Hodnoty vrátane rozpracovaných zmien — to vidí používateľ v admine. */
  zobrazene: { name: string; bio: string | null };
};

type Riadok = {
  id: string;
  member_type: "leadership" | "instructor";
  name: string;
  bio: string | null;
  photo_media_id: string | null;
  sort_order: number;
  is_published: boolean;
  draft: Record<string, unknown> | null;
  media: { public_url: string } | null;
};

function priprav(r: Riadok): AdminTeamMember {
  const draft = r.draft ?? {};
  const maKoncept = Object.keys(draft).length > 0;
  return {
    id: r.id,
    memberType: r.member_type,
    name: r.name,
    bio: r.bio,
    photoMediaId: r.photo_media_id,
    photoUrl: r.media?.public_url ?? null,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
    maKoncept,
    zobrazene: {
      name: (draft.name as string) ?? r.name,
      bio: (draft.bio as string | null) ?? r.bio,
    },
  };
}

export async function getAdminTeam() {
  const db = await createClient();
  const { data, error } = await db
    .from("team_members")
    .select(
      "id, member_type, name, bio, photo_media_id, sort_order, is_published, draft, media ( public_url )",
    )
    .is("deleted_at", null)
    .order("sort_order");

  if (error) throw new Error(`getAdminTeam: ${error.message}`);

  const vsetci = (data as unknown as Riadok[]).map(priprav);
  return {
    vedenie: vsetci.filter((m) => m.memberType === "leadership"),
    instruktori: vsetci.filter((m) => m.memberType === "instructor"),
  };
}

export async function getAdminTeamMember(
  id: string,
): Promise<AdminTeamMember | null> {
  const db = await createClient();
  const { data } = await db
    .from("team_members")
    .select(
      "id, member_type, name, bio, photo_media_id, sort_order, is_published, draft, media ( public_url )",
    )
    .eq("id", id)
    .is("deleted_at", null)
    .maybeSingle();

  return data ? priprav(data as unknown as Riadok) : null;
}
