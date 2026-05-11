import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Eshop",
  description:
    "Vybavení na inline bruslení, doplňky a dárkové poukazy Inlineškola.cz.",
};

export default function EshopPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[88px]">
        <PageHero
          badge="Eshop"
          title="Brzy doplníme kompletní nabídku"
          highlight="nabídku"
          subtitle="Chystáme eshop s vybavením, chrániči, helmicemi a dárkovými poukazy. Do spuštění vám rádi poradíme po telefonu nebo e‑mailu."
        />
        <section className="pb-24 px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mx-auto text-center space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Objednávky a dotazy k výběru zboží vyřizujeme osobně — napište nám,
              co hledáte, a domluvíme se na vyzvednutí nebo doručení.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex rounded-pill bg-brand-yellow text-brand-yellow-ink font-semibold px-8 py-3.5 shadow-[0_14px_30px_-16px_rgba(140,113,17,0.7)] hover:scale-[1.04] transition-transform"
            >
              Kontaktovat obchod
            </Link>
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
