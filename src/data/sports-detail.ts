/*
  Per-sport detail page content (Figma node 104:56 — "Detail Kurzu").

  Each entry feeds the /sporty/[slug] template:
   • Sport hero (pill + title + description + sticker decorations)
   • Video / poster image
   • "Co se děti na kurzu naučí?" colored topic chips
   • "Co u nás najdete" course-type pills (Kroužky, Tábory, ...)
   • "Najděte kurz ve své lokalitě" location grid + course details + registration

  Course-type / location content for "Kroužky" was sourced from the client's
  live site (inlineskola.cz) — real schedules, prices and per-location
  registration links. Course types without a client-supplied per-location
  breakdown (Tábory, Individuální výuka, Kurzy pro dospělé, Závody, Pro školy,
  ...) link to their existing dedicated page and use a placeholder
  registration link (see `ph()`) until the client supplies a real one.
*/

import type { SportNavSlug } from "./sport-nav";

export type TopicTone =
  | "yellow"
  | "green"
  | "blue"
  | "pink"
  | "lilac"
  | "orange"
  | "mint";

/** One bookable location/course instance within a service type. */
export interface CourseEntry {
  /** "Braník", "Modřany", "Troja" — name of the location/course. */
  location: string;
  /** Short schedule line, e.g. "Po 16:00 – 17:00, St 17:15 – 18:15". */
  schedule: string;
  /** Description shown when the location is selected. */
  description: string;
  /** Registration link — real Google Form when known, placeholder otherwise. */
  registrationLink: string;
  /** Optional link to a dedicated page with more detail on this service. */
  moreInfoLink?: string;
  moreInfoLabel?: string;
}

/** A course-type tab, e.g. "Kroužky", "Příměstské tábory". Each sport shows a
 *  different subset, per the client's request. */
export interface ServiceType {
  label: string;
  entries: CourseEntry[];
}

export interface SportDetail {
  slug: SportNavSlug;
  /** Pill above the hero title — e.g. "Kroužky", "Kurzy", "Tábory". */
  pillLabel: string;
  /** Big page title, e.g. "Kroužky inline bruslení". */
  title: string;
  /** Lead paragraph below the title. */
  description: string;
  /** Hero photo / video poster path under /public. */
  poster: string;
  /** Topic chips ("Co se děti na kurzu naučí?"). */
  topics: { label: string; tone: TopicTone }[];
  /** Course-type tabs ("Co u nás najdete" → "Najděte kurz ve své lokalitě"). */
  services: ServiceType[];
}

/** Distinct placeholder registration link — swap for the client's real
 *  per-course Google Form once supplied. Kept unique per id so every button
 *  on a page points somewhere different, as requested. */
function ph(id: string): string {
  return `https://docs.google.com/forms/d/e/PLACEHOLDER_${id}/viewform`;
}

const COMMON_TOPICS_KIDS: { label: string; tone: TopicTone }[] = [
  { label: "Správný postoj", tone: "yellow" },
  { label: "Brždění a zatáčení", tone: "green" },
  { label: "Rovnováha", tone: "lilac" },
  { label: "Hravou formou", tone: "pink" },
  { label: "Týmová spolupráce", tone: "blue" },
  { label: "Pohybové dovednosti", tone: "orange" },
  { label: "Bezpečnost", tone: "mint" },
];

/* ---------- Generic (single-entry) service types shared across sports ---------- */

function genericService(
  label: string,
  description: string,
  moreInfoLink: string,
  moreInfoLabel: string,
  idPrefix: string,
): ServiceType {
  return {
    label,
    entries: [
      {
        location: label,
        schedule: "",
        description,
        registrationLink: ph(`${idPrefix}-${label}`),
        moreInfoLink,
        moreInfoLabel,
      },
    ],
  };
}

function primestskeTabory(idPrefix: string): ServiceType {
  return genericService(
    "Příměstské tábory",
    "Týdenní prázdninové tábory plné pohybu, her a zábavy. Ideální pro děti 6–15 let, k vyzvednutí každý den odpoledne.",
    "/primestske-tabory",
    "Zobrazit tábory",
    idPrefix,
  );
}

function jednodenniCampy(idPrefix: string): ServiceType {
  return genericService(
    "Jednodenní campy",
    "Intenzivní jednodenní akce pro začátečníky i pokročilé. Skvělé na vyzkoušení nebo zdokonalení techniky.",
    "/jednodenni-akce",
    "Zobrazit akce",
    idPrefix,
  );
}

function kurzyProDospele(idPrefix: string): ServiceType {
  return genericService(
    "Kurzy pro dospělé",
    "Speciální kurzy přizpůsobené dospělým. Učíme se ve vašem tempu, v příjemné a motivující atmosféře.",
    "/kurzy-pro-dospele",
    "Zobrazit kurzy",
    idPrefix,
  );
}

function individualniVyuka(idPrefix: string): ServiceType {
  return genericService(
    "Individuální výuka",
    "Lekce šité na míru přímo pro vás. Rychlý pokrok, termíny dle vaší domluvy.",
    "/individualni-vyuka",
    "Individuální výuka",
    idPrefix,
  );
}

function zavody(idPrefix: string): ServiceType {
  return genericService(
    "Závody",
    "Pořádáme závodní akce pro všechny věkové kategorie. Přijďte si změřit síly!",
    "/jednodenni-akce",
    "Zobrazit akce",
    idPrefix,
  );
}

function proSkolyASkolky(idPrefix: string): ServiceType {
  return genericService(
    "Pro školy a školky",
    "Výukové programy přímo na školách nebo na našich hřištích. Přizpůsobeno věku dětí.",
    "/dale-nabizime/pro-skolky-a-skoly",
    "Více informací",
    idPrefix,
  );
}

function proSkoly(idPrefix: string): ServiceType {
  return genericService(
    "Pro školy",
    "Speciální programy pro školní skupiny s přizpůsobeným výukovým plánem. Bezpečné a zábavné aktivity pro celou třídu.",
    "/dale-nabizime/pro-skolky-a-skoly",
    "Více informací",
    idPrefix,
  );
}

function kurzyProDetiADospele(idPrefix: string): ServiceType {
  return genericService(
    "Kurzy pro děti a dospělé",
    "Kurzy pro všechny věkové kategorie od dětí až po dospělé. Každý najde své tempo a styl výuky.",
    "/krouzky-pro-deti",
    "Zobrazit kurzy",
    idPrefix,
  );
}

/* ---------- Inline bruslení — real per-location "Kroužky" data ---------- */

const BRUSLENI_KROUZKY: ServiceType = {
  label: "Kroužky",
  entries: [
    {
      location: "Braník / Modřany",
      schedule: "Po 16:00 – 17:00 a 17:15 – 18:15 (Braník) · St 16:00 – 17:00 (Modřany)",
      description:
        "Kroužek u Ledáren v Braníku a na prostranství u Nádraží Modřany, hned vedle cyklostezky — od úplných začátečníků po pokročilé, kteří trénují ve skateparku.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLScw24BCGPGdEMSTEk2fkX3fJGpgt60hAUX5BoCa1PQ9ysFTcA/viewform?usp=send_form",
    },
    {
      location: "Ládví / Kobylisy",
      schedule: "Út 16:00 – 18:00 (Ládví) · Pá 16:30 – 17:30 (Kobylisy)",
      description:
        "Hřiště u ZŠ Burešova (Ládví) a hřiště u ulice Třeboradická, se skateparkem pro pokročilé (Kobylisy). Pro začínající i zkušené bruslaře.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSez4jLCQOYrfH-HFrGUTAH0NQVV9Fp0fwF60XM25PtvjPu1pA/viewform?usp=send_form",
    },
    {
      location: "Bohnice",
      schedule: "Čt 16:00 – 18:00",
      description:
        "Veřejné dopravní hřiště Glowackého — ideální pro bruslařský trénink. Pokročilejší si vyzkouší i přilehlou cyklostezku A28.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSchDfgmNfNPpPi9xXDLlOvOvFOIQXdV3eU_odatRAFON-gKDg/viewform?usp=sf_link",
    },
    {
      location: "Letňany",
      schedule: "Po a Pá 16:00 – 18:00 · Pá od 17:00 (freestyle slalom)",
      description:
        "Hřiště ZŠ Tupolevova — od úplných začátečníků po inline slalom s pokročilými triky.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSea09XZdu8F6L2xFAxuVod0BL_NsUkvIuhcVfbA9wpI4d97tQ/viewform?usp=send_form",
    },
    {
      location: "Nové Butovice / Lužiny",
      schedule: "Út 16:30 – 17:30 · Pá 16:00 – 17:00 · Čt 17:00 – 18:00 (skatepark Lužiny)",
      description:
        "Parčík za OC Galerie Butovice a u ZŠ Mohylová, plus skatepark Lužiny pro středně pokročilé a pokročilé jezdce.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfbA490dbDOSnGtxuYbT9p8jauszuke7qFO5s7eHM1NBm1Bcg/viewform?usp=send_form",
    },
    {
      location: "Gutovka",
      schedule: "St 17:00 – 18:00",
      description:
        "Krytá speciální bruslařská plocha — nehrozí zrušení kvůli počasí. Rozdělení na začátečníky a pokročilé. 8 lekcí na podzim, 2 400 Kč.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLScxdwvTsQSWm0f3a-SMWd6pg2PfHpCiN7S3SzIW7awlJQrp_Q/viewform?usp=send_form",
    },
    {
      location: "Háje",
      schedule: "Čt 16:00 – 18:00",
      description:
        "Velké asfaltové hřiště v ulici Mikulova — již čtvrtým rokem pro začátečníky a mírně pokročilé.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSePYQFFDJeV1bD_WCGhX_S3XXTX44nZQ6efrsDyTIqmTmh09w/viewform?usp=send_form",
    },
    {
      location: "Letná",
      schedule: "St 16:00 – 17:00",
      description:
        "Kroužek s možností překonávání překážek pro začátečníky i mírně pokročilé.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSe4aj0djkZu8rT5bCal9bIByaDN556lK3bwQ2CtPh5rvjkcyw/viewform?usp=send_form",
    },
    {
      location: "Dubeč",
      schedule: "Út 16:00 – 18:00",
      description: "Plácek a stezka v Dubči, s překážkami pro pokročilejší jezdce.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdCMlx8_it80HLe9RvIh1JiT3fJDpXkGNGAcUdMBAgMTeQiRw/viewform?usp=send_form",
    },
    {
      location: "Mělník",
      schedule: "Po 16:00 – 17:00",
      description: "Dopravní hřiště Mělník – Mlazice.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLScLvE6Yys3nDRZAcUAUelGtE6UR2BTSzVeR-9c1OIu91c9Alw/viewform?usp=send_form",
    },
    {
      location: "Černý Most",
      schedule: "St 15:00 – 19:30 (kryté i venkovní turnusy dle sezóny)",
      description:
        "Areál Plechárna — více úrovní od začátečníků po velmi pokročilé, kryté kurzy v zimě, venkovní na jaře.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSejCAaRDPsn37kMlBIgJCeuwiR69KK3FuRG7kfWRgK6m_0aew/viewform?usp=sf_link",
    },
    {
      location: "České Budějovice",
      schedule: "Pá 16:00 – 17:30",
      description: "Lokalita Stromovka — pro začátečníky a mírně pokročilé.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdOfTVcVbCJTNvSSK7nOBtetIIxQDQMApJCBeh0fErxvgTogA/viewform?usp=sf_link",
    },
    {
      location: "Příbram",
      schedule: "Pá 16:00 – 17:00",
      description:
        "Víceúčelové asfaltové hřiště v areálu Nového rybníku. Jarní turnus, 6 lekcí.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdB9dPSN1o_LWGzANTefBw8jmgi-rfvfFpI9MAiKbOMNGhuNg/viewform?usp=sf_link",
    },
    {
      location: "Freestyle slalom Letňany",
      schedule: "Pá od 17:00",
      description:
        "Hřiště ZŠ Tupolevova — kurz vede přední čeští slalomáři Jiří a Hana Navrátilovi.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSfYob6bWYHbcajbrzuuT3_ZZ4cYC1__FMSxBTY8zpodUxVMeA/viewform?usp=sf_link",
    },
  ],
};

/* ---------- Freestyle koloběžky — real per-location "Kroužky" data ---------- */

const KOLOBEZKY_SHARED_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSeKSwpzZLMlOc6PDb1AHrGBbi4RZbpQ4k2A193KFOzhKAJQLg/viewform?usp=sf_link";

const KOLOBEZKY_KROUZKY: ServiceType = {
  label: "Kroužky",
  entries: [
    {
      location: "Gutovka",
      schedule: "Po, Út, St 16:00 a 17:00",
      description: "Krytá plocha na Gutovce, pro mírně pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Plechárna Černý Most",
      schedule: "Po 15:00–19:30 (3 úrovně) · Pá 15:00–18:00 (2 úrovně)",
      description: "Skatepark Plechárna — od začátečníků 5–8 let po pokročilé 11–15 let.",
      registrationLink: "https://plecharnacernymost.reenio.cz/cs/term/P1195480R69477/2025-09-15;viewMode=day;hideResources=1",
    },
    {
      location: "Líbeznice",
      schedule: "Čt 16:00 a 17:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Radotín",
      schedule: "Pá 16:00 a 17:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Zbraslav",
      schedule: "Po 15:00 a 16:00 · Pá 16:00 a 17:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Řepy",
      schedule: "Út 15:00 a 16:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Řeporyje",
      schedule: "St 15:00 a 16:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Praha 6 – Baba",
      schedule: "Čt 16:00 a 17:00",
      description: "Pro začátečníky i pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Brno – Černovice",
      schedule: "Út 16:00 · Čt 16:00 a 17:00",
      description: "Pro začátečníky i pokročilé jezdce, časy upřesníme dle počtu přihlášených.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Ostrava (Ferona)",
      schedule: "Út 16:00 a 17:00",
      description: "Pro mírně pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Luka",
      schedule: "Čt od 17:00",
      description: "Pro mírně pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Újezd nad Lesy",
      schedule: "Čt 16:30 a 17:30",
      description: "Pro mírně pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Satalice",
      schedule: "Út 16:00 a 17:00",
      description: "Pro začátečníky, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
    {
      location: "Neratovice",
      schedule: "St 16:30",
      description: "Pro mírně pokročilé jezdce, max. 5 dětí ve skupině.",
      registrationLink: KOLOBEZKY_SHARED_FORM,
    },
  ],
};

/* ---------- Lední bruslení — real per-location "Kroužky" data ---------- */

const LEDNI_BRUSLENI_KROUZKY: ServiceType = {
  label: "Kroužky",
  entries: [
    {
      location: "Bronzová / Luka",
      schedule: "Po 17:00 a 18:00 · Čt 17:00 a 18:00",
      description: "Kluziště Bronzová, skupinky max. 6 dětí. Cena 1 000 Kč za 4 lekce.",
      registrationLink: "https://docs.google.com/a/inlineskola.cz/forms/d/e/1FAIpQLScc-lB-XO5vwiDgo07DlS6tPi0e-JnrFGT6Gtyu4WDj6coG7g/viewform",
    },
    {
      location: "Ládví",
      schedule: "Út a Čt 16:00 – 17:00",
      description:
        "Venkovní kluziště v areálu koupaliště Ládví, vyhrazená část ledové plochy. Cena 900–1 300 Kč dle turnusu.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSebOvH67qfzMVB1AExRf6x5vhPAdLBiYpca5fFgsQqkBnu-Gw/viewform?usp=sf_link",
    },
    {
      location: "Letňany (Ice Aréna)",
      schedule: "So 10:00 a 11:00",
      description: "Víkendový kurz v rámci veřejného bruslení. Cena 1 600 Kč za 8 lekcí.",
      registrationLink: "https://docs.google.com/a/inlineskola.cz/forms/d/e/1FAIpQLSf0QmyUrJmdQAgNcVeADhTfBmLB__Xr4flGbH167b_jzRlqRw/viewform",
    },
    {
      location: "Černý Most",
      schedule: "Út 17:15 · St 17:30",
      description: "Kluziště Černý Most, v rámci veřejného bruslení. Cena 800 Kč za 4 lekce.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSezytPHL97CLoybbuCBVPRRxgSE5tSiwijC2vdn7044ufM3Kg/viewform?usp=sf_link",
    },
    {
      location: "Pankrác (Arkády)",
      schedule: "Dle rozpisu veřejného bruslení",
      description: "Kluziště Arkády Pankrác. Cena 1 400 Kč za 6 lekcí.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLScMOX72FYMJ9gEEY0cDccVURZ_IFFRxyXDrg5J6KJ8OjXjbiA/viewform?usp=sf_link",
    },
    {
      location: "Harfa",
      schedule: "Út 16:00 (začátečníci) a 17:00 (pokročilí)",
      description: "Kluziště Harfa. Cena 1 400 Kč za 6 lekcí.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdzInZz7SZuUJbcSFytG2Y_Ga-11lkau9qy356zCemFVBTjXA/viewform?usp=sf_link",
    },
    {
      location: "Dejvice – Kulaťák",
      schedule: "St 16:00 (začátečníci) a 17:00 (pokročilí)",
      description: "Kluziště Dejvice. Cena 1 400 Kč za 6 lekcí.",
      registrationLink: ph("ledni-brusleni-dejvice"),
    },
    {
      location: "Podolí",
      schedule: "St 16:00 (začátečníci) a 17:00 (pokročilí)",
      description: "Kluziště Podolí. Cena 1 400 Kč za 6 lekcí.",
      registrationLink: ph("ledni-brusleni-podoli"),
    },
    {
      location: "Bohnice – Krakov",
      schedule: "St 16:00 a 17:00",
      description: "Kluziště Bohnice-Krakov. Cena 1 400 Kč za 6 lekcí.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdzInZz7SZuUJbcSFytG2Y_Ga-11lkau9qy356zCemFVBTjXA/viewform?usp=sf_link",
    },
  ],
};

/* ---------- Cyklistika — real per-location "Kroužky" data ---------- */

const CYKLISTIKA_SHARED_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSdRYBWTfeRd28MzIzzOceUae_K4TLgoJO0Luc3ITaijKOmKpA/viewform?usp=sf_link";

const CYKLISTIKA_KROUZKY: ServiceType = {
  label: "Kroužky",
  entries: [
    {
      location: "Letňany (Lesopark)",
      schedule: "Po + St 17:00 – 18:30",
      description: "Horská kola, technika jízdy, kondice — příprava na příležitostné závody.",
      registrationLink: CYKLISTIKA_SHARED_FORM,
    },
    {
      location: "Hostivař (Na Šancích)",
      schedule: "Čt 16:30 – 18:00",
      description: "Trénink obratnosti a jízdy v terénu, sraz v areálu Na Šancích.",
      registrationLink: CYKLISTIKA_SHARED_FORM,
    },
    {
      location: "Černý Most",
      schedule: "St 15:00 – 16:30",
      description: "Technika jízdy, rychlost a vytrvalost pro mladší jezdce.",
      registrationLink: CYKLISTIKA_SHARED_FORM,
    },
  ],
};

/* ---------- Kanoistika — real "Troja" data (client lists Výlety/Tábory/Školy) ---------- */

const KANOISTIKA_VYLETY: ServiceType = {
  label: "Výlety",
  entries: [
    {
      location: "Troja (loděnice HG Sport)",
      schedule: "Út 17:00 – 18:30 (5.5.–29.9., 12 lekcí)",
      description:
        "Kajaky, rafty na klidné i divoké vodě a paddleboardy pod vedením licencovaných instruktorů. Pro děti 8–14 let.",
      registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdinh32_euJ208SmMZ9KHqnnCQ4F9Npc4aDwPdHW-lQyEvEAg/viewform?usp=send_form",
    },
  ],
};

/* ---------- Paddleboardy — real trip data, no registration link on old site ---------- */

const PADDLEBOARDY_VYLETY: ServiceType = {
  label: "Výlety",
  entries: [
    {
      location: "Zbraslav – Braník",
      schedule: "Na vyžádání",
      description: "Pohodové splutí řeky, kompletní servis včetně vybavení a instruktáže.",
      registrationLink: ph("paddleboardy-zbraslav-branik"),
    },
    {
      location: "Beroun – Zadní Třebáň",
      schedule: "Na vyžádání",
      description: "Pohodové splutí řeky, kompletní servis včetně vybavení a instruktáže.",
      registrationLink: ph("paddleboardy-beroun-trebani"),
    },
    {
      location: "Troja – Klecánky",
      schedule: "Na vyžádání",
      description: "Pohodové splutí řeky, kompletní servis včetně vybavení a instruktáže.",
      registrationLink: ph("paddleboardy-troja-klecanky"),
    },
    {
      location: "Brandýs nad Labem",
      schedule: "Na vyžádání",
      description: "Pohodové splutí řeky, kompletní servis včetně vybavení a instruktáže.",
      registrationLink: ph("paddleboardy-brandys"),
    },
  ],
};

/* ---------- Lyžování — real jednodenní camp data ---------- */

const LYZOVANI_JEDNODENNI: ServiceType = {
  label: "Jednodenní campy",
  entries: [
    {
      location: "Herlíkovice / Bubákov (Krkonoše)",
      schedule: "Vybrané soboty, leden – březen, odjezd 7:30 z Letňan",
      description:
        "Celodenní lyžařský výlet skibusem pro děti 8–15 let, které zvládnou samostatnou jízdu na vleku. Cena 2 670 Kč.",
      registrationLink: "https://sportfun-camp-s-r-o.reenio.cz/cs/view/lyzovani-f12/jednodenni-kemp-s34383/2026-01-03;viewMode=day",
    },
  ],
};

/* ---------- Sport detail records ---------- */

export const SPORTS_DETAIL: Record<SportNavSlug, SportDetail> = {
  brusleni: {
    slug: "brusleni",
    pillLabel: "Kroužky",
    title: "Kroužky inline bruslení",
    description:
      "Pro děti i dospělé pořádáme pravidelné kurzy inline bruslení. Naučíte se správný postoj, brždění, jízdu v zatáčkách i pokročilé techniky — vše hravou a zábavnou formou pod dohledem zkušených instruktorů.",
    poster: "/photos/hero-skatepark.jpg",
    topics: COMMON_TOPICS_KIDS,
    services: [
      BRUSLENI_KROUZKY,
      primestskeTabory("brusleni"),
      jednodenniCampy("brusleni"),
      kurzyProDospele("brusleni"),
      individualniVyuka("brusleni"),
      zavody("brusleni"),
      proSkolyASkolky("brusleni"),
    ],
  },
  "freestyle-kolobezky": {
    slug: "freestyle-kolobezky",
    pillLabel: "Kurzy",
    title: "Kurzy freestyle koloběžek",
    description:
      "Freestyle koloběžky jsou jeden z nejrychleji rostoucích sportů. Naučíme vás základní techniku jízdy, skoky a triky, které zvládnete bezpečně a s radostí. Lekce probíhají v moderních skateparcích.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Skoky a triky", tone: "yellow" },
      { label: "Rovnováha", tone: "green" },
      { label: "Bezpečné dopady", tone: "lilac" },
      { label: "Trikové základy", tone: "pink" },
      { label: "Skateparkové prvky", tone: "blue" },
      { label: "Sebejistota", tone: "orange" },
    ],
    services: [
      KOLOBEZKY_KROUZKY,
      primestskeTabory("kolobezky"),
      jednodenniCampy("kolobezky"),
      individualniVyuka("kolobezky"),
    ],
  },
  "ledni-brusleni": {
    slug: "ledni-brusleni",
    pillLabel: "Kroužky",
    title: "Kroužky ledního bruslení",
    description:
      "Lední bruslení rozvíjí rovnováhu, koordinaci a kondici jako málokterý sport. Pro děti i dospělé vedeme začátečnické i pokročilé skupiny na pražských zimních stadionech.",
    poster: "/photos/kid-D190.jpg",
    topics: [
      { label: "Správný postoj", tone: "yellow" },
      { label: "Skluz a rovnováha", tone: "green" },
      { label: "Brždění", tone: "lilac" },
      { label: "Jízda vzad", tone: "pink" },
      { label: "Hravá forma", tone: "blue" },
      { label: "Bezpečnost", tone: "mint" },
    ],
    services: [
      LEDNI_BRUSLENI_KROUZKY,
      kurzyProDetiADospele("ledni-brusleni"),
      individualniVyuka("ledni-brusleni"),
      proSkolyASkolky("ledni-brusleni"),
    ],
  },
  paddleboardy: {
    slug: "paddleboardy",
    pillLabel: "Výlety",
    title: "Výlety na paddleboardech",
    description:
      "Paddleboarding je krásný letní sport, který zvládne každý. Pořádáme jednodenní výlety i víkendové akce — užijete si pohyb na vodě, krásnou přírodu a skvělou partu.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Bezpečnost na vodě", tone: "yellow" },
      { label: "Pádlování", tone: "green" },
      { label: "Rovnováha", tone: "lilac" },
      { label: "Otáčení a brždění", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Příroda", tone: "mint" },
    ],
    services: [PADDLEBOARDY_VYLETY, primestskeTabory("paddleboardy")],
  },
  kanoistika: {
    slug: "kanoistika",
    pillLabel: "Kurzy",
    title: "Kurzy kanoistiky",
    description:
      "Vodácké kurzy pro děti i dospělé. Naučíme vás techniku pádlování, manévrování s lodí a bezpečné chování na vodě — pod dohledem zkušených instruktorů a v krásném prostředí.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Technika pádlování", tone: "yellow" },
      { label: "Bezpečnost", tone: "green" },
      { label: "Manévrování", tone: "lilac" },
      { label: "Týmová práce", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Vodácká etika", tone: "orange" },
    ],
    services: [KANOISTIKA_VYLETY, primestskeTabory("kanoistika"), proSkoly("kanoistika")],
  },
  lyzovani: {
    slug: "lyzovani",
    pillLabel: "Kurzy",
    title: "Kurzy lyžování",
    description:
      "Zimní lyžařské kurzy pro děti i dospělé. Pořádáme víkendové i týdenní pobyty na nejlepších českých i rakouských sjezdovkách. Pro začátečníky i pokročilé.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Pluh a oblouky", tone: "yellow" },
      { label: "Carving", tone: "green" },
      { label: "Bezpečnost", tone: "lilac" },
      { label: "Volný terén", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Hravá forma", tone: "mint" },
    ],
    services: [
      individualniVyuka("lyzovani"),
      genericService(
        "Kroužky",
        "Pravidelné kroužky lyžování v zimní sezóně, provozované ve spolupráci s Lyžeškolou.",
        "https://lyzeskola.cz/pro-skoly-a-skolky",
        "Více informací",
        "lyzovani",
      ),
      LYZOVANI_JEDNODENNI,
    ],
  },
  cyklistika: {
    slug: "cyklistika",
    pillLabel: "Kurzy",
    title: "Kurzy cyklistiky",
    description:
      "Naučíme vaše děti bezpečnou jízdu na kole — od prvních metrů bez koleček po jízdu v městském provozu. Pořádáme i sportovní kurzy pro pokročilé.",
    poster: "/photos/hero-skatepark.jpg",
    topics: [
      { label: "Rovnováha", tone: "yellow" },
      { label: "Brždění", tone: "green" },
      { label: "Pravidla provozu", tone: "lilac" },
      { label: "Technika jízdy", tone: "pink" },
      { label: "Kondice", tone: "blue" },
      { label: "Bezpečnost", tone: "mint" },
    ],
    services: [
      CYKLISTIKA_KROUZKY,
      individualniVyuka("cyklistika"),
      primestskeTabory("cyklistika"),
    ],
  },
};

export function getSportDetail(slug: string): SportDetail | undefined {
  return (SPORTS_DETAIL as Record<string, SportDetail>)[slug];
}
