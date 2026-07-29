import "server-only";
import { createClient } from "@supabase/supabase-js";

/*
  Klient na čítanie VEREJNÉHO obsahu — bez cookies.

  Prečo samostatný klient: funkcie označené `use cache` nesmú čítať cookies
  ani hlavičky (inak by neboli cachovateľné). Klient zo `server.ts` je
  postavený nad `cookies()`, takže sa vnútri `use cache` použiť nedá.

  Bezpečnosť: používa publishable kľúč, takže platia RLS politiky —
  vidí len publikovaný a nezmazaný obsah. Nepublikované koncepty sa cez
  tento klient nedostanú von ani omylom.
*/
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
