import { slotyStranky, STRANKY } from "../src/lib/admin/stranky-spec";
import { loadEnv, admin } from "./lib/seed-utils";
loadEnv();
async function main() {
  const db = admin();
  const { data } = await db.from("pages").select("slug, blocks").is("deleted_at", null).order("slug");
  let chyb = 0;
  for (const r of ((data as any[]) ?? [])) {
    const n = slotyStranky(r.slug).length;
    const poli = Object.keys(r.blocks ?? {}).length;
    // Stránka s obsahem, pro kterou neznáme jediné pole, by se uložením smazala.
    const zle = poli > 0 && n === 0;
    if (zle) chyb++;
    console.log(`${zle ? "✗" : "✓"} ${String(n).padStart(3)} polí zná editor | ${String(poli).padStart(3)} polí má stránka | ${r.slug}`);
  }
  console.log(chyb === 0 ? "\n✓ žádná stránka nemůže přijít o obsah uložením" : `\n✗ ohrožených stránek: ${chyb}`);
}
main();
