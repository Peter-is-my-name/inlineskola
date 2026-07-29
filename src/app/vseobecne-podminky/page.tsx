import type { Metadata } from "next";
import { FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Všeobecné podmínky | Inlineškola.cz",
  description: "Všeobecné obchodní podmínky a storno podmínky pro kurzy, tábory a akce Inlineškola.cz.",
};

const SECTIONS = [
  {
    title: "1. Základní ustanovení",
    content: [
      "Tyto všeobecné podmínky (dále jen \"VOP\") upravují vztahy mezi poskytovatelem sportovních služeb Sportfun Camp s.r.o. (IČ: 04966881) a Sportškola z.s. (IČ: 07136323), provozujícími Inlineškola.cz, a jejich klienty.",
      "Přihlášením na kurz, tábor nebo jinou akci klient potvrzuje, že se s těmito podmínkami seznámil a souhlasí s nimi.",
    ],
  },
  {
    title: "2. Přihlášení a rezervace",
    content: [
      "Přihlášení probíhá prostřednictvím online formuláře, emailem na info@inlineskola.cz nebo telefonicky.",
      "Přihláška je závazná po zaplacení zálohy nebo plné ceny. Místo je rezervováno až po připsání platby na účet.",
      "V případě naplnění kapacity je klient zařazen na čekací listinu a informován o uvolnění místa.",
    ],
  },
  {
    title: "3. Platební podmínky",
    content: [
      "Platbu lze provést bankovním převodem na základě zaslané faktury nebo výzvy k platbě.",
      "Záloha ve výši 50 % je splatná do 7 dní od přihlášení. Doplatek je splatný nejpozději 14 dní před zahájením akce.",
      "Ceny jsou uvedeny včetně DPH dle platných právních předpisů.",
    ],
  },
  {
    title: "4. Storno podmínky",
    content: [
      "Storno více než 30 dní před akcí: vrácení 90 % zaplacené ceny.",
      "Storno 15–29 dní před akcí: vrácení 50 % zaplacené ceny.",
      "Storno 7–14 dní před akcí: vrácení 25 % zaplacené ceny.",
      "Storno méně než 7 dní před akcí nebo neúčast: bez nároku na vrácení.",
      "V případě závažných zdravotních důvodů doložených lékařskou zprávou je možno domluvit individuální řešení nebo přesunutí na jiný termín.",
    ],
  },
  {
    title: "5. Zdravotní způsobilost a bezpečnost",
    content: [
      "Účastník prohlašuje, že je zdravotně způsobilý k účasti na zvolené aktivitě.",
      "Při veškerých aktivitách je povinné používání ochranných pomůcek (helma, chrániče). Účastník zodpovídá za jejich vlastnictví nebo si může vypůjčit od poskytovatele.",
      "Instruktoři jsou oprávněni vyloučit účastníka z aktivit v případě nesplnění bezpečnostních požadavků nebo nevhodného chování.",
      "Každé zranění je nutno ihned nahlásit instruktorovi.",
    ],
  },
  {
    title: "6. Odpovědnost poskytovatele",
    content: [
      "Poskytovatel odpovídá za škody způsobené prokazatelně jeho zaviněním.",
      "Poskytovatel neodpovídá za škody způsobené nerespektováním pokynů instruktora, přírodními živly nebo okolnostmi vylučujícími odpovědnost.",
      "Klienti jsou pojištěni prostřednictvím zákonného pojištění. Pro rozšířenou ochranu doporučujeme individuální pojištění.",
    ],
  },
  {
    title: "7. Ochrana osobních údajů",
    content: [
      "Osobní údaje jsou zpracovávány v souladu s nařízením GDPR (EU) 2016/679 a zákonem č. 110/2019 Sb.",
      "Údaje slouží výhradně k zajištění objednaných služeb a pro zákonné účely. Nejsou předávány třetím stranám bez souhlasu.",
      "Klient má právo na přístup, opravu, výmaz nebo přenositelnost svých dat. Žádosti zasílejte na info@inlineskola.cz.",
    ],
  },
  {
    title: "8. Závěrečná ustanovení",
    content: [
      "Tyto VOP nabývají účinnosti dnem 1. 1. 2024 a jsou platné do jejich odvolání nebo aktualizace.",
      "Veškeré spory budou řešeny přednostně dohodou. V případě nedohody se smluvní strany podřizují příslušnosti soudů v České republice.",
      "Tyto podmínky se řídí právem České republiky.",
    ],
  },
];

export default async function VseobecnePodminkyPage() {
  const t = await getTextyStranky("vseobecne-podminky");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<FileText className="h-3.5 w-3.5" />}>
              {t.text("pill", "Právní dokumenty")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Všeobecné podmínky")}
            </HighlightedHeading>
            <p className="mt-4 text-sm text-gray-500 text-center">
              Platné od 1. 1. 2024 &nbsp;·&nbsp; Sportfun Camp s.r.o. &amp; Sportškola z.s.
            </p>
          </div>
        </section>

        {/* Terms content */}
        <section className="py-8 pb-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
            <div className="space-y-8">
              {SECTIONS.map((sec) => (
                <div key={sec.title} className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                  <h2 className="font-display font-semibold text-foreground text-lg sm:text-xl mb-4">
                    {sec.title}
                  </h2>
                  <ul className="space-y-3">
                    {sec.content.map((item, i) => (
                      <li key={i} className="flex gap-3 text-gray-600 text-base leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/30" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-brand-yellow rounded-2xl p-6">
              <p className="font-medium text-black mb-1">Máte otázky k podmínkám?</p>
              <p className="text-black/70 text-sm">
                Napište nám na{" "}
                <a href="mailto:info@inlineskola.cz" className="underline font-medium">
                  info@inlineskola.cz
                </a>{" "}
                nebo zavolejte na 724 92 92 69.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
