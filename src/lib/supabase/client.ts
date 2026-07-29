import { createBrowserClient } from "@supabase/ssr";

/*
  Supabase klient pre Client Components (prehliadač).
  Používa publishable kľúč — ten je verejný zámerne, prístup k dátam
  chránia RLS politiky v databáze.
*/
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
