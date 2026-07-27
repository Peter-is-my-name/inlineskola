import type { Metadata } from "next";
import Link from "next/link";
import { PartyPopper } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Narozeninové oslavy | Inlineškola.cz",
  description: "Nezapomenutelná narozeninová oslava na inline bruslích v Praze. Skvělý program pro děti i dospělé.",
};

const PACKAGES = [
  {
    emoji: "🎉",
    title: "Základní balíček",
    text: "60 minut výuky bruslení pro skupinu. Instruktoři se postarají o každého účastníka. Skvělý základ pro narozeninový program.",
    detail: "od 8 dětí",
  },
  {
    emoji: "🏆",
    title: "Party balíček",
    text: "90 minut výuky + 30 minut závodů a her na bruslích. Ceny pro vítěze, legrační disciplíny a skvělá atmosféra.",
    detail: "od 8 dětí",
  },
  {
    emoji: "⭐",
    title: "Premium balíček",
    text: "Kompletní program: výuka, závody, hry a čas na volné bruslení. Instruktoři na místě po celou dobu. Na přání zorganizujeme i prostor pro dort.",
    detail: "od 10 dětí",
  },
];

const INCLUDES = [
  "Certifikovaní instruktoři po celou dobu oslavy",
  "Zapůjčení ochranného vybavení (helma + sada chráničů)",
  "Program přizpůsobený věku a úrovni dětí",
  "Organizace her a závodů",
  "Možnost půjčení bruslic pro děti bez vlastních",
];

export default function NarozeninovéOslavyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<PartyPopper className="h-3.5 w-3.5" />}>
              Oslavy
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Narozeninové oslavy
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Darujte dítěti narozeninovou oslavu, na kterou nezapomene. Bruslení, závody,
              hry a skvělá parta — to je narozeninová oslava s Inlineškola.cz.
            </SectionLead>
          </div>
        </section>

        {/* Packages */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Balíčky
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PACKAGES.map((pkg) => (
                <div key={pkg.title} className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col">
                  <div className="text-3xl mb-3">{pkg.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{pkg.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{pkg.text}</p>
                  <div className="mt-4 rounded-full bg-brand-yellow border border-foreground/10 px-3 py-1 text-xs font-semibold text-foreground w-fit">
                    {pkg.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Co je zahrnuto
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
                <li>• <strong className="text-foreground">Věk oslavence:</strong> 5–15 let (individuálně i jiný věk)</li>
                <li>• <strong className="text-foreground">Minimální počet:</strong> 8 dětí</li>
                <li>• <strong className="text-foreground">Délka:</strong> 60–120 minut dle balíčku</li>
                <li>• <strong className="text-foreground">Místo:</strong> Praha, na vybraném místě</li>
                <li>• <strong className="text-foreground">Rezervace:</strong> nejpozději 7 dní předem</li>
                <li>• <strong className="text-foreground">Cena:</strong> individuální nabídka po kontaktování</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center">
          <p className="text-gray-600 mb-4">Připravíme narozeninovou oslavu přesně na míru.</p>
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-[10px] bg-brand-yellow text-black border-2 border-black px-8 py-3 font-medium transition-colors duration-200 hover:bg-black hover:text-brand-yellow"
          >
            Rezervovat termín
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
