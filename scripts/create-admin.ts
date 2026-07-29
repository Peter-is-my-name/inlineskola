/*
  Vytvorenie admin účtu.

  Spustenie:  npx tsx scripts/create-admin.ts <email> [meno]
  Príklad:    npx tsx scripts/create-admin.ts peter.hronec@nosleephouse.com "Peter Hronec"

  Vygeneruje silné heslo a vypíše ho — heslo sa nikam neukladá, treba si ho
  hneď poznačiť. Zmeniť sa dá neskôr priamo v admin paneli.
*/
import { randomBytes } from "node:crypto";
import { loadEnv, admin } from "./lib/seed-utils";

loadEnv();
const db = admin();

/** Heslo bez znakov, ktoré sa dajú zameniť (0/O, 1/l/I). */
function generatePassword(length = 20): string {
  const alphabet =
    "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789-_";
  const bytes = randomBytes(length);
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

async function main() {
  const email = process.argv[2];
  const fullName = process.argv[3] ?? email?.split("@")[0];

  if (!email) {
    console.error("Použitie: npx tsx scripts/create-admin.ts <email> [meno]");
    process.exit(1);
  }

  const password = generatePassword();

  const { data, error } = await db.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // preskočí overovací email — SMTP zatiaľ nemáme
    user_metadata: { full_name: fullName },
  });

  if (error) {
    console.error("❌ Vytvorenie účtu zlyhalo:", error.message);
    process.exit(1);
  }

  // Trigger handle_new_user založil profil s rolou 'editor' — povýšime na admin.
  const { error: roleErr } = await db
    .from("profiles")
    .update({ role: "admin", full_name: fullName })
    .eq("id", data.user.id);

  if (roleErr) {
    console.error("⚠️  Účet vznikol, ale rolu sa nepodarilo nastaviť:", roleErr.message);
    process.exit(1);
  }

  console.log("\n✅ Admin účet vytvorený\n");
  console.log("   Email:  " + email);
  console.log("   Heslo:  " + password);
  console.log("\n   ⚠️  Heslo sa nikde neukladá — poznač si ho teraz.");
  console.log("   Prihlásenie: http://localhost:3000/admin/prihlaseni\n");
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
