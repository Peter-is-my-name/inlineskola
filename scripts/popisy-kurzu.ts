/*
  Popisy typů kurzů.

  Zobrazují se na stránce sportu mezi záložkami a výběrem lokality —
  klient si je vyžádal, aby návštěvník po kliknutí hned věděl, o co jde.

  Texty jsou převzaté ze starého webu, ale ne mechanicky. Několik starých
  stránek popisovalo něco jiného, než na co byla navěšená (individuální
  výuka textem o jednodenním campu), jiné obsahovaly propadlé termíny
  („první lekce 24. 11. 2018") nebo odkaz na cizí web. Takové se
  nepřevzaly. Kde vlastní text neexistoval, je označený návrh k odsouhlasení.

  Nepřepisuje to, co už je vyplněné.
*/
import { loadEnv, admin } from "./lib/seed-utils";
loadEnv();

type Popis = { sport: string; typ: string; text: string; zdroj: string };

const POPISY: Popis[] = [
  // ── inline bruslení ────────────────────────────────────────────────
  {
    sport: "brusleni", typ: "Kroužky", zdroj: "/krouzek",
    text: "Na jaře a na podzim probíhají inline kroužky v několika lokalitách každé odpoledne.\n\nBruslení je obrovská zábava a je mnohem zábavnější, když se to na nich umí. Pro naučení inline bruslení je ideální dětský věk, zároveň se děti ve skupince vzájemně podporují a hecují. Výuka probíhá zábavnou formou, aby se děti co nejvíce zlepšily a bavily se.",
  },
  {
    sport: "brusleni", typ: "Příměstské tábory", zdroj: "/primestske-tabory-vse",
    text: "Nenechte Vaše děti zahálet doma! Na sportovním příměstském táboře se naučí mnoho nového a dostanou se do skvělé fyzické kondice. Tábor je zaměřen na základní sportovní dovednosti a doplněný o spoustu dalších pohybových aktivit.",
  },
  {
    sport: "brusleni", typ: "Jednodenní campy", zdroj: "/inline-kurz-pro-deti",
    text: "Na celý den se postaráme o Vaše dítě, naučíme ho perfektně bruslit a zažije spoustu zábavy.\n\nVýuka probíhá po skupinkách zábavnou a hravou formou. Dále si zkusíme různé míčové hry na hřišti a uděláme krátký výlet na bruslích po blízkém okolí.",
  },
  {
    sport: "brusleni", typ: "Kurzy pro dospělé", zdroj: "/kurzy-inline-brusleni",
    text: "Společně se naučíme spoustu nových věcí. Kurzy bruslení probíhají ve skupině 5–10 osob, v přátelské atmosféře a tempem, které vyhovuje začátečníkům i těm, kdo se chtějí zlepšit.",
  },
  {
    sport: "brusleni", typ: "Individuální výuka", zdroj: "NÁVRH",
    text: "Lekce jen pro vás nebo pro vaše dítě. Instruktor se věnuje jedinému člověku, takže se postupuje přesně tím tempem a k těm dovednostem, které potřebujete. Termín i místo si domluvíme podle vás.",
  },
  {
    sport: "brusleni", typ: "Závody", zdroj: "/detske-zavody-v-inline-brusleni-cerny-most-praha-14",
    text: "Přijďte si zazávodit, naučit se novým trikům nebo si užít skvělé odpoledne s celou rodinou.",
  },
  {
    sport: "brusleni", typ: "Pro školy a školky", zdroj: "/inline-brusleni-pro-skolky",
    text: "Pro školky jsme připravili kurzy inline bruslení — po dohodě přímo v areálu školky nebo v blízkém parku. Během týdenního kurzu se děti naučí krásně bruslit: zvládnou jízdu vpřed, zatáčení i zastavení a přestanou tolik padat. Získají jistotu a bruslení si užijí.",
  },

  // ── freestyle koloběžky ────────────────────────────────────────────
  {
    sport: "freestyle-kolobezky", typ: "Kroužky", zdroj: "/scootskola",
    text: "Freestyle koloběžky jsou velmi oblíbené mezi nebojácnými mladými jezdci, kteří zkouší nejrůznější triky. Připravili jsme kroužek pro děti, které se chtějí v koloběžkování zlepšovat a naučit se hodně nových triků. Kroužek vedou zkušení instruktoři, kteří trénují už několik let.",
  },
  {
    sport: "freestyle-kolobezky", typ: "Příměstské tábory", zdroj: "/primestsky-tabor-freestyle-kolobezky",
    text: "Nenechte Vaše děti zahálet doma — na freestyle koloběžkovém příměstském táboře se naučí mnoho nového a zažijí spoustu zábavy a adrenalinu.",
  },
  {
    sport: "freestyle-kolobezky", typ: "Jednodenní campy", zdroj: "/scooter-camp",
    text: "Co děti za jeden den zažijí? Především se naučí dobře jezdit na koloběžce. Výuka probíhá po skupinkách zábavnou formou, vše pod dohledem několika instruktorů.",
  },
  {
    sport: "freestyle-kolobezky", typ: "Individuální výuka", zdroj: "NÁVRH",
    text: "Hodina jen s instruktorem, ať už jde o první metry na koloběžce, nebo o konkrétní trik ve skateparku. Postupuje se přesně tím tempem, které jezdci vyhovuje.",
  },

  // ── lední bruslení ─────────────────────────────────────────────────
  {
    sport: "ledni-brusleni", typ: "Kroužky", zdroj: "/krouzky-ledniho-brusleni",
    text: "Kroužky pořádáme na několika kluzištích v Praze, na pronajaté ploše nebo v rámci veřejného bruslení. Děti se ve skupince naučí základní bruslařské techniky — jak se správně rozjet, zatočit i zastavit. Na jednoho instruktora připadá nejvýš osm dětí, aby se dostalo na každého.",
  },
  {
    sport: "ledni-brusleni", typ: "Kurzy pro děti a dospělé", zdroj: "/kurz-ledniho-brusleni-dospele",
    text: "Pro dospělé nabízíme kurzy bruslení v Praze. Kurz je vhodný i pro úplné začátečníky, kteří si nejsou jistí ani v jízdě dopředu.",
  },
  {
    sport: "ledni-brusleni", typ: "Individuální výuka", zdroj: "/individualni-ledni",
    text: "Lední bruslení je velmi populární sport, při kterém se dá skvěle relaxovat i se pořádně zapotit. Pro dobrý požitek z bruslení je ale důležité umět alespoň základní techniku — s tou vám rádi pomůžeme.",
  },
  {
    sport: "ledni-brusleni", typ: "Pro školy a školky", zdroj: "/ledni-brusleni-pro-skolky",
    text: "Pro školky jsme připravili kurzy ledního bruslení v průběhu zimních měsíců. Probíhají v pronajatých kluzištích a halách v Praze. Během týdenního kurzu děti zvládnou jízdu vpřed, zatáčení i zastavení a přestanou tolik padat.",
  },

  // ── paddleboardy ───────────────────────────────────────────────────
  {
    sport: "paddleboardy", typ: "Výlety", zdroj: "/kurzy-na-paddleboardu",
    text: "Nabízíme několik variant výletů na paddleboardech v krásných lokalitách v okolí Prahy. Vše vám vysvětlíme a veškeré vybavení zapůjčíme — stačí přijít.",
  },
  {
    sport: "paddleboardy", typ: "Příměstské tábory", zdroj: "/paddleboard-tabor",
    text: "Paddleboardový příměstský tábor je kombinací putovního a příměstského tábora. Během pětidenního turnusu stráví děti většinu času na řekách mimo Prahu. Naučí se skvěle ovládat paddleboard i další vodácké dovednosti, program doplní pohybové aktivity.",
  },

  // ── kanoistika ─────────────────────────────────────────────────────
  {
    sport: "kanoistika", typ: "Výlety", zdroj: "/vodacke-vylety",
    text: "Organizujeme jednodenní výlety na kánoích pro děti i rodiče. Společně se na řece naučíme základní vodácké dovednosti — pádlování, kormidlování kánoe a sjíždění jezů. Vyrážíme z Prahy na některou z okolních řek, úsek do 18 kilometrů.",
  },
  {
    sport: "kanoistika", typ: "Příměstské tábory", zdroj: "/vodacky-primestsky-tabor",
    text: "Vodácký příměstský tábor, na kterém se děti naučí ovládat kánoe, rafty, paddleboardy i kajaky. Zkusí si ale také míčové a kooperační hry nebo lanové překážky. Bereme i naprosté vodácké nováčky.",
  },
  {
    sport: "kanoistika", typ: "Pro školy", zdroj: "/krouzek-paddleboardu-pro-skoly",
    text: "Paddleboard je jednoduché plavidlo, které je mezi dětmi velmi oblíbené a zároveň ideální pro naučení základních technik pádlování. Děti se naučí správně pádlovat, kormidlovat a bezpečně se pohybovat na vodě.",
  },

  // ── lyžování ───────────────────────────────────────────────────────
  {
    sport: "lyzovani", typ: "Kroužky", zdroj: "/krouzky-lyzovani-chotouni",
    text: "Pro školy a školky pořádáme odpolední kroužky v lyžařském areálu na Chotouni. Kurzy jsou ve dvouhodinových blocích jednou týdně a jsou zaměřené na to, aby děti zvládly bezpečně zastavit smýkaným obloukem a zlepšily svůj styl.",
  },
  {
    sport: "lyzovani", typ: "Jednodenní campy", zdroj: "/jednodenni-lyzarsky-kurz-pro-deti",
    text: "Pro děti organizujeme velice oblíbené jednodenní lyžařské výlety. Celý den jsou pod dohledem zkušených instruktorů v areálech Herlíkovice a Bubákov v Krkonoších. Za den se krásně vylyžují a přestanou se bát i prudších kopců.",
  },
  {
    sport: "lyzovani", typ: "Individuální výuka", zdroj: "NÁVRH",
    text: "Lekce jen s instruktorem, na míru lyžaři i jeho úrovni. Hodí se pro úplné začátečníky, kteří chtějí na svah bezpečně, i pro pokročilé, kteří potřebují doladit techniku.",
  },

  // ── cyklistika ─────────────────────────────────────────────────────
  {
    sport: "cyklistika", typ: "Kroužky", zdroj: "/krouzky-cyklistiky-2",
    text: "Kroužky cyklistiky jsou to pravé pro vybití energie a zlepšení techniky na kole. Chceme v dětech vybudovat radost z pohybu a cyklistiky pomocí zajímavých tréninků a výletů.",
  },
  {
    sport: "cyklistika", typ: "Individuální výuka", zdroj: "/individualni-vyuka-cyklistiky",
    text: "Individuální výuka cyklistiky je vhodná zejména pro děti, které se učí první metry jízdy na kole.\n\nInstruktor se věnuje jenom vám, takže se zaměříme přesně na to, co se chcete naučit — ať už jde o jakoukoli cyklistickou dovednost.",
  },
  {
    sport: "cyklistika", typ: "Příměstské tábory", zdroj: "/cyklisticky-tabor",
    text: "Na sportovním cyklistickém příměstském táboře se děti naučí mnoho nového a dostanou se do skvělé fyzické kondice. Tábor je zaměřený převážně na cyklistiku, program je ale významně doplněný o spoustu dalších sportovních aktivit.",
  },
];

async function main() {
  const db = admin();
  const { data } = await db
    .from("sport_services")
    .select("id, label, description, sports ( slug )")
    .is("deleted_at", null);
  const riadky = ((data as any[]) ?? []);

  let zapsane = 0;
  const nespárované: string[] = [];
  const nedotknuté: string[] = [];

  for (const p of POPISY) {
    const r = riadky.find(
      (x) => x.sports?.slug === p.sport && x.label === p.typ,
    );
    if (!r) { nespárované.push(`${p.sport} / ${p.typ}`); continue; }
    if (String(r.description ?? "").trim()) {
      nedotknuté.push(`${p.sport} / ${p.typ}`); continue;
    }
    const { error } = await db
      .from("sport_services")
      .update({ description: p.text })
      .eq("id", r.id);
    if (error) { console.log("!!", p.sport, p.typ, error.message); continue; }
    zapsane += 1;
  }

  console.log(`\nzapsáno popisů: ${zapsane} / ${POPISY.length}`);
  if (nedotknuté.length) console.log("už vyplněné (nedotčeno):", nedotknuté.join(", "));
  if (nespárované.length) console.log("nenalezený typ kurzu:", nespárované.join(", "));

  const navrhy = POPISY.filter((p) => p.zdroj === "NÁVRH");
  console.log(`\nvlastní návrh (klient ať potvrdí) — ${navrhy.length}:`);
  for (const n of navrhy) console.log(`  • ${n.sport} / ${n.typ}`);

  const { data: po } = await db
    .from("sport_services").select("description").is("deleted_at", null);
  const prazdne = ((po as any[]) ?? []).filter((x) => !String(x.description ?? "").trim());
  console.log(`\nbez popisu zůstalo: ${prazdne.length}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
