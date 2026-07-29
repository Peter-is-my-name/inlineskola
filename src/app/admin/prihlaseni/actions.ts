"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { error?: string };

/*
  Prihlásenie.

  Chybové hlášky sú zámerne nekonkrétne („nesprávny email alebo heslo"),
  aby sa cez ne nedalo zisťovať, ktoré emaily v systéme existujú.
*/
export async function signIn(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("odkial") ?? "/admin");

  if (!email || !password) {
    return { error: "Vyplňte e-mail i heslo." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Nesprávný e-mail nebo heslo." };
  }

  // Presmerovať len na internú cestu — chráni pred open redirectom
  // (napr. ?odkial=https://podvod.cz).
  const safeTarget =
    redirectTo.startsWith("/") && !redirectTo.startsWith("//")
      ? redirectTo
      : "/admin";

  redirect(safeTarget);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/prihlaseni");
}
