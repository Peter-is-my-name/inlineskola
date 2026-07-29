import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/*
  Data Access Layer pre autentifikáciu.

  Next.js docs výslovne varujú, že proxy (middleware) sa NEMÁ používať ako
  jediná ochrana — je to len optimistická kontrola. Skutočné overenie musí
  prebehnúť čo najbližšie k dátam. Preto všetko, čo je za prihlásením,
  volá `requireUser()` alebo `requireAdmin()`.

  `cache()` zabezpečí, že sa v rámci jedného requestu overenie vykoná raz,
  aj keď ho zavolá viacero komponentov.
*/

export type AdminUser = {
  id: string;
  email: string;
  fullName: string | null;
  role: "admin" | "editor";
};

/** Vráti prihláseného používateľa, alebo null. Nepresmerováva. */
export const getUser = cache(async (): Promise<AdminUser | null> => {
  const supabase = await createClient();

  // getUser() overuje token na serveri Supabase — na rozdiel od getSession(),
  // ktorý číta cookie a tej sa nedá dôverovať.
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) return null;

  return {
    id: profile.id as string,
    email: profile.email as string,
    fullName: (profile.full_name as string | null) ?? null,
    role: profile.role as "admin" | "editor",
  };
});

/** Vyžaduje prihlásenie — inak presmeruje na login. */
export async function requireUser(): Promise<AdminUser> {
  const user = await getUser();
  if (!user) redirect("/admin/prihlaseni");
  return user;
}

/** Vyžaduje rolu admin — editor dostane 403. */
export async function requireAdmin(): Promise<AdminUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/admin?chyba=nedostatecne-opravneni");
  return user;
}
