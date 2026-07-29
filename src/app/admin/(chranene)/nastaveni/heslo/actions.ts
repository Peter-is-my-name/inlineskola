"use server";

import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";

export type StavHesla = { ok?: boolean; error?: string };

/*
  Zmena hesla.

  Staré heslo overujeme prihlásením, aj keď je používateľ prihlásený —
  bez toho by ktokoľvek s prístupom k odomknutému počítaču mohol heslo
  prepísať a majiteľa z panelu vyradiť.
*/
export async function zmenHeslo(
  _prev: StavHesla,
  formData: FormData,
): Promise<StavHesla> {
  const user = await requireUser();

  const stare = String(formData.get("stare") ?? "");
  const nove = String(formData.get("nove") ?? "");
  const znovu = String(formData.get("znovu") ?? "");

  if (nove.length < 10) {
    return { error: "Nové heslo musí mít alespoň 10 znaků." };
  }
  if (nove !== znovu) {
    return { error: "Nová hesla se neshodují." };
  }
  if (nove === stare) {
    return { error: "Nové heslo musí být jiné než to současné." };
  }

  const db = await createClient();

  const { error: chybaOverenia } = await db.auth.signInWithPassword({
    email: user.email,
    password: stare,
  });
  if (chybaOverenia) {
    return { error: "Současné heslo nesouhlasí." };
  }

  const { error } = await db.auth.updateUser({ password: nove });
  if (error) {
    return { error: "Heslo se nepodařilo změnit. Zkuste to prosím znovu." };
  }

  await db.from("audit_log").insert({
    user_id: user.id,
    entity: "profiles",
    entity_id: user.id,
    action: "zmena-hesla",
  });

  return { ok: true };
}
