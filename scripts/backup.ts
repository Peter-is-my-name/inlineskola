/*
  Záloha obsahu z databázy do JSON.

  Spustenie:  npx tsx scripts/backup.ts
  Výstup:     backups/obsah-<dátum>.json

  Free tier Supabase nemá automatické zálohy, takže pred väčšími zásahmi
  (migrácie, hromadné úpravy) sa oplatí spustiť toto.
*/
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadEnv, admin, ROOT } from "./lib/seed-utils";

loadEnv();
const db = admin();

const TABLES = [
  "sports",
  "sport_details",
  "sport_topics",
  "sport_services",
  "service_entries",
  "camp_categories",
  "camp_locations",
  "camp_schedule_items",
  "camp_price_items",
  "camp_why_cards",
  "testimonials",
  "gallery_categories",
  "gallery_albums",
  "team_members",
  "pages",
  "media",
  "settings",
];

async function main() {
  const dump: Record<string, unknown[]> = {};
  let total = 0;

  for (const t of TABLES) {
    const { data, error } = await db.from(t).select("*");
    if (error) throw new Error(`${t}: ${error.message}`);
    dump[t] = data ?? [];
    total += dump[t].length;
    console.log(`  ${t.padEnd(22)} ${dump[t].length}`);
  }

  const dir = join(ROOT, "backups");
  mkdirSync(dir, { recursive: true });

  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  const file = join(dir, `obsah-${stamp}.json`);
  writeFileSync(file, JSON.stringify(dump, null, 2), "utf8");

  console.log(`\n✅ ${total} riadkov uložených do backups/obsah-${stamp}.json`);
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
