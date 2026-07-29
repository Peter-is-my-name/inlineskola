import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { getContact, getLegalEntities } from "@/lib/content/settings";

export const metadata: Metadata = {
  title: "Zásady ochrany osobních údajů | Inlineškola.cz",
  description:
    "Jak Inlineškola.cz nakládá s osobními údaji účastníků kurzů, táborů a návštěvníků webu podle nařízení GDPR.",
};

/*
  Zásady ochrany osobních údajů.

  Web sbírá jméno, e-mail a telefon přes kontaktní formulář a přihlášky na
  kurzy — bez tohoto dokumentu by na to neměl právní základ. Provozovatelé
  a kontakt se načítají z nastavení, aby se dokument neroze­šel se
  skutečností pokaždé, když se změní kontaktní e-mail.
*/
type Sekce = { nadpis: string; body: string[] };

function sekce(email: string, telefon: string): Sekce[] {
  return [
    {
      nadpis: "Kdo údaje zpracovává",
      body: [
        "Správci osobních údajů jsou provozovatelé Inlineškoly uvedení níže v části „Provozovatelé“.",
        `Ve věcech ochrany osobních údajů nás kontaktujte na ${email}${telefon ? ` nebo na telefonu ${telefon}` : ""}.`,
      ],
    },
    {
      nadpis: "Jaké údaje sbíráme",
      body: [
        "Z kontaktního formuláře: jméno, příjmení, e-mail, telefon a text zprávy.",
        "Z přihlášek na kurzy a tábory: údaje o dítěti a zákonném zástupci v rozsahu potřebném pro účast — jméno, věk, kontakt a informace o zdravotních omezeních, pokud je uvedete.",
        "Z provozu webu: technické údaje nutné pro zobrazení stránky. Nepoužíváme reklamní ani sledovací cookies.",
      ],
    },
    {
      nadpis: "Proč údaje zpracováváme",
      body: [
        "Abychom vám mohli odpovědět na dotaz — právním základem je váš souhlas, který udělujete odesláním formuláře.",
        "Abychom mohli zajistit kurz nebo tábor — právním základem je plnění smlouvy.",
        "Abychom splnili zákonné povinnosti, například vedení účetnictví.",
      ],
    },
    {
      nadpis: "Jak dlouho je uchováváme",
      body: [
        "Zprávy z kontaktního formuláře uchováváme nejdéle 3 roky od poslední komunikace.",
        "Údaje z přihlášek uchováváme po dobu trvání kurzu a následně po dobu, kterou vyžadují právní předpisy — u účetních dokladů 10 let.",
        "Po uplynutí doby údaje mažeme.",
      ],
    },
    {
      nadpis: "Komu údaje předáváme",
      body: [
        "Osobní údaje neprodáváme ani nepředáváme třetím stranám pro marketingové účely.",
        "Využíváme technické dodavatele, kteří údaje zpracovávají pouze pro nás: poskytovatele hostingu a databáze (Vercel Inc., Supabase Inc.) a službu pro odesílání e-mailů (Resend, Inc.).",
        "Fotografie z kurzů a táborů zveřejňujeme jen tehdy, pokud jste k tomu dali souhlas. Souhlas můžete kdykoli odvolat a fotografii odstraníme.",
      ],
    },
    {
      nadpis: "Vaše práva",
      body: [
        "Máte právo vědět, jaké údaje o vás vedeme, a získat jejich kopii.",
        "Máte právo na opravu nepřesných údajů a na jejich výmaz, pokud pro jejich uchování nemáme zákonný důvod.",
        "Máte právo vznést námitku proti zpracování a právo souhlas kdykoli odvolat.",
        `Stačí napsat na ${email}. Ozveme se nejpozději do jednoho měsíce.`,
        "Pokud budete mít za to, že s údaji nakládáme nesprávně, můžete se obrátit na Úřad pro ochranu osobních údajů, Pplk. Sochora 27, Praha 7.",
      ],
    },
    {
      nadpis: "Děti",
      body: [
        "Kurzy jsou určeny dětem, přihlášku ale vždy podává zákonný zástupce. Údaje o dítěti zpracováváme na základě jeho souhlasu a pouze v rozsahu nutném pro bezpečný průběh kurzu.",
      ],
    },
  ];
}

export default async function ZasadyOchranyPage() {
  const [kontakt, subjekty] = await Promise.all([
    getContact(),
    getLegalEntities(),
  ]);

  const email = kontakt.email;
  const telefon = kontakt.phones[0] ?? "";

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill
              tone="lilac"
              icon={<ShieldCheck className="h-3.5 w-3.5" />}
            >
              Právní dokumenty
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Zásady ochrany osobních údajů
            </HighlightedHeading>
            <p className="mt-4 text-center text-sm text-gray-500">
              Zpracováno podle nařízení GDPR
            </p>
          </div>
        </section>

        <section className="py-8 pb-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
            <div className="space-y-8">
              {sekce(email, telefon).map((s) => (
                <div
                  key={s.nadpis}
                  className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                >
                  <h2 className="mb-4 font-display text-lg font-semibold text-foreground sm:text-xl">
                    {s.nadpis}
                  </h2>
                  <ul className="space-y-3">
                    {s.body.map((odstavec) => (
                      <li
                        key={odstavec}
                        className="flex gap-3 text-base leading-relaxed text-gray-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
                        {odstavec}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <h2 className="mb-4 font-display text-lg font-semibold text-foreground sm:text-xl">
                  Provozovatelé
                </h2>
                <div className="space-y-4">
                  {subjekty.map((s) => (
                    <div key={s.ic}>
                      <p className="font-semibold text-foreground">{s.name}</p>
                      <p className="text-base leading-relaxed text-gray-600">
                        IČ {s.ic} · {s.address}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
