/*
  Naplní tabuľku `pages` textami, ktoré sú dnes napevno v komponentoch.

  Púšťa sa raz. Existujúce riadky nepremaže — keby ho niekto spustil
  druhýkrát, o rozpracované zmeny klienta by prišiel.
*/
import { loadEnv, admin } from "./lib/seed-utils";

loadEnv();

type Texty = Record<string, string | string[]>;

const OBSAH: { slug: string; title: string; texty: Texty }[] = [
  {
    slug: "pripoj-se-k-nam",
    title: "Připoj se k nám",
    texty: {
      pill: "Kariéra",
      heading: "Připoj se k nám",
      lead: "Do našeho týmu hledáme nové instruktory pro letní příměstské tábory. Užíváš si práci spojenou se sportem, zábavou a prima lidmi? Přes léto pořádáme desítky táborů se zaměřením na inline bruslení, cyklistiku, kanoistiku, paddleboardy a freestyle koloběžky — přidej se k nám.",
      offers_heading: "Co ti nabízíme",
      offers: [
        "Práci v přátelském kolektivu",
        "Školení didaktiky sportu a sportovních her",
        "Mzdu ve výši 120–155 Kč na hodinu",
        "Firemní benefity — trička, sleva na brusle a sportovní vybavení",
        "Možnost výběru termínu i lokality — jeden týden nebo celé prázdniny",
        "Práci na DPP nebo živnostenský list",
        "Časté stmelovací akce pro celý tým",
      ],
      expectations_heading: "Co od tebe očekáváme",
      expectations: [
        "Aktivní a pracovitý přístup",
        "Vysokou sportovní úroveň",
        "Spolehlivost",
        "Zkušenost s prací s dětmi, trenérstvím nebo profesionálním sportem",
        "Ochotu pracovat celý táborový turnus — 5 dní v kuse, 8:00–17:00",
        "Aktivní účast na firemních školeních",
        "Vůdčí schopnosti",
      ],
      steps_heading: "Jak se přihlásit",
      step1_title: "Napiš nám",
      step1_text:
        "Pošli e-mail na info@inlineskola.cz a přilož životopis se svými sportovními zkušenostmi.",
      step2_title: "Osobní setkání",
      step2_text:
        "Pozveme tě na neformální setkání, kde si popovídáme a poznáme se navzájem.",
      step3_title: "Začínáme",
      step3_text:
        "Projdeš zaškolením v didaktice sportu a začneš pracovat s prvními svěřenci na táboře.",
    },
  },
  {
    slug: "kontakt",
    title: "Kontakt",
    texty: {
      pill: "Kontakt",
      heading: "Ozvěte se nám",
      lead: "Máte dotaz ke kurzům, táborům nebo něčemu jinému? Napište nám, ozveme se co nejdřív.",
      form_heading: "Napište nám",
      form_note: "Odpovídáme obvykle do dvou pracovních dnů.",
    },
  },
  {
    slug: "krouzky-pro-deti",
    title: "Kroužky pro děti",
    texty: {
      pill: "Kroužky",
      heading: "Kroužky pro děti",
      lead: "Pravidelné kroužky inline bruslení, koloběžek a dalších sportů pro děti od 5 let. Učíme zábavnou a hravou formou pod dohledem zkušených instruktorů.",
    },
  },
  {
    slug: "individualni-vyuka",
    title: "Individuální výuka",
    texty: {
      pill: "Individuální",
      heading: "Individuální výuka",
      lead: "Výuka přizpůsobená přesně vám. Termíny dle dohody, tempo dle vašich potřeb. Ideální pro rychlý pokrok nebo specifické cíle.",
      price: "",
      price_note: "",
    },
  },
  {
    slug: "kurzy-pro-dospele",
    title: "Kurzy pro dospělé",
    texty: {
      pill: "Dospělí",
      heading: "Kurzy pro dospělé",
      lead: "Nikdy není pozdě naučit se bruslit. Naše kurzy pro dospělé jsou vedeny s respektem k vašemu tempu a v příjemné přátelské atmosféře.",
    },
  },
  {
    slug: "jednodenni-akce",
    title: "Jednodenní akce",
    texty: {
      pill: "Akce",
      heading: "Jednodenní akce",
      lead: "Intenzivní jednodenní akce pro začátečníky i pokročilé. Skvělý způsob jak vyzkoušet nový sport nebo zdokonalit svou techniku.",
    },
  },
  {
    slug: "eshop",
    title: "E-shop",
    texty: {
      pill: "Eshop",
      heading: "Eshop",
      lead: "Připravujeme pro vás e-shop s brusle­mi, helmami, chrániči a příslušenstvím.",
    },
  },
  {
    slug: "vseobecne-podminky",
    title: "Všeobecné podmínky",
    texty: {
      pill: "Podmínky",
      heading: "Všeobecné podmínky",
      lead: "Podmínky přihlášení, platby a storna pro kurzy, tábory a jednodenní akce.",
    },
  },
];

async function main() {
  const db = admin();

  const { data: existujuce } = await db.from("pages").select("slug");
  const uzTam = new Set(((existujuce ?? []) as { slug: string }[]).map((r) => r.slug));

  let pridane = 0;
  for (const s of OBSAH) {
    if (uzTam.has(s.slug)) {
      console.log(`  přeskočeno (už existuje): ${s.slug}`);
      continue;
    }

    const { error } = await db.from("pages").insert({
      slug: s.slug,
      title: s.title,
      blocks: s.texty,
      is_system: true,
      is_published: true,
    });

    if (error) throw new Error(`${s.slug}: ${error.message}`);
    console.log(`  ✓ ${s.slug}`);
    pridane += 1;
  }

  console.log(`\nHotovo — přidáno ${pridane} stránek.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
