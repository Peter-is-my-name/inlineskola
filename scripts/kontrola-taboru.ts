/*
  Projde všechny stránky táborů a ověří, že se na nich texty z databáze
  opravdu zobrazují. Bez toho by se dalo snadno přehlédnout, že stránka
  sice vrátí 200, ale je poloprázdná.
*/
import { loadEnv, admin } from "./lib/seed-utils";
loadEnv();

const ZAKLAD = process.argv[2] ?? "http://localhost:3000";

function text(html: string) {
  const bezSkriptov = html.replace(/<script[\s\S]*?<\/script>/gi, " ");
  return bezSkriptov.replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}

async function main() {
  const db = admin();
  const { data } = await db
    .from("camp_locations")
    .select("slug, location, intro, venue_short, activities, venue_description, reasons, schedule")
    .not("slug", "is", null)
    .is("deleted_at", null);

  let ok = 0, chybne: string[] = [], prazdne: string[] = [];

  for (const t of ((data as any[]) ?? [])) {
    const r = await fetch(`${ZAKLAD}/${t.slug}`);
    if (!r.ok) { chybne.push(`${t.slug} → HTTP ${r.status}`); continue; }
    const telo = text(await r.text());

    const kusy: [string, string][] = [
      ["nadpis", t.location],
      ["úvod", String(t.intro).split(/\n/)[0]],
      ["kde", t.venue_short],
      ["aktivity", String(t.activities).split("\n")[0]],
      ["lokalita", String(t.venue_description).split(/\n/)[0]],
      ["důvody", String(t.reasons).split("\n")[0]],
      ["termíny", String(t.schedule).split("\n")[0]],
    ];

    const chyba = kusy
      .filter(([, v]) => v && v.length > 12)
      .filter(([, v]) => !telo.includes(v.slice(0, 60).replace(/\s+/g, " ").trim()))
      .map(([k]) => k);

    if (chyba.length) chybne.push(`${t.slug} — nenalezeno: ${chyba.join(", ")}`);
    else ok++;

    // stránka, na které není nic kromě nadpisu
    const maObsah = [t.intro, t.activities, t.venue_description, t.reasons].some((x) => String(x).trim());
    if (!maObsah) prazdne.push(t.slug);
  }

  console.log(`\n✅ v pořádku: ${ok} / ${((data as any[]) ?? []).length}`);
  if (chybne.length) { console.log(`\n❌ problémy (${chybne.length}):`); chybne.forEach((c) => console.log("   " + c)); }
  if (prazdne.length) { console.log(`\n⚠️  stránky bez vlastního textu (${prazdne.length}):`); prazdne.forEach((c) => console.log("   " + c)); }
}
main();
