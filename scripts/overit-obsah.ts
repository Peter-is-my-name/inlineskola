/*
  Kontrola, že se každá editovatelná hodnota opravdu dostane na web.

  Vezme hodnoty z databáze a hledá je ve staženém HTML veřejných stránek.
  Když se hodnota nenajde, znamená to jedno ze dvou:
    — pole se nikde nezobrazuje a editor ho slibuje zbytečně,
    — nebo se změna nepropsala a je to chyba.

  Spuštění:  npx tsx scripts/overit-obsah.ts [adresa]
*/
import { loadEnv, admin } from "./lib/seed-utils";

loadEnv();
const db = admin();
const ZAKLAD = process.argv[2] ?? "https://inlineskola.nosleephouse.cz";

const cache = new Map<string, string>();

async function stiahni(cesta: string): Promise<string> {
  const ulozene = cache.get(cesta);
  if (ulozene) return ulozene;

  const odpoved = await fetch(`${ZAKLAD}${cesta}`, {
    headers: { "cache-control": "no-cache" },
  });
  const html = await odpoved.text();
  cache.set(cesta, html);
  return html;
}

/*
  HTML entity a nezlomitelné mezery rozbíjejí prosté hledání podřetězce,
  proto se obě strany normalizují na holý text.
*/
function normalizuj(text: string): string {
  return text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;| /g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

type Vysledok = { sekcia: string; pole: string; hodnota: string; kde: string };
const chybajuce: Vysledok[] = [];
const najdene: Vysledok[] = [];

async function skontroluj(
  sekcia: string,
  pole: string,
  hodnota: unknown,
  cesta: string,
) {
  if (typeof hodnota !== "string" || hodnota.trim() === "") return;

  const html = normalizuj(await stiahni(cesta));
  const hladane = normalizuj(hodnota);
  // Delší texty stačí ověřit podle začátku — konec bývá zkrácený
  const vzorka = hladane.length > 60 ? hladane.slice(0, 60) : hladane;

  const zaznam = { sekcia, pole, hodnota: vzorka, kde: cesta };
  if (html.includes(vzorka)) najdene.push(zaznam);
  else chybajuce.push(zaznam);
}

async function main() {
  console.log(`Kontroluji ${ZAKLAD}\n`);

  // ── Sporty ───────────────────────────────────────────────────────────
  const { data: sporty } = await db
    .from("sports")
    .select(
      `slug, label, strip_label,
       sport_details ( pill_label, title, description, video_youtube_id ),
       sport_topics ( label, deleted_at ),
       sport_services ( label, description, deleted_at,
         service_entries ( location, schedule, description, registration_url, deleted_at ) )`,
    )
    .is("deleted_at", null)
    .eq("is_active", true);

  for (const s of sporty ?? []) {
    const cesta = `/sporty/${s.slug}`;
    const kde = `sport ${s.slug}`;
    await skontroluj(kde, "Název sportu", s.label, "/");
    await skontroluj(kde, "Krátký název", s.strip_label, cesta);

    const d = s.sport_details as unknown as {
      pill_label: string;
      title: string;
      description: string;
      video_youtube_id: string | null;
    } | null;
    if (d) {
      await skontroluj(kde, "Štítek nad nadpisem", d.pill_label, cesta);
      await skontroluj(kde, "Nadpis", d.title, cesta);
      await skontroluj(kde, "Popis", d.description, cesta);
      await skontroluj(kde, "Video", d.video_youtube_id, cesta);
    }

    for (const t of (s.sport_topics ?? []) as { label: string; deleted_at: string | null }[]) {
      if (!t.deleted_at) await skontroluj(kde, "Cíl kurzu", t.label, cesta);
    }

    type Sluzba = {
      label: string;
      description: string;
      deleted_at: string | null;
      service_entries: {
        location: string;
        schedule: string;
        description: string;
        registration_url: string | null;
        deleted_at: string | null;
      }[];
    };
    for (const sv of (s.sport_services ?? []) as Sluzba[]) {
      if (sv.deleted_at) continue;
      await skontroluj(kde, "Typ kurzu", sv.label, cesta);
      /*
        Popis typu kurzu se ukáže až po kliknutí na jeho záložku, takže
        v prvním vykreslení stránky je jen u toho prvního. Kontrolujeme
        proto jen ten — u ostatních by hlásil chybu, která žádná není.
      */
      if (sv === (s.sport_services ?? [])[0]) {
        await skontroluj(kde, "Popis typu kurzu", sv.description, cesta);
      }
      for (const e of sv.service_entries ?? []) {
        if (e.deleted_at) continue;
        await skontroluj(kde, "Lokalita — místo", e.location, cesta);
        await skontroluj(kde, "Lokalita — termín", e.schedule, cesta);
        await skontroluj(kde, "Lokalita — popis", e.description, cesta);
        await skontroluj(kde, "Lokalita — přihláška", e.registration_url, cesta);
      }
    }
  }

  // ── Tábory ───────────────────────────────────────────────────────────
  const T = "/primestske-tabory";
  const { data: kategorie } = await db
    .from("camp_categories")
    .select("label, summary, price_from, age_range, camp_locations ( location, description, registration_url, deleted_at )")
    .is("deleted_at", null);

  for (const k of kategorie ?? []) {
    await skontroluj("tábory", "Zaměření — název", k.label, T);
    await skontroluj("tábory", "Zaměření — popis", k.summary, T);
    await skontroluj("tábory", "Zaměření — cena od", k.price_from, T);
    await skontroluj("tábory", "Zaměření — věk", k.age_range, T);
    for (const l of (k.camp_locations ?? []) as {
      location: string;
      description: string | null;
      registration_url: string | null;
      deleted_at: string | null;
    }[]) {
      if (l.deleted_at) continue;
      await skontroluj("tábory", "Termín — místo", l.location, T);
      await skontroluj("tábory", "Termín — popis", l.description, T);
      await skontroluj("tábory", "Termín — přihláška", l.registration_url, T);
    }
  }

  for (const [tabulka, polia, popis] of [
    ["camp_schedule_items", ["time_label", "activity"], "Program dne"],
    ["camp_price_items", ["text"], "Cena zahrnuje"],
    ["camp_why_cards", ["title", "text"], "Proč k nám"],
    ["testimonials", ["quote", "author"], "Reference"],
  ] as [string, string[], string][]) {
    const { data } = await db.from(tabulka).select(polia.join(", ")).is("deleted_at", null);
    for (const r of (data ?? []) as unknown as Record<string, string>[]) {
      for (const p of polia) await skontroluj("tábory", `${popis} — ${p}`, r[p], T);
    }
  }

  // ── Galerie ──────────────────────────────────────────────────────────
  const { data: alba } = await db
    .from("gallery_albums")
    .select("title, date_range, url")
    .is("deleted_at", null);
  for (const a of alba ?? []) {
    await skontroluj("galerie", "Album — název", a.title, "/galerie");
    await skontroluj("galerie", "Album — období", a.date_range, "/galerie");
    await skontroluj("galerie", "Album — odkaz", a.url, "/galerie");
  }

  // ── Tým ──────────────────────────────────────────────────────────────
  const { data: tim } = await db
    .from("team_members")
    .select("name, bio, member_type")
    .is("deleted_at", null)
    .eq("is_published", true);
  for (const c of tim ?? []) {
    await skontroluj("tým", "Jméno", c.name, "/organizace");
    await skontroluj("tým", "Popis", c.bio, "/organizace");
  }

  // ── Stránky ──────────────────────────────────────────────────────────
  const CESTY: Record<string, string> = {
    "pripoj-se-k-nam": "/pripoj-se-k-nam",
    kontakt: "/kontakt",
    "krouzky-pro-deti": "/krouzky-pro-deti",
    "individualni-vyuka": "/individualni-vyuka",
    "kurzy-pro-dospele": "/kurzy-pro-dospele",
    "jednodenni-akce": "/jednodenni-akce",
    eshop: "/eshop",
    "vseobecne-podminky": "/vseobecne-podminky",
  };
  const { data: stranky } = await db.from("pages").select("slug, blocks").is("deleted_at", null);
  for (const s of stranky ?? []) {
    const cesta = CESTY[s.slug as string];
    if (!cesta) continue;
    for (const [kluc, hodnota] of Object.entries((s.blocks ?? {}) as Record<string, unknown>)) {
      if (Array.isArray(hodnota)) {
        for (const polozka of hodnota) {
          await skontroluj(`stránka ${s.slug}`, kluc, polozka, cesta);
        }
      } else {
        await skontroluj(`stránka ${s.slug}`, kluc, hodnota, cesta);
      }
    }
  }

  // ── Nastavení ────────────────────────────────────────────────────────
  const { data: nastavenia } = await db.from("settings").select("key, value");
  for (const n of nastavenia ?? []) {
    if (n.key === "contact") {
      const v = n.value as { email?: string; phones?: string[] };
      await skontroluj("nastavení", "E-mail", v.email, "/kontakt");
      for (const t of v.phones ?? []) {
        await skontroluj("nastavení", "Telefon", t, "/kontakt");
      }
    }
    if (n.key === "socials") {
      for (const [siet, url] of Object.entries(n.value as Record<string, string>)) {
        await skontroluj("nastavení", `Síť — ${siet}`, url, "/");
      }
    }
  }

  // ── Výpis ────────────────────────────────────────────────────────────
  console.log(`✅ Nalezeno na webu:  ${najdene.length}`);
  console.log(`❌ Nenalezeno:        ${chybajuce.length}\n`);

  if (chybajuce.length > 0) {
    const podlaPoli = new Map<string, Vysledok[]>();
    for (const c of chybajuce) {
      const kluc = `${c.pole}`;
      podlaPoli.set(kluc, [...(podlaPoli.get(kluc) ?? []), c]);
    }
    console.log("Pole, jejichž hodnota se na webu nenašla:\n");
    for (const [pole, zoznam] of [...podlaPoli].sort((a, b) => b[1].length - a[1].length)) {
      console.log(`  ${pole}  (${zoznam.length}×)`);
      console.log(`      např. „${zoznam[0].hodnota}“ — hledáno na ${zoznam[0].kde}`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
