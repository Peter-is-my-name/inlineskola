import type { Metadata } from "next";
import Link from "next/link";
import { Moon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Noční jízdy | Inlineškola.cz",
  description: "Noční inline bruslení po Praze. Skupinové jízdy v nočním osvětlení města — zážitek, který nezapomenete.",
};

const HIGHLIGHTS = [
  { emoji: "🌃", title: "Praha v noci", text: "Probruslit si noční Prahu je nezapomenutelný zážitek. Osvětlené ulice, minimální provoz a úžasná atmosféra." },
  { emoji: "👥", title: "Skupinová jízda", text: "Jedeme vždy v bezpečné skupině s průvodci na trase. Ideální pro party, přátele i jednotlivce." },
  { emoji: "🔦", title: "Bezpečnost", text: "Každý účastník musí mít vlastní světlo a reflexní prvky. Instruktoři jedou v čele i na konci skupiny." },
  { emoji: "📍", title: "Různé trasy", text: "Trasy vedou po osvětlených cyklostezách a stezkách Prahy. Délka 15–25 km dle vybrané trasy." },
];

export default function NocniJizdyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Moon className="h-3.5 w-3.5" />}>
              Noční jízdy
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Noční jízdy
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Zažijte Prahu z jiného úhlu — na inline bruslích, v noci, se skvělou partou.
              Pravidelné skupinové jízdy pro všechny pokročilejší bruslaře.
            </SectionLead>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {HIGHLIGHTS.map((h) => (
                <div key={h.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{h.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{h.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{h.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Co potřebujete
            </h2>
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <ul className="space-y-2 text-gray-600 text-base">
                <li>• <strong className="text-foreground">Brusle:</strong> vlastní inline brusle (půjčovna není na nočních jízdách k dispozici)</li>
                <li>• <strong className="text-foreground">Vybavení:</strong> helma, chrániče — povinné</li>
                <li>• <strong className="text-foreground">Světlo:</strong> přední a zadní světlo na bruslích nebo těle</li>
                <li>• <strong className="text-foreground">Úroveň:</strong> pokročilejší bruslař (zvládáte brzdění a zatáčení)</li>
                <li>• <strong className="text-foreground">Věk:</strong> 15+ bez doprovodu, mladší s doprovodem</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Schedule info */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-6">
              <p className="font-medium text-black mb-3">
                Termíny nočních jízd vyhlašujeme na Instagramu a Facebooku. Sledujte nás!
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.instagram.com/inlineskola.cz/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-5 py-2 font-medium text-sm transition-colors duration-200 hover:bg-white hover:text-black">
                  Instagram
                </a>
                <a href="https://www.facebook.com/inlineskola.cz" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-5 py-2 font-medium text-sm transition-colors duration-200 hover:bg-white hover:text-black">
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
