"use server";

import { revalidatePath } from "next/cache";
import {
  ulozPolozkuZoznamu,
  pridajPolozkuZoznamu,
  type StavZoznamu,
} from "@/lib/admin/zoznam-actions";
import {
  SPECIFIKACIE,
  jeEditovatelnyZoznam,
} from "@/lib/admin/specifikacie";
import {
  publikuj,
  zmaz,
  zmenPoradie,
  type EditovatelnaTabulka,
} from "@/lib/admin/content-actions";
import { createClient } from "@/lib/supabase/server";

/*
  Akcie pre jednoduché zoznamy.

  Jediná trojica ukládat / přidat / smazat obsluhuje program tábora, ceny,
  reference i alba. Který seznam to je, přijde ve formuláři a projde přes
  `SPECIFIKACIE` — mimo ně se zapsat nedá.
*/
function obnovStranky() {
  revalidatePath("/admin/tabory");
  revalidatePath("/admin/galerie");
  revalidatePath("/admin");
}

export async function ulozPolozku(
  _prev: StavZoznamu,
  formData: FormData,
): Promise<StavZoznamu> {
  const zoznam = String(formData.get("zoznam") ?? "");
  const id = String(formData.get("id") ?? "");

  const r = await ulozPolozkuZoznamu(zoznam, id, formData);
  if (r.ok) obnovStranky();
  return r;
}

export async function pridajPolozku(formData: FormData) {
  const zoznam = String(formData.get("zoznam") ?? "");
  const rodicId = formData.get("rodicId");
  const rodicStlpec = formData.get("rodicStlpec");

  await pridajPolozkuZoznamu(
    zoznam,
    rodicId && rodicStlpec
      ? { stlpec: String(rodicStlpec), hodnota: String(rodicId) }
      : undefined,
  );
  obnovStranky();
}

export async function zmazPolozku(formData: FormData) {
  const zoznam = String(formData.get("zoznam") ?? "");
  const id = String(formData.get("id") ?? "");
  if (!jeEditovatelnyZoznam(zoznam) || !id) return;

  await zmaz(SPECIFIKACIE[zoznam].tabulka as EditovatelnaTabulka, id);
  obnovStranky();
}

/** Uloží nové pořadí po přetažení. */
export async function zmenPoradiePolozky(zoznam: string, poradie: string[]) {
  if (!jeEditovatelnyZoznam(zoznam)) return;

  await zmenPoradie(
    SPECIFIKACIE[zoznam].tabulka as EditovatelnaTabulka,
    poradie,
  );
  obnovStranky();
}

/**
 * Publikuje všetko rozpracované na stránke táborů naraz.
 *
 * Program, ceny i termíny se mění ve stejnou chvíli — zveřejňovat je po
 * jednom by na webu na chvíli nechalo nesourodý mix starého a nového.
 */
export async function publikujTabory() {
  const tabulky: EditovatelnaTabulka[] = [
    "camp_categories",
    "camp_locations",
    "camp_schedule_items",
    "camp_price_items",
    "camp_why_cards",
    "testimonials",
  ];

  const db = await createClient();

  for (const tabulka of tabulky) {
    const { data } = await db
      .from(tabulka)
      .select("id")
      .is("deleted_at", null)
      .or("draft.not.is.null,is_published.eq.false");

    const riadky = (data ?? []) as { id: string }[];
    await Promise.all(riadky.map((r) => publikuj(tabulka, r.id)));
  }

  obnovStranky();
}
