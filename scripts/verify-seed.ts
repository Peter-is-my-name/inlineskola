/*
  Kontrola po seede — počty riadkov a či sedia prepojenia na obrázky.
  Spustenie: npx tsx scripts/verify-seed.ts
*/
import { loadEnv, admin } from "./lib/seed-utils";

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
  "media",
  "settings",
];

async function countOf(table: string, apply?: (q: any) => any) {
  let q = db.from(table).select("*", { count: "exact", head: true });
  if (apply) q = apply(q);
  const { count, error } = await q;
  if (error) throw new Error(`${table}: ${error.message}`);
  return count ?? 0;
}

async function main() {
  console.log("POČTY RIADKOV:");
  let total = 0;
  for (const t of TABLES) {
    const n = await countOf(t);
    total += n;
    console.log(`  ${t.padEnd(22)} ${n}`);
  }
  console.log(`  ${"─".repeat(22)} ${total} spolu`);

  console.log("\nPREPOJENIE OBRÁZKOV (0 = všetko sedí):");
  const checks: [string, number][] = [
    [
      "Členovia tímu bez fotky",
      await countOf("team_members", (q) => q.is("photo_media_id", null)),
    ],
    [
      "Albumy bez náhľadu",
      await countOf("gallery_albums", (q) => q.is("thumbnail_media_id", null)),
    ],
    [
      "Športy bez posteru",
      await countOf("sport_details", (q) => q.is("poster_media_id", null)),
    ],
  ];
  for (const [label, n] of checks) {
    console.log(`  ${n === 0 ? "✅" : "⚠️ "} ${label.padEnd(26)} ${n}`);
  }

  console.log("\nKONTROLA REGISTRAČNÝCH ODKAZOV:");
  const noReg = await countOf("service_entries", (q) =>
    q.is("registration_url", null),
  );
  const totalEntries = await countOf("service_entries");
  console.log(
    `  ${noReg === 0 ? "✅" : "⚠️ "} Lokality bez registračného odkazu: ${noReg} z ${totalEntries}`,
  );

  console.log("\nUKÁŽKA DÁT — Bruslení → Kroužky:");
  const { data } = await db
    .from("sports")
    .select(
      "label, sport_services(label, sort_order, service_entries(location, schedule, sort_order))",
    )
    .eq("slug", "brusleni")
    .single();

  const svc = (data as any)?.sport_services
    ?.sort((a: any, b: any) => a.sort_order - b.sort_order)
    ?.[0];
  console.log(`  Typ kurzu: ${svc?.label}`);
  svc?.service_entries
    ?.sort((a: any, b: any) => a.sort_order - b.sort_order)
    ?.slice(0, 3)
    ?.forEach((e: any) => console.log(`    • ${e.location} — ${e.schedule}`));
  console.log(`    … (spolu ${svc?.service_entries?.length} lokalít)`);
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
