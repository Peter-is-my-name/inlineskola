"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { TAGS } from "@/lib/content/tags";
import { z } from "zod";
import {
  ulozKoncept,
  publikuj,
  zahodKoncept,
  zmaz,
  vytvor,
  nastavViditelnost,
  zmenPoradie,
} from "@/lib/admin/content-actions";
import { createClient } from "@/lib/supabase/server";

/*
  Akcie pre správu tímu.

  Ukladanie zapisuje len do konceptu — web sa zmení až publikovaním.
  Vďaka tomu si klient môže veci rozrobiť a publikovať, keď je hotový.
*/
const schemaClena = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Jméno musí mít alespoň 2 znaky.")
    .max(300, "Jméno je příliš dlouhé."),
  bio: z
    .string()
    .trim()
    .max(12000, "Popis je příliš dlouhý (max 12000 znaků).")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
});

export type StavFormulara = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

export async function ulozClena(
  _prev: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: "Chybí identifikátor záznamu." };

  const vysledok = schemaClena.safeParse({
    name: formData.get("name"),
    bio: formData.get("bio"),
  });

  if (!vysledok.success) {
    const chyby: Record<string, string> = {};
    for (const problem of vysledok.error.issues) {
      const pole = String(problem.path[0] ?? "");
      if (pole && !chyby[pole]) chyby[pole] = problem.message;
    }
    return { chyby };
  }

  const r = await ulozKoncept("team_members", id, vysledok.data);
  if (!r.ok) return { error: r.error };

  revalidatePath("/admin/tym");
  revalidatePath(`/admin/tym/${id}`);
  return { ok: true };
}

export async function publikujClena(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await publikuj("team_members", id);
  revalidatePath("/admin/tym");
  revalidatePath(`/admin/tym/${id}`);
  revalidatePath("/admin");
}

export async function zahodZmenyClena(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await zahodKoncept("team_members", id);
  revalidatePath("/admin/tym");
  revalidatePath(`/admin/tym/${id}`);
  revalidatePath("/admin");
}

/**
 * Priradí alebo odoberie fotku člena.
 *
 * Fotka sa ukladá rovno, nie cez koncept — obrázok je vec, ktorú klient
 * chce vidieť hneď, a kroky navyše by tu len prekážali.
 */
export async function nastavFotkuClena(id: string, mediaId: string | null) {
  const db = await createClient();
  const { error } = await db
    .from("team_members")
    .update({ photo_media_id: mediaId })
    .eq("id", id);

  if (error) return { ok: false as const, error: error.message };

  revalidateTag(TAGS.team, "max");
  revalidatePath("/admin/tym");
  revalidatePath(`/admin/tym/${id}`);
  return { ok: true as const };
}

/** Uloží nové pořadí členů po přetažení. */
export async function zmenPoradieClenov(poradie: string[]) {
  await zmenPoradie("team_members", poradie);
  revalidatePath("/admin/tym");
}

export async function prepniViditelnostClena(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const zobrazit = formData.get("zobrazit") === "1";
  if (!id) return;

  await nastavViditelnost("team_members", id, zobrazit);
  revalidatePath("/admin/tym");
  revalidatePath(`/admin/tym/${id}`);
  revalidatePath("/admin");
}

export async function zmazClena(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await zmaz("team_members", id);
  revalidatePath("/admin/tym");
  revalidatePath("/admin");
  redirect("/admin/tym");
}

/**
 * Pridá nového člena a rovno otvorí jeho detail.
 * Vzniká skrytý — na web sa dostane až po vyplnení a publikovaní.
 */
export async function pridajClena(formData: FormData) {
  const typ =
    formData.get("typ") === "leadership" ? "leadership" : "instructor";

  // Zaradiť na koniec zoznamu, nie na začiatok — inak by nový človek
  // preskočil zavedený tím.
  const db = await createClient();
  const { data: posledny } = await db
    .from("team_members")
    .select("sort_order")
    .eq("member_type", typ)
    .is("deleted_at", null)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const r = await vytvor("team_members", {
    member_type: typ,
    name: typ === "leadership" ? "Nový člen vedení" : "Nový instruktor",
    bio: null,
    sort_order: (posledny?.sort_order ?? -1) + 1,
  });

  if (!r.ok) return;

  revalidatePath("/admin/tym");
  redirect(`/admin/tym/${r.id}`);
}
