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
};

const nadpisALead = (kdePopis: string): Slot[] => [
  {
    name: "pill",
    label: "Štítek nad nadpisem",
    typ: "text",
    maxDlzka: 80,
    hint: "Krátké slovo v barevném rámečku.",
  },
  { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 200 },
  {
    name: "lead",
    label: "Úvodní odstavec",
    typ: "odstavec",
    maxDlzka: 800,
    hint: kdePopis,
  },
];

export const STRANKY: SpecStranky[] = [
  {
    slug: "primestske-tabory",
    nazov: "Příměstské tábory",
    cesta: "/primestske-tabory",
    popis: "Hlavní stránka táborů — úvod, video a nadpisy sekcí.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 80 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 200 },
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
            maxDlzka: 1600,
            hint: "Zobrazuje se pod videem. Prázdný řádek oddělí odstavce.",
          },
        ],
      },
      {
        nadpis: "Nadpisy sekcí",
        popis: "Pořadí sekcí je dané, měnit jde jen jejich nadpisy.",
        sloty: [
          { name: "offering_heading", label: "Zaměření a lokality", typ: "text", maxDlzka: 200 },
          { name: "why_heading", label: "Proč naše tábory", typ: "text", maxDlzka: 200 },
          { name: "schedule_heading", label: "Jak vypadá den", typ: "text", maxDlzka: 200 },
          {
            name: "schedule_note",
            label: "Poznámka pod programem",
            typ: "odstavec",
            maxDlzka: 400,
          },
          { name: "price_heading", label: "Co je v ceně", typ: "text", maxDlzka: 200 },
          { name: "testimonials_heading", label: "Co říkají rodiče", typ: "text", maxDlzka: 200 },
          { name: "gallery_heading", label: "Fotogalerie", typ: "text", maxDlzka: 200 },
          {
            name: "gallery_lead",
            label: "Text u fotogalerie",
            typ: "odstavec",
            maxDlzka: 600,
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
          { name: "offers_heading", label: "Nadpis sekce", typ: "text", maxDlzka: 160 },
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
            maxDlzka: 160,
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
          { name: "steps_heading", label: "Nadpis sekce", typ: "text", maxDlzka: 160 },
          {
            name: "step1_title",
            label: "1. krok — nadpis",
            typ: "text",
            maxDlzka: 120,
          },
          { name: "step1_text", label: "1. krok — text", typ: "odstavec", maxDlzka: 1200 },
          {
            name: "step2_title",
            label: "2. krok — nadpis",
            typ: "text",
            maxDlzka: 120,
          },
          { name: "step2_text", label: "2. krok — text", typ: "odstavec", maxDlzka: 1200 },
          {
            name: "step3_title",
            label: "3. krok — nadpis",
            typ: "text",
            maxDlzka: 120,
          },
          { name: "step3_text", label: "3. krok — text", typ: "odstavec", maxDlzka: 1200 },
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
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 80 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 200 },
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
            maxDlzka: 160,
          },
          {
            name: "form_note",
            label: "Text pod nadpisem",
            typ: "odstavec",
            maxDlzka: 1200,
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
    slug: "vseobecne-podminky",
    nazov: "Všeobecné podmínky",
    cesta: "/vseobecne-podminky",
    popis: "Obchodní podmínky kurzů a táborů.",
    sekcie: [
      {
        nadpis: "Úvod",
        sloty: [
          { name: "pill", label: "Štítek nad nadpisem", typ: "text", maxDlzka: 80 },
          { name: "heading", label: "Nadpis stránky", typ: "text", maxDlzka: 200 },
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
