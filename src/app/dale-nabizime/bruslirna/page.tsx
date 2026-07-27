import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Bruslírna | Inlineškola.cz",
  description: "Inline bruslírna v Praze — volné bruslení, půjčovna vybavení a výuka. Přijďte si zabruslit!",
};

const FEATURES = [
  { emoji: "🛼", title: "Volné bruslení", text: "Otevřená plocha pro volné bruslení bez instruktora. Ideální pro rodiny s dětmi i pokročilé." },
  { emoji: "🎿", title: "Půjčovna vybavení", text: "Půjčíme brusle, helmu i chrániče. Nemusíte mít vlastní výbavu." },
  { emoji: "👨‍🏫", title: "Výuka na místě", text: "K dispozici instruktoři pro individuální lekce nebo skupinovou výuku přímo na bruslírně." },
  { emoji: "🔒", title: "Bezpečné prostředí", text: "Uzavřená plocha s hladkým povrchem, oddělenou zónou pro začátečníky a lékárničkou na místě." },
];

export default function BruslirnaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<MapPin className="h-3.5 w-3.5" />}>
              Bruslírna
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Bruslírna
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Naše krytá inline bruslírna v Praze je otevřena pro veřejnost.
              Přijďte si zabruslit, půjčte si výbavu nebo si domluvte lekci s instruktorem.
            </SectionLead>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Co nabízíme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((f) => (
                <div key={f.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{f.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{f.text}</p>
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
                <li>• <strong>Místo:</strong> Praha (přesná adresa na vyžádání)</li>
                <li>• <strong>Provozní doba:</strong> dle aktuálního rozvrhu</li>
                <li>• <strong>Vstupné:</strong> od 80 Kč / hodina</li>
                <li>• <strong>Půjčovna:</strong> brusle od 60 Kč, helma 30 Kč, sada chráničů 30 Kč</li>
                <li>• <strong>Vhodné pro:</strong> děti od 4 let i dospělé</li>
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
            Zjistit aktuální provozní dobu
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
