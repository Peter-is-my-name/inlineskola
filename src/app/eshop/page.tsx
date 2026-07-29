import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Eshop | Inlineškola.cz",
  description: "Eshop s inline bruslemi, helmami, chrániči a příslušenstvím. Brzy spuštěno.",
};

const CATEGORIES = [
  { emoji: "🛼", title: "Inline brusle", text: "Dětské i dospělé modely pro začátečníky i pokročilé. Overaly, boty i kolečka zvlášť." },
  { emoji: "⛸️", label: "Lední brusle", title: "Lední brusle", text: "Hokejové i krasobruslařské brusle pro každou úroveň." },
  { emoji: "⛑️", title: "Helmy a chrániče", text: "Bezpečnostní výbava — helmy, kolenní a loketní chrániče, zápěstní chrániče." },
  { emoji: "🛴", title: "Koloběžky", text: "Freestyle koloběžky pro triky i pro každodenní jízdu po Praze." },
];

export default async function EshopPage() {
  const t = await getTextyStranky("eshop");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<ShoppingBag className="h-3.5 w-3.5" />}>
              {t.text("pill", "Eshop")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Eshop")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Brzy spouštíme vlastní eshop s výbavou pro bruslení a další sporty. Zatím nás kontaktujte přímo — rádi poradíme s výběrem vybavení.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Coming soon notice */}
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-6 text-center font-medium text-black">
              Eshop je ve výstavbě — spuštění plánujeme brzy. Sledujte nás na sociálních sítích!
            </div>
          </div>
        </section>

        {/* Product categories preview */}
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Co budeme nabízet
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CATEGORIES.map((cat) => (
                <div key={cat.title} className="rounded-2xl border border-gray-200 bg-white p-6 opacity-75">
                  <div className="text-3xl mb-3">{cat.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{cat.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{cat.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <p className="text-gray-600 mb-4">Potřebujete poradit s výbavou ještě dnes?</p>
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
