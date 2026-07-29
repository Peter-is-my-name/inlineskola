import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/*
  Supabase klient pre Server Components, Server Actions a Route Handlers.

  Pre každý request sa vytvára nový klient — nikdy sa nezdieľa medzi
  requestami. Používa `getAll`/`setAll` (staré `get`/`set`/`remove` sú
  deprecated a spôsobujú náhodné odhlásenia).
*/
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Volané zo Server Component, kde sa cookies zapisovať nedajú.
            // Obnovu session rieši proxy.ts, takže sa nič nestratí.
          }
        },
      },
    },
  );
}
