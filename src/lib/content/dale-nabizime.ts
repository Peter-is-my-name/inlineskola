import "server-only";
import { cacheTag, cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { TAGS } from "./tags";

/*
  Sekce „Dále nabízíme".

  Stránky sekce jsou instance šablony `nabidka` v tabulce `pages` —
  šest původních i ty, které si klient vytvoří v administraci. Nabídka
  v hlavičce, rozcestník i mapa webu se skládají odsud, takže nová
  stránka se po publikování objeví všude sama a nikdo nemusí sahat do
  kódu.

  Karty na rozcestníku si berou nadpis a krátký popis přímo ze stránky,
  na kterou vedou — jinak by se texty časem rozešly.
*/
export type DalsiSluzba = {
  /** Celý slug v tabulce, např. dale-nabizime/bruslirna */
  slug: string;
  /** Poslední část adresy, např. bruslirna */
  kratkySlug: string;
  cesta: string;
  nazev: string;
  popis: string;
  /** Emoji zvolené v administraci; prázdné = obecná ikona */
  ikona: string;
};

export const PREFIX = "dale-nabizime/";

export async function getDalsiSluzby(): Promise<DalsiSluzba[]> {
  "use cache";
  cacheTag(TAGS.pages);
  cacheLife("max");

  const db = createPublicClient();
  const { data, error } = await db
    .from("pages")
    .select("slug, title, blocks, sort_order")
    .eq("template", "nabidka")
    .is("deleted_at", null)
    .eq("is_published", true)
    .order("sort_order")
    .order("title");

  if (error) throw new Error(`getDalsiSluzby: ${error.message}`);

  return ((data ?? []) as unknown as {
    slug: string;
    title: string;
    blocks: Record<string, unknown> | null;
  }[])
    .filter((r) => r.slug.startsWith(PREFIX))
    .map((r) => {
      const b = (r.blocks ?? {}) as Record<string, unknown>;
      const text = (k: string) =>
        typeof b[k] === "string" ? (b[k] as string).trim() : "";
      return {
        slug: r.slug,
        kratkySlug: r.slug.slice(PREFIX.length),
        cesta: `/${r.slug}`,
        nazev: text("heading") || r.title,
        /*
          Popis pro vyhledávače je psaný jako krátké shrnutí — přesně to,
          co se hodí na kartu. Úvodní odstavec je na kartu moc dlouhý.
        */
        popis: text("meta_description") || text("lead"),
        ikona: text("icon"),
      };
    });
}

/** Položky do rozbalovací nabídky v hlavičce. */
export async function getNabidkaMenu(): Promise<{ href: string; label: string }[]> {
  const sluzby = await getDalsiSluzby();
  return sluzby.map((s) => ({ href: s.cesta, label: s.nazev }));
}

/** Krátké slugy všech publikovaných stránek sekce — pro build a mapu webu. */
export async function getNabidkaSlugy(): Promise<string[]> {
  const sluzby = await getDalsiSluzby();
  return sluzby.map((s) => s.kratkySlug);
}

/** Existuje publikovaná stránka sekce s tímhle krátkým slugem? */
export async function existujeNabidka(kratkySlug: string): Promise<boolean> {
  const sluzby = await getDalsiSluzby();
  return sluzby.some((s) => s.kratkySlug === kratkySlug);
}
