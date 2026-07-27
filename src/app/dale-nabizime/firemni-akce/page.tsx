import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Firemní akce | Inlineškola.cz",
  description: "Sportovní teambuilding a firemní akce na bruslích v Praze. Nezapomenutelné zážitky pro váš tým.",
};

const OFFERINGS = [
  { emoji: "🛼", title: "Bruslení jako teambuilding", text: "Společné bruslení v příjemné atmosféře. Vhodné i pro naprosté začátečníky — instruktoři se postarají o každého." },
  { emoji: "🏆", title: "Závodní den", text: "Organizujeme interní závody a hry na bruslích. Soutěžení v týmech, ceny pro vítěze a skvělá atmosféra." },
  { emoji: "🎓", title: "Workshop pro firmy", text: "Krátký kurz bruslení pro skupiny — základy, techniky a bezpečnost. Ideální jako odpolední aktivita." },
  { emoji: "🤝", title: "Kombinované akce", text: "Bruslení jako součást větší firemní akce — kombinace s grilem, teambuildingovými hrami nebo večerním programem." },
];

const INCLUDES = [
  "Instruktoři po celou dobu akce",
  "Zapůjčení základního vybavení (přilby, chrániče)",
  "Přizpůsobení programu vaší skupině",
  "Organizace na místě — nemusíte řešit logistiku",
  "Možnost zapůjčení bruslic pro účastníky bez vlastních",
];

export default function FiremniAkcePage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Briefcase className="h-3.5 w-3.5" />}>
              Firmy
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Firemní akce
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Bruslení je skvělý teambuilding. Netradiční, aktivní a zaručeně zábavný.
              Postaráme se o vše — vy si jen užijete skvělý den se svým týmem.
            </SectionLead>
          </div>
        </section>

        {/* Offerings */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Co nabízíme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {OFFERINGS.map((o) => (
                <div key={o.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{o.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{o.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Co je v ceně
            </h2>
            <div className="bg-brand-yellow rounded-2xl p-6">
              <ul className="space-y-2">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex gap-3 font-medium text-black">
                    <span>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Practical info */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <ul className="space-y-2 text-gray-600 text-base">
                <li>• <strong className="text-foreground">Velikost skupiny:</strong> od 10 do 100+ osob</li>
                <li>• <strong className="text-foreground">Délka akce:</strong> 2–6 hodin dle domluvy</li>
                <li>• <strong className="text-foreground">Místo:</strong> Praha a okolí, dle dohody</li>
                <li>• <strong className="text-foreground">Termín:</strong> kdykoli v roce, víkendy i pracovní dny</li>
                <li>• <strong className="text-foreground">Cena:</strong> individuální nabídka dle počtu osob a programu</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <p className="text-gray-600 mb-4">Připravíme vám nezávaznou nabídku na míru.</p>
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-[10px] bg-brand-yellow text-black border-2 border-black px-8 py-3 font-medium transition-colors duration-200 hover:bg-black hover:text-brand-yellow"
          >
            Nezávazná poptávka
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
