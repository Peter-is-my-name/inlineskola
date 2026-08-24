import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";

/*
  Přehled sekce „Dále nabízíme".

  Karty na rozcestníku si berou nadpis a krátký popis přímo ze stránek,
  na které vedou. Kdyby se texty psaly zvlášť, rozešly by se: klient by
  upravil stránku, rozcestník by dál ukazoval loňské znění a nikdo by si
  toho nevšiml. Takhle je co upravit jen na jednom místě.
*/
export type DalsiSluzba = {
  slug: string;
  cesta: string;
  nazev: string;
  popis: string;
};

/** Pořadí je stejné jako v nabídce v hlavičce. */
const SLUZBY = [
  "dale-nabizime/bruslirna",
  "dale-nabizime/darkove-poukazky",
  "dale-nabizime/firemni-akce",
  "dale-nabizime/pro-skolky-a-skoly",
  "dale-nabizime/nocni-jizdy",
  "dale-nabizime/narozeninove-oslavy",
] as const;

export async function getDalsiSluzby(): Promise<DalsiSluzba[]> {
  "use cache";
  cacheTag(TAGS.pages);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("pages")
    .select("slug, title, blocks")
    .in("slug", SLUZBY as unknown as string[])
    .is("deleted_at", null)
    .eq("is_published", true);

  if (error) throw new Error(`getDalsiSluzby: ${error.message}`);

  const podleSlugu = new Map(
    ((data ?? []) as unknown as {
      slug: string;
      title: string;
      blocks: Record<string, unknown> | null;
    }[]).map((r) => [r.slug, r]),
  );

  // Pořadí drží seznam výš, ne to, jak řádky přišly z databáze.
  return SLUZBY.map((slug) => {
    const r = podleSlugu.get(slug);
    const b = (r?.blocks ?? {}) as Record<string, unknown>;
    const text = (k: string) => (typeof b[k] === "string" ? (b[k] as string) : "");
    return {
      slug,
      cesta: `/${slug}`,
      nazev: text("heading") || r?.title || "",
      /*
        Popis pro vyhledávače je psaný jako krátké shrnutí — přesně to,
        co se hodí na kartu. Úvodní odstavec je na kartu moc dlouhý.
      */
      popis: text("meta_description") || text("lead"),
    };
  }).filter((s) => s.nazev);
}
