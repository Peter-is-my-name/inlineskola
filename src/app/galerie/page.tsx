import type { Metadata } from "next";
import { Camera } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Fotogalerie | Inlineškola.cz",
  description: "Fotogalerie z kurzů, táborů a sportovních akcí Inlineškola.cz.",
};

const CATEGORIES = [
  { emoji: "🛼", label: "Inline bruslení", count: "Kroužky, campy, závody" },
  { emoji: "🏕️", label: "Příměstské tábory", count: "Letní sezóny 2018–2024" },
  { emoji: "⛸️", label: "Lední bruslení", count: "Výuka na ledě" },
  { emoji: "🛴", label: "Freestyle koloběžky", count: "Triky a technika" },
  { emoji: "🏆", label: "Závody a akce", count: "Závodní sezóny" },
  { emoji: "🎓", label: "Školy a školky", count: "Výukové programy" },
];

export default function GaleriePage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Camera className="h-3.5 w-3.5" />}>
              Fotogalerie
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Galerie
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Podívejte se, jak to u nás vypadá. Fotky z kurzů, táborů, závodů
              a dalších akcí za více než 12 let působení v Praze.
            </SectionLead>
          </div>
        </section>

        {/* Category grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Kategorie fotek
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col gap-3"
                >
                  <div className="text-4xl">{cat.emoji}</div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base mb-1">{cat.label}</h3>
                    <p className="text-gray-500 text-sm">{cat.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social CTA — main gallery is on Instagram */}
        <section className="py-4 pb-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-8 text-center">
              <p className="font-display font-semibold text-foreground text-xl sm:text-2xl mb-2">
                Nejvíce fotek najdete na Instagramu
              </p>
              <p className="text-foreground/70 text-base mb-6">
                Sledujte nás a buďte první, kdo uvidí fotky z našich akcí.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.instagram.com/inlineskola.cz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border-2 border-black bg-black text-white px-6 py-2.5 font-medium transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Instagram @inlineskola.cz
                </a>
                <a
                  href="https://www.facebook.com/inlineskola.cz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border-2 border-black bg-black text-white px-6 py-2.5 font-medium transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Facebook inlineskola.cz
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
