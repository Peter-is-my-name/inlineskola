import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/*
  Odoslanie zprávy z kontaktného formulára.

  Poradie krokov je dôležité: najprv zápis do databázy, až potom e-mail.
  Keby to bolo naopak a e-mail zlyhal, poptávka by sa stratila. Takto je
  správa vždy dohľadateľná v administraci a e-mail je len upozornenie.

  Kým nie je nastavený RESEND_API_KEY, e-mail sa neposiela — formulár ale
  funguje a nič sa nestráca.
*/
export type VysledokOdoslania =
  | { ok: true; email: boolean }
  | { ok: false; error: string };

export async function odosliSpravu(vstup: {
  meno: string;
  email: string;
  telefon: string | null;
  sprava: string;
  zdroj: string;
}): Promise<VysledokOdoslania> {
  const db = createAdminClient();

  const { data, error } = await db
    .from("messages")
    .insert({
      name: vstup.meno,
      email: vstup.email,
      phone: vstup.telefon,
      body: vstup.sprava,
      source: vstup.zdroj,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: "Zprávu se nepodařilo uložit." };
  }

  const vysledokEmailu = await posliUpozornenie(vstup);

  await db
    .from("messages")
    .update(
      vysledokEmailu.ok
        ? { emailed_at: new Date().toISOString() }
        : { email_error: vysledokEmailu.error },
    )
    .eq("id", data.id);

  return { ok: true, email: vysledokEmailu.ok };
}

type VysledokEmailu = { ok: true } | { ok: false; error: string };

async function posliUpozornenie(vstup: {
  meno: string;
  email: string;
  telefon: string | null;
  sprava: string;
  zdroj: string;
}): Promise<VysledokEmailu> {
  const kluc = process.env.RESEND_API_KEY;
  const komu = process.env.KONTAKT_EMAIL;
  const odosielatel = process.env.RESEND_FROM;

  if (!kluc || !komu || !odosielatel) {
    return { ok: false, error: "E-mail není nastavený (chybí RESEND_API_KEY)." };
  }

  try {
    const odpoved = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kluc}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: odosielatel,
        to: [komu],
        // Odpověď míří rovnou tazateli, ne do schránky odesílatele
        reply_to: vstup.email,
        subject: `Nová zpráva z webu — ${vstup.meno}`,
        text: [
          `Jméno: ${vstup.meno}`,
          `E-mail: ${vstup.email}`,
          `Telefon: ${vstup.telefon ?? "—"}`,
          `Odesláno ze stránky: ${vstup.zdroj}`,
          "",
          vstup.sprava,
        ].join("\n"),
      }),
    });

    if (!odpoved.ok) {
      const telo = await odpoved.text();
      return { ok: false, error: `Resend ${odpoved.status}: ${telo.slice(0, 200)}` };
    }

    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Neznámá chyba při odesílání.",
    };
  }
}
