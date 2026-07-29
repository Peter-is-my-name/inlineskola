import type { Metadata } from "next";
import Link from "next/link";
import { Zap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Jednodenní akce | Inlineškola.cz",
  description: "Jednodenní campy, závody, teambuildingy a narozeninové oslavy na bruslích v Praze.",
};

const CARDS = [
  {
    emoji: "⚡",
    title: "Jednodenní campy",
    text: "Celodenní program plný tréninku a zábavy. Vhodné pro všechny úrovně.",
  },
  {
    emoji: "🏆",
    title: "Závody",
    text: "Závodní akce pro všechny věkové kategorie. Přijďte si změřit síly!",
  },
  {
    emoji: "🤝",
    title: "Teambuildingy",
    text: "Sportovní akce pro firmy a kolektivy. Bruslení jako skvělý teambuilding.",
  },
  {
    emoji: "🎂",
    title: "Narozeninové oslavy",
    text: "Nezapomenutelná oslava narozenin na bruslích pro vaše dítě a jeho přátele.",
  },
];

export default async function JednodenníAkcePage() {
  const t = await getTextyStranky("jednodenni-akce");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Zap className="h-3.5 w-3.5" />}>
              {t.text("pill", "Akce")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Jednodenní akce")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Intenzivní jednodenní akce pro začátečníky i pokročilé. Skvělý způsob jak vyzkoušet nový sport nebo zdokonalit svou techniku.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Cards */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Typy akcí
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

        {/* Social info box */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-6">
              <p className="font-medium text-black mb-4">
                Termíny aktuálních akcí sdílíme na Instagramu a Facebooku. Sledujte nás!
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/inlineskola.cz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-5 py-2 font-medium text-sm transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/inlineskola.cz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-5 py-2 font-medium text-sm transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Facebook
                </a>
              </div>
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
