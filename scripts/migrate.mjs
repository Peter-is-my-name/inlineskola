/*
  Migračný runner.

  Spustenie:  node scripts/migrate.mjs

  Prejde všetky .sql súbory v supabase/migrations/ v abecednom poradí,
  aplikuje tie, ktoré ešte neboli spustené, a zapíše ich do tabuľky
  _migrations. Každá migrácia beží v transakcii — ak čokoľvek zlyhá,
  vráti sa celá späť a databáza zostane v pôvodnom stave.
*/
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const MIGRATIONS_DIR = join(ROOT, "supabase", "migrations");

// --- načítanie .env.local (hodnoty môžu obsahovať '=', preto split na prvom) ---
function loadEnv() {
  const raw = readFileSync(join(ROOT, ".env.local"), "utf8");
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    process.env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
}

async function main() {
  loadEnv();

  if (!process.env.DATABASE_URL) {
    console.error("❌ Chýba DATABASE_URL v .env.local");
    process.exit(1);
  }

  const client = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();

  await client.query(`
    create table if not exists public._migrations (
      name        text primary key,
      applied_at  timestamptz not null default now()
    )
  `);

  const applied = new Set(
    (await client.query("select name from public._migrations")).rows.map(
      (r) => r.name,
    ),
  );

  const files = readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  let count = 0;

  for (const file of files) {
    if (applied.has(file)) {
      console.log(`⏭  ${file} — už aplikované`);
      continue;
    }

    const sql = readFileSync(join(MIGRATIONS_DIR, file), "utf8");
    process.stdout.write(`▶  ${file} … `);

    try {
      await client.query("begin");
      await client.query(sql);
      await client.query("insert into public._migrations (name) values ($1)", [
        file,
      ]);
      await client.query("commit");
      console.log("✅");
      count++;
    } catch (err) {
      await client.query("rollback");
      console.log("❌");
      console.error(`\nChyba v ${file}:\n${err.message}\n`);
      if (err.position) {
        const pos = Number(err.position);
        const upto = sql.slice(0, pos);
        const line = upto.split("\n").length;
        console.error(`Riadok ~${line}:`);
        console.error(sql.split("\n").slice(Math.max(0, line - 3), line + 2).join("\n"));
      }
      await client.end();
      process.exit(1);
    }
  }

  console.log(
    count === 0
      ? "\nNič nové na aplikovanie."
      : `\nHotovo — aplikovaných ${count} migrácií.`,
  );

  await client.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
