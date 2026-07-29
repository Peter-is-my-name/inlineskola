import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";
import type { TeamMember } from "./types";

/** Vedenie a inštruktori, zoradení podľa poradia nastaveného v admine. */
export async function getTeam(): Promise<{
  leadership: TeamMember[];
  instructors: TeamMember[];
}> {
  "use cache";
  cacheTag(TAGS.team);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("team_members")
    .select("member_type, name, bio, sort_order, media ( public_url )")
    .order("sort_order");

  if (error) throw new Error(`getTeam: ${error.message}`);

  const rows = (data ?? []) as unknown as {
    member_type: "leadership" | "instructor";
    name: string;
    bio: string | null;
    sort_order: number;
    media: { public_url: string } | null;
  }[];

  const map = (type: "leadership" | "instructor"): TeamMember[] =>
    rows
      .filter((r) => r.member_type === type)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((r) => ({
        name: r.name,
        photo: r.media?.public_url ?? "",
        bio: r.bio ?? undefined,
      }));

  return { leadership: map("leadership"), instructors: map("instructor") };
}
