/*
  Příměstské tábory — content sourced from the client's live site
  (inlineskola.cz/inline-primestsky-tabor-2/ and its ~40 per-camp
  subpages). Real category list, real location names, real pricing/age
  bands and the real shared registration form. A handful of flagship
  locations (one per category) were scraped in full for rich, unique
  copy; the rest share the category's honest summary rather than
  inventing fake per-location specifics.
*/

export interface CampLocation {
  location: string;
  /** Present only for the handful of flagship, fully-scraped camps. */
  description?: string;
  registrationLink: string;
}

export interface CampCategory {
  key: string;
  label: string;
  emoji: string;
  /** Shown as the fallback description for every location without its own. */
  summary: string;
  priceFrom: string;
  ageRange: string;
  locations: CampLocation[];
}

/** Shared Fillout registration form used for all summer camp categories.
 *  Individual `id` query params (captured from a few sampled camps) route
 *  straight to that camp's record; the rest use the base form. */
const FILLOUT_BASE = "https://forms.fillout.com/t/8GgBC6xi8Hus?";
function fillout(id?: string) {
  return id ? `${FILLOUT_BASE}id=${id}` : FILLOUT_BASE;
}

const PODZIM_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSfPyDnt26_F5NUIRh_qMGdXIOWELOAaoydJul71bO83bOzF8g/viewform?usp=sf_link";

export const TABORY_CATEGORIES: CampCategory[] = [
  {
    key: "inline",
    label: "Inline bruslení",
    emoji: "🛼",
    summary:
      "Výuka základních technik jízdy, brzdění a zatáčení, pokročilé bruslařské techniky a výlety po místních inline stezkách, doplněné o míčové a kooperační hry.",
    priceFrom: "4 400 Kč",
    ageRange: "5–12 let",
    locations: [
      {
        location: "Braník",
        description:
          "Zázemí v klubovně turistického oddílu Argo na břehu Vltavy, s asfaltovým hřištěm na trénink a inline stezkou přímo u dveří. Pro pokročilé i malý freestyle park s rampami opodál.",
        registrationLink: fillout("recsnZyFUqMhomigs"),
      },
      { location: "Bohnice", registrationLink: fillout() },
      { location: "Černý Most", registrationLink: fillout() },
      { location: "Dubeč", registrationLink: fillout() },
      { location: "Háje", registrationLink: fillout() },
      { location: "Horní Měcholupy", registrationLink: fillout() },
      { location: "Ládví", registrationLink: fillout() },
      { location: "Letňany", registrationLink: fillout() },
      { location: "Strahov", registrationLink: fillout() },
      { location: "Benátky nad Jizerou", registrationLink: fillout() },
      { location: "České Budějovice", registrationLink: fillout() },
      { location: "Kladno", registrationLink: fillout() },
      { location: "Líbeznice", registrationLink: fillout() },
      { location: "Mělník", registrationLink: fillout() },
      { location: "Plzeň", registrationLink: fillout() },
      { location: "Poděbrady", registrationLink: fillout() },
      { location: "Příbram", registrationLink: fillout() },
    ],
  },
  {
    key: "cyklo",
    label: "Cyklistika",
    emoji: "🚴",
    summary:
      "Cyklistické výlety po Praze a okolí, technický trénink zvládání kola a bezpečná jízda v terénu i v provozu, doplněné o míčové hry.",
    priceFrom: "4 400 Kč",
    ageRange: "6–14 let",
    locations: [
      { location: "Braník", registrationLink: fillout("rec18hvweRlZePL9I") },
      { location: "Bohnice", registrationLink: fillout() },
      { location: "Dejvice", registrationLink: fillout() },
      { location: "Horní Počernice", registrationLink: fillout() },
      { location: "Hostivař", registrationLink: fillout() },
      { location: "Kbely", registrationLink: fillout() },
      { location: "Ládví", registrationLink: fillout() },
      { location: "Jinonice (Prokopské údolí)", registrationLink: fillout() },
      { location: "Újezd nad Lesy", registrationLink: fillout() },
      { location: "České Budějovice", registrationLink: fillout() },
      { location: "Stará Boleslav", registrationLink: fillout() },
      { location: "Neratovice", registrationLink: fillout() },
    ],
  },
  {
    key: "voda",
    label: "Vodácké sporty",
    emoji: "🛶",
    summary:
      "Kajaky, rafty a paddleboardy na klidné vodě, technika pádlování a manévrování s lodí, doplněné o inline bruslení a výlety podél řeky.",
    priceFrom: "4 600 Kč",
    ageRange: "8–15 let",
    locations: [
      {
        location: "Troja",
        description:
          "Inline–vodácký tábor u trojského kanálu ve spolupráci s HG Sport: rafty, paddleboardy i inline bruslení podél Vltavy a výlet do Stromovky. Zázemí ve velkém zahradním stanu, sraz i u metra Nádraží Holešovice.",
        registrationLink: fillout(),
      },
      { location: "Braník", registrationLink: fillout() },
      { location: "Chuchle", registrationLink: fillout() },
      { location: "Paddleboardy", registrationLink: fillout() },
      { location: "Rockboard (lezení + paddleboard)", registrationLink: fillout() },
    ],
  },
  {
    key: "multisport",
    label: "Multisport",
    emoji: "🏅",
    summary:
      "Každý den jiný sport — inline bruslení, cyklistika, paddleboardy i míčové hry a atletika — pro děti, které chtějí zkusit trochu od všeho.",
    priceFrom: "4 600 Kč",
    ageRange: "5–12 let",
    locations: [
      {
        location: "Kyje",
        description:
          "Zázemí v Kulturním domě Kyje. Pondělí a úterý cyklistika a výlet na kole, středa paddleboardy na blízkém rybníku, čtvrtek a pátek inline bruslení a míčové hry v areálu Plechárny.",
        registrationLink: fillout(),
      },
      { location: "Braník", registrationLink: fillout() },
      { location: "Brandýs nad Labem", registrationLink: fillout() },
      { location: "Mělník", registrationLink: fillout() },
    ],
  },
  {
    key: "kolobezky",
    label: "Freestyle koloběžky",
    emoji: "🛴",
    summary:
      "Trénink rovnováhy a triků na freestyle koloběžce ve skateparku, výlety do okolí a míčové hry — čistý adrenalin od 7 let.",
    priceFrom: "4 300 Kč",
    ageRange: "7–14 let",
    locations: [
      {
        location: "Plechárna (Černý Most)",
        description:
          "Zázemí ve vnitřním skateparku Plechárny s navazujícím rozlehlým venkovním skateparkem. Dopolední trénink technických dovedností, odpolední výlety do okolí, oběd v restauraci Hokejka.",
        registrationLink: fillout(),
      },
      { location: "Braník", registrationLink: fillout() },
      { location: "Újezd nad Lesy", registrationLink: fillout() },
      { location: "Líbeznice", registrationLink: fillout() },
      { location: "Řeporyje", registrationLink: fillout() },
      { location: "Tábor", registrationLink: fillout() },
      { location: "Neratovice", registrationLink: fillout() },
      { location: "Gutovka (pokročilí)", registrationLink: fillout() },
    ],
  },
  {
    key: "pobytove",
    label: "Pobytové tábory",
    emoji: "🏕️",
    summary:
      "Vícedenní pobytové tábory mimo Prahu — noci pod stanem, večery u ohně a nezapomenutelné zážitky pro mírně pokročilé a pokročilé.",
    priceFrom: "6 800 Kč",
    ageRange: "8+ let",
    locations: [
      {
        location: "Vodácký putovní tábor — Otava",
        description:
          "1 den ladění dovedností na Vltavě v Braníku, poté 4 dny putování po Otavě s věcmi v barelech (max. 50 km), nocleh ve vlastním stanu v kempech. Doprava vlakem/autobusem, kapacita 15 dětí. Pro absolventy vodáckých táborů nebo zkušené vodáky, 20.–24. 7. 2026.",
        registrationLink: fillout("rec1rCBE6r7naUZYF"),
      },
      { location: "Vodácký pobytový tábor — Vltava se Zajdou", registrationLink: fillout() },
      { location: "Rockboard — lezení / paddleboardy", registrationLink: fillout() },
    ],
  },
  {
    key: "podzim",
    label: "Podzimní prázdniny",
    emoji: "🍂",
    summary:
      "Třídenní příměstský tábor během podzimních prázdnin (27.–29. 10.), denně 8:00–16:30 — inline bruslení nebo freestyle koloběžky, míčové a kooperační hry.",
    priceFrom: "2 600 Kč / 3 dny",
    ageRange: "5–12 let",
    locations: [
      {
        location: "Braník",
        description:
          "Zázemí v klubovně oddílu Argo na břehu Vltavy. Výuka inline bruslení, míčové a kooperační hry, výlet do lezeckého centra a hry ve skateparku a na pumptracku.",
        registrationLink: PODZIM_FORM,
      },
      {
        location: "Plechárna (Černý Most)",
        description:
          "Zázemí v areálu Plechárny s novými inline stezkami a skateparkem. Výuka inline bruslení nebo freestyle koloběžek, míčové a kooperační hry, jízda ve venkovním i krytém skateparku.",
        registrationLink: PODZIM_FORM,
      },
    ],
  },
];

export const DAILY_SCHEDULE = [
  { time: "8:00 – 9:00", activity: "Odevzdávání dětí, hry" },
  { time: "9:00 – 10:30", activity: "Dopolední sportovní blok" },
  { time: "10:30 – 11:00", activity: "Svačina" },
  { time: "11:00 – 12:00", activity: "Hry" },
  { time: "12:00 – 14:00", activity: "Oběd + polední klid" },
  { time: "14:00 – 15:30", activity: "Odpolední sportovní blok" },
  { time: "15:30 – 16:00", activity: "Svačina" },
  { time: "16:00 – 17:00", activity: "Hry, vyzvedávání dětí" },
];

export const PRICE_INCLUDES = [
  "Celodenní program vedený školenými instruktory",
  "Veškeré stravování a pitný režim",
  "Pronájem sportovišť a vstupy",
  "Odměny",
  "Táborové tričko",
];

export const PRICE_EXCLUDES = ["Úrazové pojištění"];

export const PRICE_NOTES = [
  "Sleva 300 Kč pro dalšího přihlášeného sourozence",
  "Možnost čerpání příspěvku od zdravotní pojišťovny, zaměstnavatele či městských částí",
];

export const WHY_CARDS = [
  {
    emoji: "🏃",
    title: "Sport na celý den",
    text: "Pestrý výběr sportů a lokalit, program připravený od rána do večera.",
  },
  {
    emoji: "🎓",
    title: "Zkušení instruktoři",
    text: "Přes 10 let zkušeností se sportovní výukou, školení práce s dětmi i základy první pomoci.",
  },
  {
    emoji: "🍽️",
    title: "Kompletní servis",
    text: "Zázemí, celodenní stravování, pitný režim i táborové tričko.",
  },
  {
    emoji: "🛡️",
    title: "Pojištěná firma",
    text: "Pojištění odpovědnosti a možnost přesunu na jiný tábor při nemoci dítěte.",
  },
  {
    emoji: "🌧️",
    title: "Špatné počasí nevadí",
    text: "Při dešti mají děti zázemí v klubovně, hale nebo jiných krytých prostorách.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Inline tábor byl skvělý, dcera byla úplný začátečník a brusle si oblíbila. Naučila se hodně a našla si kamarádku. Děkujeme instruktorkám za milý přístup a péči o děti.",
    author: "Svobodovi",
  },
  {
    quote:
      "Dcera byla tento rok poprvé, nikoho neznala, přesto byla velice spokojená a tábor se jí moc líbil. Příští rok se určitě znovu zúčastní.",
    author: "rodič účastnice",
  },
  {
    quote:
      "Instruktorky byly fantastické — úplně dokonalá míra kreativity, připravenosti, odpovědnosti, ochoty i vstřícnosti, skvělá komunikace s rodiči i dětmi.",
    author: "rodič účastníka",
  },
];
