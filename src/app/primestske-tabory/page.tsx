import type { Metadata } from "next";
import Link from "next/link";
import { Sun } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Příměstské tábory | Inlineškola.cz",
  description: "Týdenní prázdninové tábory plné sportu, zábavy a přátelství pro děti od 6 do 15 let v Praze.",
};

const WHY_CARDS = [
  {
    emoji: "🏕️",
    title: "Sport & Zábava",
    text: "Každý den plný pohybu, her a nových dovedností.",
  },
  {
    emoji: "👨‍🏫",
    title: "Zkušení vedoucí",
    text: "Proškolení instruktoři s láskou ke sportu a dětem.",
  },
  {
    emoji: "📍",
    title: "Praha a okolí",
    text: "Tábory probíhají na skvělých místech v dosahu Prahy.",
  },
];

export default function PrimestskeTaboryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Sun className="h-3.5 w-3.5" />}>
              Tábory
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Příměstské tábory
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Týdenní prázdninové tábory plné sportu, zábavy a přátelství.
              Pro děti od 6 do 15 let, každé léto v Praze a okolí.
            </SectionLead>
          </div>
        </section>

        {/* Why cards */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Proč naše tábory?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {WHY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 text-center"
                >
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Termíny info box */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Letošní termíny
            </h2>
            <div className="bg-brand-yellow rounded-2xl p-6 font-medium text-black">
              Termíny pro letošní sezónu budou brzy zveřejněny. Sledujte nás na sociálních sítích
              nebo nás kontaktujte pro více informací.
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-full bg-brand-yellow text-black border-2 border-black px-8 py-3 font-medium transition-colors duration-200 hover:bg-black hover:text-brand-yellow"
          >
            Zjistit více
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
