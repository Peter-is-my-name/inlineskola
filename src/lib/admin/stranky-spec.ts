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
    slug: "dale-nabizime/bruslirna",
    nazov: "Bruslírna",
    cesta: "/dale-nabizime/bruslirna",
    popis: "Krytá bruslírna — co nabízí a praktické informace.",
    sekcie: daleNabizime({ kartyLabel: "kartami „Co nabízíme“" }),
    karty: { karta: "Co nabízíme" },
  },

  {
    slug: "dale-nabizime/darkove-poukazky",
    nazov: "Dárkové poukázky",
    cesta: "/dale-nabizime/darkove-poukazky",
    popis: "Typy poukázek a jak je získat.",
    sekcie: daleNabizime({
      kartyLabel: "typy poukázek",
      krokyLabel: "kroky „Jak poukázku získat“",
    }),
    karty: { karta: "Typy poukázek", krok: "Jak poukázku získat" },
  },

  {
    slug: "dale-nabizime/firemni-akce",
    nazov: "Firemní akce",
    cesta: "/dale-nabizime/firemni-akce",
    popis: "Teambuilding a firemní akce na bruslích.",
    sekcie: daleNabizime({
      kartyLabel: "kartami „Co nabízíme“",
      odrazkyLabel: "Co je v ceně",
    }),
    karty: { karta: "Co nabízíme" },
  },

  {
    slug: "dale-nabizime/narozeninove-oslavy",
    nazov: "Narozeninové oslavy",
    cesta: "/dale-nabizime/narozeninove-oslavy",
    popis: "Balíčky pro narozeninové oslavy.",
    sekcie: daleNabizime({
      kartyLabel: "balíčky",
      odrazkyLabel: "Co je zahrnuto",
    }),
    karty: { karta: "Balíčky" },
  },

  {
    slug: "dale-nabizime/nocni-jizdy",
    nazov: "Noční jízdy",
    cesta: "/dale-nabizime/nocni-jizdy",
    popis: "Noční skupinové jízdy Prahou.",
    sekcie: [
      ...daleNabizime({ kartyLabel: "kartami" }),
      {
        nadpis: "Odkazy na sítě",
        popis: "Rámeček s odkazem na Instagram a Facebook pod obsahem.",
        sloty: [
          {
            name: "social_note",
            label: "Text nad odkazy",
            typ: "odstavec",
            maxDlzka: 600,
            hint: "Prázdné = rámeček se nezobrazí.",
          },
        ],
      },
    ],
    karty: { karta: "Co vás čeká" },
  },

  {
    slug: "dale-nabizime/pro-skolky-a-skoly",
    nazov: "Pro školky a školy",
    cesta: "/dale-nabizime/pro-skolky-a-skoly",
    popis: "Výukové programy pro školy a školky.",
    sekcie: daleNabizime({
      kartyLabel: "programy",
      krokyLabel: "kroky „Jak to funguje“",
    }),
    karty: { karta: "Naše programy", krok: "Jak to funguje" },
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

export function najdiStranku(slug: string): SpecStranky | undefined {
  return STRANKY.find((s) => s.slug === slug);
}

export function jeEditovatelnaStranka(slug: unknown): slug is string {
  return typeof slug === "string" && STRANKY.some((s) => s.slug === slug);
}

/** Všetky názvy slotov stránky — server podľa nich kontroluje vstup. */
export function slotyStranky(slug: string): Slot[] {
  return najdiStranku(slug)?.sekcie.flatMap((s) => s.sloty) ?? [];
}
