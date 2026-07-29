import type { Metadata } from "next";
import Link from "next/link";
import { Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Kurzy pro dospělé | Inlineškola.cz",
  description: "Kurzy inline bruslení pro dospělé všech úrovní. Učíme ve vašem tempu, v příjemné atmosféře.",
};

const CARDS = [
  {
    emoji: "🛼",
    title: "Začátečníci",
    text: "Naučíme vás základy od nuly. Bezpečně, trpělivě a zábavnou formou.",
  },
  {
    emoji: "📈",
    title: "Pokročilí",
    text: "Zdokonalte svou techniku, naučte se nové prvky a triky.",
  },
  {
    emoji: "👤",
    title: "Individuální výuka",
    text: "Výuka jen pro vás. Maximální pozornost instruktora, rychlý pokrok.",
  },
];

export default async function KurzyProDospolePage() {
  const t = await getTextyStranky("kurzy-pro-dospele");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Users className="h-3.5 w-3.5" />}>
              {t.text("pill", "Dospělí")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Kurzy pro dospělé")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Nikdy není pozdě naučit se bruslit. Naše kurzy pro dospělé jsou vedeny s respektem k vašemu tempu a v příjemné přátelské atmosféře.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Cards */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Co nabízíme dospělým
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{card.text}</p>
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
                <li>• <strong>Věk:</strong> 18+</li>
                <li>• <strong>Úroveň:</strong> všechny</li>
                <li>• <strong>Místo:</strong> Praha</li>
                <li>• <strong>Délka:</strong> 60–90 minut</li>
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
            Zapsat se
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
