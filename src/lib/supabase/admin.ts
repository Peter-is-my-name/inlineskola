import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/*
  Privilegovaný klient — obchádza RLS.

  POUŽÍVAŤ VÝHRADNE NA SERVERI a len tam, kde je to naozaj nutné:
  seed skripty, migrácie obsahu, administratívne operácie po overení role.
  Import "server-only" zabezpečí, že build spadne, ak by sa tento súbor
  omylom dostal do klientskeho bundlu — secret kľúč sa tak nikdy nemôže
  dostať do prehliadača.
*/
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
