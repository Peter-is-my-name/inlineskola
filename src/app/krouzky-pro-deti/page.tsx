import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Kroužky pro děti | Inlineškola.cz",
  description: "Pravidelné kroužky inline bruslení, koloběžek a dalších sportů pro děti od 5 let v Praze.",
};

const CARDS = [
  {
    emoji: "🛼",
    title: "Inline bruslení",
    text: "Kroužky pro začátečníky i pokročilé. Učíme správný postoj, brzdění a pokročilé techniky.",
  },
  {
    emoji: "🛴",
    title: "Freestyle koloběžky",
    text: "Moderní sport na koloběžkách. Triky, technika a zábava pro všechny věkové kategorie.",
  },
  {
    emoji: "⛸️",
    title: "Lední bruslení",
    text: "Výuka bruslení na ledě pro děti od 5 let. Bezpečné prostředí, zkušení trenéři.",
  },
  {
    emoji: "🚴",
    title: "Cyklistika",
    text: "Kroužky zaměřené na správnou techniku jízdy na kole a bezpečnost v silničním provozu.",
  },
];

export default async function KrouzkyProDetiPage() {
  const t = await getTextyStranky("krouzky-pro-deti");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<BookOpen className="h-3.5 w-3.5" />}>
              {t.text("pill", "Kroužky")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Kroužky pro děti")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Pravidelné kroužky inline bruslení, koloběžek a dalších sportů pro děti od 5 let. Učíme zábavnou a hravou formou pod dohledem zkušených instruktorů.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Cards */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Co kroužky nabízíme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Praktické informace
            </h2>
            <div className="bg-brand-yellow rounded-2xl p-6">
              <ul className="space-y-2 font-medium text-black">
                <li>• <strong>Věk:</strong> od 5 let</li>
                <li>• <strong>Délka lekce:</strong> 60–90 minut</li>
                <li>• <strong>Kde:</strong> Praha a okolí</li>
                <li>• <strong>Cena:</strong> dle vybraného kroužku</li>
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
            Kontaktujte nás
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
