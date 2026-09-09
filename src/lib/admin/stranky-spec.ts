/*
  Editovateľné texty podstránok.

  Návrh stránok zostáva v kóde — je to vlastný dizajn, nie skladačka
  blokov, a klient ho meniť nepotrebuje. Meniť potrebuje texty. Preto tu
  má každá stránka pomenované miesta, ktoré sa dajú prepísať; rozloženie,
  farby a ilustrácie zostávajú nedotknuté.

  Typ `zoznam` je odrážkový zoznam. V editore sa píše jeden riadok = jedna
  odrážka, čo je pre neprogramátora najprirodzenejšie.
*/
export type TypSlotu = "text" | "odstavec" | "zoznam" | "video";

export type Slot = {
  name: string;
  label: string;
  typ: TypSlotu;
  hint?: string;
  maxDlzka?: number;
};

export type SekciaStranky = {
  nadpis: string;
  popis?: string;
  sloty: Slot[];
};

export type SpecStranky = {
  slug: string;
  nazov: string;
  /** Adresa na verejnom webe. */
  cesta: string;
  popis: string;
  sekcie: SekciaStranky[];
  /**
   * Stránka má i seznam karet (tabulka `page_cards`). Editor je pak
   * ukáže pod texty.
   */
  karty?: { karta?: string; krok?: string };
};

/*
  Podstránky „Dále nabízíme" mají všechny stejnou stavbu: štítek, nadpis,
  úvod, karty, pod nimi buď kroky, nebo odrážky, žlutý rámeček s údaji a
  tlačítko. Popis stavby je proto jeden a liší se jen popisky.
*/
const daleNabizime = (opts: {
  kartyLabel: string;
  krokyLabel?: string;
  odrazkyLabel?: string;
}): SekciaStranky[] => [
  {
    nadpis: "Úvod",
    sloty: [
      { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 150 },
      { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
      {
        name: "lead",
        label: "Úvodní odstavec",
        typ: "odstavec",
        maxDlzka: 5000,
        hint: "První, co návštěvník přečte.",
      },
      {
        name: "icon",
        label: "Ikona (emoji)",
        typ: "text",
        maxDlzka: 8,
        hint: "Jedno emoji, např. 🎉 — ukáže se ve štítku nad nadpisem a na rozcestníku. Prázdné = výchozí ikona.",
      },
    ],
  },
  {
    nadpis: "Nadpisy sekcí",
    popis: "Samotný obsah karet se upravuje níž.",
    sloty: [
      {
        name: "cards_heading",
        label: `Nadpis nad ${opts.kartyLabel}`,
        typ: "text",
        maxDlzka: 300,
      },
      ...(opts.krokyLabel
        ? [
            {
              name: "steps_heading",
              label: `Nadpis nad ${opts.krokyLabel}`,
              typ: "text" as const,
              maxDlzka: 300,
            },
          ]
        : []),
      ...(opts.odrazkyLabel
        ? [
            {
              name: "bullets_heading",
              label: `Nadpis nad ${opts.odrazkyLabel}`,
              typ: "text" as const,
              maxDlzka: 300,
            },
            {
              name: "bullets",
              label: opts.odrazkyLabel,
              typ: "zoznam" as const,
              hint: "Jeden bod na vlastní řádek.",
            },
          ]
        : []),
      {
        name: "info_heading",
        label: "Nadpis nad žlutým rámečkem",
        typ: "text",
        maxDlzka: 300,
        hint: "Nechte prázdné, pokud rámeček nadpis mít nemá.",
      },
      {
        name: "info",
        label: "Údaje ve žlutém rámečku",
        typ: "zoznam",
        hint: "Jeden údaj na řádek. Text před dvojtečkou se sám zvýrazní — například „Platnost: 12 měsíců“.",
      },
    ],
  },
  {
    nadpis: "Tlačítko a vyhledávače",
    sloty: [
      {
        name: "cta_label",
        label: "Text tlačítka dole",
        typ: "text",
        maxDlzka: 150,
      },
      {
        name: "meta_title",
        label: "Název ve výsledcích vyhledávání",
        typ: "text",
        maxDlzka: 300,
        hint: "Za název se sám doplní „| Inlineškola.cz“.",
      },
      {
        name: "meta_description",
        label: "Popis ve výsledcích vyhledávání",
        typ: "odstavec",
        maxDlzka: 400,
        hint: "Dvě věty, které Google ukáže pod odkazem.",
      },
    ],
  },
];

const nadpisALead = (kdePopis: string): Slot[] => [
  {
    name: "pill",
    label: "Štítek nad nadpisem",
    typ: "text",
    maxDlzka: 150,
    hint: "Krátké slovo v barevném rámečku.",
  },
  { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
  {
    name: "lead",
    label: "Úvodní odstavec",
    typ: "odstavec",
    maxDlzka: 5000,
    hint: kdePopis,
  },
];

export const STRANKY: SpecStranky[] = [
  {
    slug: "home",
    nazov: "Úvodní stránka",
    cesta: "/",
    popis: "Video v horní části úvodní stránky.",
    sekcie: [
      {
        nadpis: "Video",
        popis: "Ostatní texty úvodní stránky jsou zatím součástí návrhu.",
        sloty: [
          {
            name: "video",
            label: "Video z YouTube",
            typ: "video",
            hint: "Vložte odkaz na video. Bez něj se ukáže jen fotka bez tlačítka přehrání.",
          },
        ],
      },
    ],
  },

  {
    slug: "primestske-tabory",
    nazov: "Příměstské tábory",
    cesta: "/primestske-tabory",
    popis: "Hlavní stránka táborů — úvod, video a nadpisy sekcí.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 150 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
          {
            name: "video",
            label: "Video z YouTube",
            typ: "video",
            hint: "Vložte odkaz na video. Nechte prázdné, pokud video nechcete.",
          },
          {
            name: "lead",
            label: "Úvodní text",
            typ: "odstavec",
            maxDlzka: 8000,
            hint: "Zobrazuje se pod videem. Prázdný řádek oddělí odstavce.",
          },
        ],
      },
      {
        nadpis: "Nadpisy sekcí",
        popis: "Pořadí sekcí je dané, měnit jde jen jejich nadpisy.",
        sloty: [
          { name: "offering_heading", label: "Zaměření a lokality", typ: "text", maxDlzka: 300 },
          { name: "why_heading", label: "Proč naše tábory", typ: "text", maxDlzka: 300 },
          { name: "schedule_heading", label: "Jak vypadá den", typ: "text", maxDlzka: 300 },
          {
            name: "schedule_note",
            label: "Poznámka pod programem",
            typ: "odstavec",
            maxDlzka: 2000,
          },
          { name: "price_heading", label: "Co je v ceně", typ: "text", maxDlzka: 300 },
          { name: "testimonials_heading", label: "Co říkají rodiče", typ: "text", maxDlzka: 300 },
          { name: "gallery_heading", label: "Fotogalerie", typ: "text", maxDlzka: 300 },
          {
            name: "gallery_lead",
            label: "Text u fotogalerie",
            typ: "odstavec",
            maxDlzka: 3000,
          },
        ],
      },
    ],
  },

  {
    slug: "pripoj-se-k-nam",
    nazov: "Připoj se k nám",
    cesta: "/pripoj-se-k-nam",
    popis: "Nábor instruktorů na letní tábory.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: nadpisALead("První, co uchazeč přečte. Pár vět o tom, koho hledáte."),
      },
      {
        nadpis: "Co nabízíme",
        popis: "Jeden řádek = jedna odrážka.",
        sloty: [
          { name: "offers_heading", label: "Nadpis sekce", typ: "text", maxDlzka: 300 },
          {
            name: "offers",
            label: "Seznam toho, co nabízíte",
            typ: "zoznam",
            hint: "Mzdu, benefity, školení… Každý bod na vlastní řádek.",
          },
        ],
      },
      {
        nadpis: "Co očekáváme",
        popis: "Jeden řádek = jedna odrážka.",
        sloty: [
          {
            name: "expectations_heading",
            label: "Nadpis sekce",
            typ: "text",
            maxDlzka: 300,
          },
          {
            name: "expectations",
            label: "Seznam požadavků",
            typ: "zoznam",
            hint: "Co od instruktora čekáte. Každý bod na vlastní řádek.",
          },
        ],
      },
      {
        nadpis: "Jak se přihlásit",
        sloty: [
          { name: "steps_heading", label: "Nadpis sekce", typ: "text", maxDlzka: 300 },
          {
            name: "step1_title",
            label: "1. krok — nadpis",
            typ: "text",
            maxDlzka: 250,
          },
          { name: "step1_text", label: "1. krok — text", typ: "odstavec", maxDlzka: 5000 },
          {
            name: "step2_title",
            label: "2. krok — nadpis",
            typ: "text",
            maxDlzka: 250,
          },
          { name: "step2_text", label: "2. krok — text", typ: "odstavec", maxDlzka: 5000 },
          {
            name: "step3_title",
            label: "3. krok — nadpis",
            typ: "text",
            maxDlzka: 250,
          },
          { name: "step3_text", label: "3. krok — text", typ: "odstavec", maxDlzka: 5000 },
        ],
      },
    ],
  },

  {
    slug: "kontakt",
    nazov: "Kontakt",
    cesta: "/kontakt",
    popis: "Kontaktní údaje a formulář.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 150 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
        ],
      },
      {
        nadpis: "Formulář",
        popis: "Text vedle kontaktního formuláře.",
        sloty: [
          {
            name: "form_heading",
            label: "Nadpis u formuláře",
            typ: "text",
            maxDlzka: 300,
          },
          {
            name: "form_note",
            label: "Text pod nadpisem",
            typ: "odstavec",
            maxDlzka: 5000,
          },
        ],
      },
    ],
  },

  {
    slug: "krouzky-pro-deti",
    nazov: "Kroužky pro děti",
    cesta: "/krouzky-pro-deti",
    popis: "Přehled pravidelných kroužků.",
    sekcie: [
      { nadpis: "Úvod", sloty: nadpisALead("Pro koho kroužky jsou a co dětem dají.") },
    ],
  },

  {
    slug: "individualni-vyuka",
    nazov: "Individuální výuka",
    cesta: "/individualni-vyuka",
    popis: "Soukromé lekce s instruktorem.",
    sekcie: [
      { nadpis: "Úvod", sloty: nadpisALead("Komu se individuální lekce hodí.") },
    ],
  },

  {
    slug: "kurzy-pro-dospele",
    nazov: "Kurzy pro dospělé",
    cesta: "/kurzy-pro-dospele",
    popis: "Kurzy pro dospělé začátečníky i pokročilé.",
    sekcie: [
      { nadpis: "Úvod", sloty: nadpisALead("Že se bruslit dá naučit v každém věku.") },
    ],
  },

  {
    slug: "jednodenni-akce",
    nazov: "Jednodenní akce",
    cesta: "/jednodenni-akce",
    popis: "Campy, závody a akce na jeden den.",
    sekcie: [
      { nadpis: "Úvod", sloty: nadpisALead("Co jednodenní akce obnáší.") },
    ],
  },

  {
    slug: "eshop",
    nazov: "E-shop",
    cesta: "/eshop",
    popis: "Vybavení a merch.",
    sekcie: [
      { nadpis: "Úvod", sloty: nadpisALead("Co u vás jde koupit.") },
    ],
  },

  {
    slug: "dale-nabizime",
    nazov: "Dále nabízíme — rozcestník",
    cesta: "/dale-nabizime",
    popis: "Úvod rozcestníku. Karty se skládají z textů jednotlivých stránek.",
    sekcie: [
      {
        nadpis: "Úvod",
        popis: "Nadpisy a popisky na kartách se berou z jednotlivých stránek — upravují se tam.",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 150 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
          {
            name: "lead",
            label: "Úvodní odstavec",
            typ: "odstavec",
            maxDlzka: 5000,
          },
        ],
      },
      {
        nadpis: "Pro vyhledávače",
        sloty: [
          {
            name: "meta_title",
            label: "Název ve výsledcích vyhledávání",
            typ: "text",
            maxDlzka: 300,
            hint: "Za název se sám doplní „| Inlineškola.cz“.",
          },
          {
            name: "meta_description",
            label: "Popis ve výsledcích vyhledávání",
            typ: "odstavec",
            maxDlzka: 400,
          },
        ],
      },
    ],
  },

  {
    slug: "vseobecne-podminky",
    nazov: "Všeobecné podmínky",
    cesta: "/vseobecne-podminky",
    popis: "Obchodní podmínky kurzů a táborů.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 150 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 300 },
        ],
      },
    ],
  },
];

/*
  Šablony, podle kterých si klient vytváří vlastní stránky.

  Zatím jedna: „Nabídka" — rozvržení sekce „Dále nabízíme". Další se
  přidá tady a v `specSablony`, nikde jinde.
*/
export const SABLONY = {
  nabidka: {
    nazov: "Nabídka",
    popis:
      "Stránka služby nebo akce: úvod, karty s nabídkou, kroky „jak to probíhá“, odrážky, rámeček s praktickými údaji a tlačítko. Stejné rozvržení jako Bruslírna nebo Dárkové poukázky.",
    /** Adresa, pod kterou stránky téhle šablony žijí. */
    prefix: "dale-nabizime/",
    /** Výchozí texty nové stránky — ať editor nezačíná úplně prázdný. */
    predvolene: (nazov: string): Record<string, string | string[]> => ({
      pill: nazov,
      heading: nazov,
      lead: "",
      icon: "",
      cards_heading: "Co nabízíme",
      steps_heading: "Jak to probíhá",
      bullets_heading: "",
      bullets: [],
      info_heading: "Praktické informace",
      info: [],
      cta_label: "Kontaktujte nás",
      meta_title: nazov,
      meta_description: "",
      social_note: "",
    }),
  },
} as const;

export type NazovSablony = keyof typeof SABLONY;

export function jeSablona(v: unknown): v is NazovSablony {
  return typeof v === "string" && v in SABLONY;
}

/** Adresy stránek podle šablony: prefix + slug z malých písmen, číslic a spojovníků. */
const ADRESA_SABLONY = /^dale-nabizime\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Specifikace stránky vytvořené podle šablony. Nadpisy panelů s kartami
 * se berou z textů stránky, aby editor mluvil stejným jazykem jako web.
 */
/*
  Sekce (a tím i pole) stránky podle šablony. Nezávisí na obsahu stránky,
  protože je potřeba i při ukládání — tam se teprve zjišťuje, která pole
  se vůbec smějí zapsat.
*/
function sekcieSablony(): SekciaStranky[] {
  return [
    ...daleNabizime({
      kartyLabel: "kartami",
      krokyLabel: "kroky",
      odrazkyLabel: "Odrážky",
    }),
    {
      nadpis: "Odkazy na sítě",
      popis:
        "Rámeček s odkazem na Instagram a Facebook pod obsahem. Prázdné = nezobrazí se.",
      sloty: [
        {
          name: "social_note",
          label: "Text nad odkazy",
          typ: "odstavec",
          maxDlzka: 600,
        },
      ],
    },
  ];
}

export function specSablony(r: {
  slug: string;
  title: string;
  blocks: Record<string, unknown> | null;
}): SpecStranky {
  const b = r.blocks ?? {};
  const t = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");
  return {
    slug: r.slug,
    nazov: t("heading") || r.title,
    cesta: `/${r.slug}`,
    popis: t("meta_description") || "Stránka podle šablony Nabídka.",
    sekcie: sekcieSablony(),
    karty: {
      karta: t("cards_heading") || "Karty",
      krok: t("steps_heading") || "Kroky",
    },
  };
}

export function najdiStranku(slug: string): SpecStranky | undefined {
  return STRANKY.find((s) => s.slug === slug);
}

/*
  Editovat jde stránka z pevného seznamu, nebo stránka podle šablony —
  poznáme ji podle tvaru adresy. Jestli v databázi opravdu je, ohlídá
  samotný zápis (řádek, který neexistuje, se nezmění).
*/
export function jeEditovatelnaStranka(slug: unknown): slug is string {
  if (typeof slug !== "string") return false;
  return STRANKY.some((s) => s.slug === slug) || ADRESA_SABLONY.test(slug);
}

/** Všetky názvy slotov stránky — server podľa nich kontroluje vstup. */
/*
  Pole, která se u stránky smějí uložit.

  Musí znát i stránky podle šablony. Když je neznalo, ukládání konceptu
  poslalo do databáze prázdný objekt a publikováním se pak texty stránky
  smazaly — proto se tady na pevný seznam spoléhat nesmí.
*/
export function slotyStranky(slug: string): Slot[] {
  const spec = najdiStranku(slug);
  if (spec) return spec.sekcie.flatMap((s) => s.sloty);
  if (ADRESA_SABLONY.test(slug)) {
    return sekcieSablony().flatMap((s) => s.sloty);
  }
  return [];
}
