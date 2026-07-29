"use server";

import { z } from "zod";
import { odosliSpravu } from "@/lib/kontakt/odosli";

/*
  Server akcia kontaktného formulára.

  Súhlas so spracováním údajů kontrolujeme aj tu, nielen v prehliadači —
  bez toho by stačilo poslať požiadavku mimo formulár a osobné údaje by
  sa spracovali bez súhlasu.
*/
export type StavKontaktu = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

const schema = z.object({
  jmeno: z.string().trim().min(2, "Vyplňte prosím jméno.").max(60),
  prijmeni: z.string().trim().min(2, "Vyplňte prosím příjmení.").max(60),
  email: z
    .string()
    .trim()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Tohle nevypadá jako e-mailová adresa."),
  telefon: z
    .string()
    .trim()
    .max(30)
    .refine(
      (v) => v === "" || /^\+?[\d\s()-]{9,}$/.test(v),
      "Telefon zadejte ve tvaru +420 123 456 789.",
    )
    .transform((v) => (v === "" ? null : v)),
  zprava: z
    .string()
    .trim()
    .min(5, "Napište prosím pár slov.")
    .max(4000, "Zpráva je příliš dlouhá."),
  souhlas: z
    .string()
    .optional()
    .refine((v) => v === "on", "Bez souhlasu vám bohužel nemůžeme odpovědět."),
  zdroj: z.string().trim().max(80).default("/kontakt"),
});

export async function odesliKontakt(
  _prev: StavKontaktu,
  formData: FormData,
): Promise<StavKontaktu> {
  const v = schema.safeParse({
    jmeno: formData.get("jmeno"),
    prijmeni: formData.get("prijmeni"),
    email: formData.get("email"),
    telefon: formData.get("telefon") ?? "",
    zprava: formData.get("zprava"),
    souhlas: formData.get("souhlas") ?? undefined,
    zdroj: formData.get("zdroj") ?? "/kontakt",
  });

  if (!v.success) {
    const chyby: Record<string, string> = {};
    for (const p of v.error.issues) {
      const k = String(p.path[0] ?? "");
      if (k && !chyby[k]) chyby[k] = p.message;
    }
    return { chyby };
  }

  const r = await odosliSpravu({
    meno: `${v.data.jmeno} ${v.data.prijmeni}`,
    email: v.data.email,
    telefon: v.data.telefon,
    sprava: v.data.zprava,
    zdroj: v.data.zdroj,
  });

  if (!r.ok) {
    return {
      error:
        "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na info@inlineskola.cz.",
    };
  }

  return { ok: true };
}
