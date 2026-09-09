import { loadEnv, admin } from "./lib/seed-utils";
loadEnv();
async function main() {
  const db = admin();
  const slug = "dale-nabizime/skusobna-stranka";
  const bloky = {
    pill: "Skúška", heading: "Skúšobná stránka šablóny", lead: "Toto je skúšobný úvod.",
    icon: "🧪", cards_heading: "Skúšobné karty", steps_heading: "Skúšobné kroky",
    bullets_heading: "Skúšobné odrážky", bullets: ["Prvá odrážka", "Druhá odrážka"],
    info_heading: "Praktické informace", info: ["Cena: 100 Kč", "Věk: 5+"],
    cta_label: "Skúšobné tlačidlo", meta_title: "Skúšobná stránka", meta_description: "Popis pre karty.", social_note: "",
  };
  await db.from("pages").delete().eq("slug", slug);
  const { data, error } = await db.from("pages").insert({
    slug, title: "Skúšobná stránka šablóny", template: "nabidka", is_system: false,
    is_published: true, blocks: bloky, sort_order: 99,
  }).select("id").single();
  if (error) throw error;
  await db.from("page_cards").insert([
    { page_slug: slug, kind: "karta", badge: "🎯", title: "Karta jedna", text: "Text karty jedna", sort_order: 0 },
    { page_slug: slug, kind: "krok", badge: "", title: "Krok jedna", text: "Text kroku", sort_order: 0 },
  ]);
  console.log("✓ skúšobná stránka vložená, id", data.id);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
