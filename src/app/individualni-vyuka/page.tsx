import type { Metadata } from "next";
import Link from "next/link";
import { User } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Individuální výuka | Inlineškola.cz",
  description: "Výuka bruslení přizpůsobená přesně vám. Termíny dle dohody, tempo dle vašich potřeb.",
};

const STEPS = [
  {
    num: "01",
    title: "Kontaktujte nás",
    text: "Napište nebo zavolejte. Domluvíme se na vašich cílech a dostupnosti.",
  },
  {
    num: "02",
    title: "Domluvíme termín",
    text: "Vybereme vhodný čas a místo, které vám vyhovuje.",
  },
  {
    num: "03",
    title: "Začneme trénovat",
    text: "Instruktor se věnuje pouze vám — maximální pokrok za minimální čas.",
  },
];

export default async function IndividualniVyukaPage() {
  const t = await getTextyStranky("individualni-vyuka");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<User className="h-3.5 w-3.5" />}>
              {t.text("pill", "Individuální")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Individuální výuka")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Výuka přizpůsobená přesně vám. Termíny dle dohody, tempo dle vašich potřeb. Ideální pro rychlý pokrok nebo specifické cíle.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Steps */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Jak to funguje
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STEPS.map((step) => (
                <div key={step.num} className="text-left">
                  <div className="text-6xl font-bold text-foreground opacity-20 leading-none mb-3">
                    {step.num}
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info box */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-6">
              <ul className="space-y-2 font-medium text-black">
                <li>• <strong>Délka lekce:</strong> 60 minut</li>
                <li>• <strong>Místo:</strong> dle dohody, Praha</li>
                <li>• <strong>Cena:</strong> podle počtu lekcí a osob — ozvěte se nám</li>
                <li>• <strong>Skupiny:</strong> 1–3 osoby</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-[10px] bg-brand-yellow text-black border-2 border-black px-8 py-3 font-medium transition-colors duration-200 hover:bg-black hover:text-brand-yellow"
          >
            Domluvit lekci
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
