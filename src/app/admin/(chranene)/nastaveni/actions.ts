"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { TAGS } from "@/lib/content/tags";

/*
  Nastavenia webu.

  Ukládají se rovnou, bez konceptu: kontakt a odkazy na sítě jsou krátké
  údaje, u kterých dvoukrokové publikování jen překáží. Zároveň jsou to
  věci, které se mění nejméně často.
*/
export type StavNastaveni = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

const telefon = z
  .string()
  .trim()
  .max(30)
  .refine(
    (v) => v === "" || /^\+?[\d\s]{9,}$/.test(v),
    "Zadejte telefon ve tvaru +420 123 456 789.",
  );

const schemaKontaktu = z.object({
  email: z
    .string()
    .trim()
    .min(1, "E-mail je povinný.")
    .email("Tohle nevypadá jako e-mailová adresa."),
  telefon1: telefon,
  telefon2: telefon,
});

export async function ulozKontakt(
  _prev: StavNastaveni,
  formData: FormData,
): Promise<StavNastaveni> {
  await requireUser();

  const v = schemaKontaktu.safeParse({
    email: formData.get("email"),
    telefon1: formData.get("telefon1") ?? "",
    telefon2: formData.get("telefon2") ?? "",
  });

  if (!v.success) {
    const chyby: Record<string, string> = {};
    for (const p of v.error.issues) {
      const k = String(p.path[0] ?? "");
      if (k && !chyby[k]) chyby[k] = p.message;
    }
    return { chyby };
  }

  // Prázdné číslo se do seznamu nedostane — na webu by vzniklo prázdné místo
  const phones = [v.data.telefon1, v.data.telefon2].filter(Boolean);

  return zapisNastavenie("contact", { email: v.data.email, phones });
}

const odkazSiete = z
  .string()
  .trim()
  .max(300)
  .refine(
    (v) => v === "" || /^https?:\/\/.+/.test(v),
    "Odkaz musí začínat https://",
  );

const schemaSieti = z.object({
  facebook: odkazSiete,
  instagram: odkazSiete,
  youtube: odkazSiete,
  rajce: odkazSiete,
});

export async function ulozSiete(
  _prev: StavNastaveni,
  formData: FormData,
): Promise<StavNastaveni> {
  await requireUser();

  const v = schemaSieti.safeParse({
    facebook: formData.get("facebook") ?? "",
    instagram: formData.get("instagram") ?? "",
    youtube: formData.get("youtube") ?? "",
    rajce: formData.get("rajce") ?? "",
  });

  if (!v.success) {
    const chyby: Record<string, string> = {};
    for (const p of v.error.issues) {
      const k = String(p.path[0] ?? "");
      if (k && !chyby[k]) chyby[k] = p.message;
    }
    return { chyby };
  }

  // Nevyplněná síť se z nastavení odstraní, aby se ikona na webu neukazovala
  const hodnota = Object.fromEntries(
    Object.entries(v.data).filter(([, url]) => url !== ""),
  );

  return zapisNastavenie("socials", hodnota);
}

async function zapisNastavenie(
  kluc: string,
  hodnota: unknown,
): Promise<StavNastaveni> {
  const user = await requireUser();
  const db = await createClient();

  const { error } = await db
    .from("settings")
    .update({ value: hodnota, updated_by: user.id })
    .eq("key", kluc);

  if (error) return { error: error.message };

  await db.from("audit_log").insert({
    user_id: user.id,
    entity: "settings",
    action: "uprava",
    changes: { kluc },
  });

  revalidateTag(TAGS.settings, "max");
  revalidatePath("/admin/nastaveni");
  return { ok: true };
}
