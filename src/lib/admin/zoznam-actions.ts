import "server-only";
import { z } from "zod";
import {
  SPECIFIKACIE,
  jeEditovatelnyZoznam,
  type EditovatelnyZoznam,
  type Pole,
} from "./specifikacie";
import {
  ulozKoncept,
  vytvor,
  type EditovatelnaTabulka,
} from "./content-actions";
import { createClient } from "@/lib/supabase/server";

/*
  Spoločná logika pre všetky jednoduché zoznamy (program tábora, ceny,
  reference, alba…).

  Bezpečnostné jadro: názov tabuľky ani názvy stĺpcov nikdy neprídu od
  klienta voľne. Prejdú cez `SPECIFIKACIE`, takže sa dá zapísať výhradne
  do polí, ktoré tam sú vymenované.
*/
export type StavZoznamu = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

function schemaPola(pole: Pole) {
  let s = z.string().trim();

  if (pole.minDlzka) {
    s = s.min(pole.minDlzka, `${pole.label}: vyplňte alespoň ${pole.minDlzka} znaky.`);
  }
  if (pole.maxDlzka) {
    s = s.max(pole.maxDlzka, `${pole.label}: text je příliš dlouhý.`);
  }
  if (pole.typ === "slug") {
    /*
      Adresa smí obsahovat jen malá písmena bez háčků, číslice a spojovníky.
      Cokoli jiného by v adrese skončilo zakódované na nečitelný shluk znaků.
    */
    s = s.refine(
      (v) => v === "" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v),
      "Adresa smí obsahovat jen malá písmena bez háčků, číslice a spojovníky — například inline-primestsky-tabor-cerny-most.",
    ) as unknown as z.ZodString;
  }
  if (pole.typ === "url") {
    s = s.refine(
      (v) => v === "" || /^https?:\/\/.+/.test(v),
      "Odkaz musí začínat http:// nebo https://",
    ) as unknown as z.ZodString;
  }
  if (pole.povinne) {
    return s.min(1, `${pole.label}: toto pole je povinné.`);
  }
  // Prázdne nepovinné pole ukladáme ako NULL, nie ako prázdny reťazec —
  // v databáze je potom jasné, že hodnota chýba.
  return s.transform((v) => (v === "" ? null : v));
}

function schemaZoznamu(zoznam: EditovatelnyZoznam) {
  const spec = SPECIFIKACIE[zoznam];
  const tvar: Record<string, z.ZodTypeAny> = {};
  for (const pole of spec.polia) tvar[pole.name] = schemaPola(pole);
  return z.object(tvar);
}

export async function ulozPolozkuZoznamu(
  zoznam: string,
  id: string,
  formData: FormData,
): Promise<StavZoznamu> {
  if (!jeEditovatelnyZoznam(zoznam)) return { error: "Neznámý seznam." };
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const spec = SPECIFIKACIE[zoznam];
  const vstup: Record<string, unknown> = {};
  for (const pole of spec.polia) vstup[pole.name] = formData.get(pole.name) ?? "";

  const v = schemaZoznamu(zoznam).safeParse(vstup);
  if (!v.success) {
    const chyby: Record<string, string> = {};
    for (const p of v.error.issues) {
      const kluc = String(p.path[0] ?? "");
      if (kluc && !chyby[kluc]) chyby[kluc] = p.message;
    }
    return { chyby };
  }

  /*
    Dvě stránky nesmí mít stejnou adresu. Databáze to sice ohlídá, ale až
    při publikování a hláškou z Postgresu — klientovi to řekneme hned a
    česky.
  */
  const kolizia = await overAdresu(spec, id, v.data as Record<string, unknown>);
  if (kolizia) return { chyby: kolizia };

  const r = await ulozKoncept(
    spec.tabulka as EditovatelnaTabulka,
    id,
    v.data as Record<string, unknown>,
  );
  return r.ok ? { ok: true } : { error: r.error };
}

async function overAdresu(
  spec: (typeof SPECIFIKACIE)[EditovatelnyZoznam],
  id: string,
  data: Record<string, unknown>,
): Promise<Record<string, string> | null> {
  const pole = spec.polia.find((p) => p.typ === "slug");
  if (!pole) return null;

  const adresa = data[pole.name];
  if (typeof adresa !== "string" || adresa === "") return null;

  const db = await createClient();
  const { data: obsadene } = await db
    .from(spec.tabulka)
    .select("id")
    .eq(pole.name, adresa)
    .is("deleted_at", null)
    .neq("id", id)
    .maybeSingle();

  if (!obsadene) return null;
  return {
    [pole.name]:
      "Tuhle adresu už používá jiný tábor. Zvolte jinou — dvě stránky nemůžou mít stejnou adresu.",
  };
}

/**
 * Pridá položku na koniec zoznamu.
 *
 * Rodičovský stĺpec (napr. `category_id`) sa doplní iba vtedy, keď ho
 * daná tabuľka má — inak by vznikla neplatná vložka.
 */
export async function pridajPolozkuZoznamu(
  zoznam: string,
  rodic?: { stlpec: string; hodnota: string },
) {
  if (!jeEditovatelnyZoznam(zoznam)) return { ok: false as const };

  const spec = SPECIFIKACIE[zoznam];
  const db = await createClient();

  let q = db
    .from(spec.tabulka)
    .select("sort_order")
    .is("deleted_at", null)
    .order("sort_order", { ascending: false })
    .limit(1);

  if (rodic) q = q.eq(rodic.stlpec, rodic.hodnota);

  const { data: posledna } = await q.maybeSingle();

  return vytvor(spec.tabulka as EditovatelnaTabulka, {
    ...spec.predvolene,
    ...(rodic ? { [rodic.stlpec]: rodic.hodnota } : {}),
    sort_order: (posledna?.sort_order ?? -1) + 1,
  });
}
