/*
  Popis editovateľných zoznamov.

  Jedno miesto, kde je napísané, aké polia má ktorý zoznam. Používa ho
  formulár v prehliadači aj kontrola na serveri, takže sa nemôžu rozísť —
  a hlavne: server nikdy neprijme stĺpec, ktorý tu nie je uvedený.
*/
export type TypPola = "text" | "textarea" | "url" | "emoji" | "slug";

export type Pole = {
  name: string;
  label: string;
  typ?: TypPola;
  hint?: string;
  povinne?: boolean;
  maxDlzka?: number;
  minDlzka?: number;
  placeholder?: string;
  /** Zaberie celú šírku namiesto polovice. */
  cezCeluSirku?: boolean;
};

export type SpecifikaciaZoznamu = {
  /** Tabuľka v databáze. */
  tabulka: string;
  /** Jednotné číslo — „Přidat bod programu“. */
  jednotne: string;
  polia: Pole[];
  /** Ktoré pole tvorí nadpis zbaleného riadku. */
  nadpis: string;
  /** Ktoré pole tvorí podnadpis zbaleného riadku. */
  podnadpis?: string;
  /** Predvolené hodnoty novej položky. */
  predvolene: Record<string, string>;
};

const url = (label: string, hint: string): Pole => ({
  name: "registration_url",
  label,
  typ: "url",
  hint,
  maxDlzka: 800,
  placeholder: "https://docs.google.com/forms/…",
  cezCeluSirku: true,
});

const ZOZNAMY = {
  camp_categories: {
    tabulka: "camp_categories",
    jednotne: "zaměření tábora",
    nadpis: "label",
    podnadpis: "summary",
    polia: [
      {
        name: "label",
        label: "Název",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 160,
      },
      {
        name: "age_range",
        label: "Věk dětí",
        maxDlzka: 80,
        placeholder: "6–15 let",
      },
      {
        name: "price_from",
        label: "Cena od",
        maxDlzka: 80,
        placeholder: "4 500 Kč / turnus",
      },
      { name: "emoji", label: "Emoji", typ: "emoji", maxDlzka: 8 },
      {
        name: "summary",
        label: "Krátký popis",
        typ: "textarea",
        maxDlzka: 1200,
        cezCeluSirku: true,
        hint: "Jedna až dvě věty, které se zobrazí na dlaždici.",
      },
    ],
    predvolene: { label: "Nové zaměření", summary: "" },
  },

  camp_locations: {
    tabulka: "camp_locations",
    jednotne: "lokalitu",
    nadpis: "location",
    podnadpis: "description",
    polia: [
      {
        name: "location",
        label: "Místo a termín",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 160,
        cezCeluSirku: true,
        placeholder: "Braník · 7.–11. 7. 2026",
      },
      {
        name: "description",
        label: "Krátký popis",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "Zobrazuje se na přehledu táborů po výběru lokality. Kde přesně je sraz, co si vzít s sebou.",
      },
      url(
        "Odkaz na přihlášku",
        "Bez odkazu se u lokality nezobrazí tlačítko na přihlášení.",
      ),
      {
        name: "slug",
        label: "Adresa vlastní stránky",
        typ: "slug",
        maxDlzka: 200,
        cezCeluSirku: true,
        placeholder: "inline-primestsky-tabor-cerny-most",
        hint: "Adresa stránky tohoto tábora. Většina adres je převzatá ze starého webu — měňte je jen když víte proč, jinak přestanou fungovat odkazy z Googlu a z letáků. Prázdné = tábor vlastní stránku mít nebude.",
      },
      {
        name: "intro",
        label: "Úvodní text stránky",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "První, co rodič na stránce tábora přečte. Prázdný řádek oddělí odstavce.",
      },
      {
        name: "venue_short",
        label: "Kde to je",
        maxDlzka: 300,
        placeholder: "Praha – Černý Most – Plechárna",
        hint: "Jednou větou. Ukáže se hned pod nadpisem.",
      },
      {
        name: "price_note",
        label: "Cena tohoto tábora",
        maxDlzka: 2000,
        placeholder: "4 300 Kč",
        hint: "Přepíše orientační cenu zaměření. Prázdné = použije se cena zaměření.",
      },
      {
        name: "activities",
        label: "Co se na táboře dělá",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "Jeden řádek = jedna odrážka.",
      },
      {
        name: "day_program",
        label: "Denní program",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "Jeden řádek = jedna položka. Prázdné = ukáže se společný program táborů.",
      },
      {
        name: "schedule",
        label: "Termíny",
        typ: "textarea",
        maxDlzka: 4000,
        cezCeluSirku: true,
        hint: "Jeden řádek = jeden termín, například 6.–10. 7. 2026.",
      },
      {
        name: "venue_description",
        label: "Popis lokality",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "Jak to na místě vypadá — hřiště, stezky, zázemí, kde se obědvá.",
      },
      {
        name: "reasons",
        label: "Proč se zúčastnit",
        typ: "textarea",
        maxDlzka: 8000,
        cezCeluSirku: true,
        hint: "Jeden řádek = jedna odrážka.",
      },
      {
        name: "support_note",
        label: "Poznámka o podpoře",
        maxDlzka: 300,
        cezCeluSirku: true,
        placeholder: "Tábor je podporován MČ Praha 14.",
      },
    ],
    predvolene: { location: "Nová lokalita", description: "" },
  },

  camp_schedule_items: {
    tabulka: "camp_schedule_items",
    jednotne: "bod programu",
    nadpis: "time_label",
    podnadpis: "activity",
    polia: [
      {
        name: "time_label",
        label: "Čas",
        povinne: true,
        minDlzka: 1,
        maxDlzka: 80,
        placeholder: "8:00 – 9:00",
      },
      {
        name: "activity",
        label: "Co se děje",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 400,
        placeholder: "Scházení dětí",
      },
    ],
    predvolene: { time_label: "00:00", activity: "Nová aktivita" },
  },

  camp_price_items: {
    tabulka: "camp_price_items",
    jednotne: "položku",
    nadpis: "text",
    polia: [
      {
        name: "text",
        label: "Text položky",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 400,
        cezCeluSirku: true,
      },
    ],
    predvolene: { text: "Nová položka" },
  },

  camp_why_cards: {
    tabulka: "camp_why_cards",
    jednotne: "kartu",
    nadpis: "title",
    podnadpis: "text",
    polia: [
      {
        name: "title",
        label: "Nadpis",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 160,
      },
      { name: "emoji", label: "Emoji", typ: "emoji", maxDlzka: 8 },
      {
        name: "text",
        label: "Text",
        typ: "textarea",
        povinne: true,
        minDlzka: 5,
        maxDlzka: 1200,
        cezCeluSirku: true,
      },
    ],
    predvolene: { title: "Nová karta", text: "" },
  },

  testimonials: {
    tabulka: "testimonials",
    jednotne: "referenci",
    nadpis: "author",
    podnadpis: "quote",
    polia: [
      {
        name: "author",
        label: "Kdo to řekl",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 160,
        placeholder: "Jana, maminka Adélky",
      },
      {
        name: "quote",
        label: "Citace",
        typ: "textarea",
        povinne: true,
        minDlzka: 10,
        maxDlzka: 2000,
        cezCeluSirku: true,
      },
    ],
    predvolene: { author: "Nová reference", quote: "" },
  },

  gallery_albums: {
    tabulka: "gallery_albums",
    jednotne: "album",
    nadpis: "title",
    podnadpis: "date_range",
    polia: [
      {
        name: "title",
        label: "Název alba",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 200,
      },
      {
        name: "date_range",
        label: "Období",
        maxDlzka: 120,
        placeholder: "Léto 2025",
      },
      {
        name: "url",
        label: "Odkaz na album",
        typ: "url",
        povinne: true,
        maxDlzka: 800,
        cezCeluSirku: true,
        placeholder: "https://inlineskola.rajce.idnes.cz/…",
        hint: "Adresa alba na Rajčeti, kam odkaz z fotogalerie vede.",
      },
    ],
    predvolene: { title: "Nové album", url: "" },
  },
  page_cards: {
    tabulka: "page_cards",
    jednotne: "kartu",
    nadpis: "title",
    podnadpis: "text",
    polia: [
      {
        name: "badge",
        label: "Značka",
        typ: "emoji",
        maxDlzka: 20,
        hint: "Emoji u karty, nebo pořadové číslo u kroku.",
      },
      {
        name: "title",
        label: "Nadpis karty",
        povinne: true,
        minDlzka: 2,
        maxDlzka: 300,
      },
      {
        name: "text",
        label: "Text karty",
        typ: "textarea",
        maxDlzka: 4000,
        cezCeluSirku: true,
      },
      {
        name: "detail",
        label: "Poznámka pod textem",
        maxDlzka: 300,
        placeholder: "od 8 dětí",
        hint: "Nepovinné. Drobný údaj pod textem karty.",
      },
    ],
    predvolene: { title: "Nová karta", text: "", badge: "", detail: "" },
  },
} satisfies Record<string, SpecifikaciaZoznamu>;

export type EditovatelnyZoznam = keyof typeof ZOZNAMY;

/*
  Kľúče zostávajú konkrétne (aby sa preklep neprepašoval), ale hodnoty sa
  rozšíria na spoločný typ — inak by každý zoznam mal vlastný tvar a
  spoločný komponent by s nimi nevedel pracovať.
*/
export const SPECIFIKACIE: Record<EditovatelnyZoznam, SpecifikaciaZoznamu> =
  ZOZNAMY;

export function jeEditovatelnyZoznam(v: unknown): v is EditovatelnyZoznam {
  return typeof v === "string" && v in SPECIFIKACIE;
}
