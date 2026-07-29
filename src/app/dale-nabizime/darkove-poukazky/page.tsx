import type { Metadata } from "next";
import Link from "next/link";
import { Gift } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Dárkové poukázky | Inlineškola.cz",
  description: "Darujte zážitek z bruslení. Dárkové poukázky na kurzy, tábory a individuální výuku Inlineškola.cz.",
};

const VOUCHERS = [
  { emoji: "🎟️", title: "Poukázka na lekci", text: "Jedna lekce inline bruslení nebo jiného sportu dle výběru obdarovaného. Skvělý dárek pro každého." },
  { emoji: "📚", title: "Poukázka na kroužek", text: "Poukázka na celý kroužek — ideální pro děti, které chtějí sportovat pravidelně." },
  { emoji: "🏕️", title: "Poukázka na tábor", text: "Darujte týden plný sportu a zábavy. Poukázka na letní příměstský tábor." },
  { emoji: "💰", title: "Hodnotová poukázka", text: "Poukázka na libovolnou hodnotu, kterou může obdarovaný použít na jakoukoliv naši službu." },
];

const STEPS = [
  { num: "01", title: "Kontaktujte nás", text: "Napište nebo zavolejte. Domluvíme se na typu a hodnotě poukázky." },
  { num: "02", title: "Zaplaťte online", text: "Platba převodem nebo hotově. Poukázku vystavíme ihned po přijetí platby." },
  { num: "03", title: "Předejte dárek", text: "Poukázku zašleme emailem nebo poštou. Platnost 12 měsíců od vystavení." },
];

export default function DarkovePoukazkyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Gift className="h-3.5 w-3.5" />}>
              Dárky
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Dárkové poukázky
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Nevíte co darovat? Darujte zážitek. Poukázky na bruslení jsou originálním
              a nezapomenutelným dárkem pro děti i dospělé.
            </SectionLead>
          </div>
        </section>

        {/* Voucher types */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Typy poukázek
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VOUCHERS.map((v) => (
                <div key={v.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{v.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to buy steps */}
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Jak poukázku získat
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STEPS.map((step) => (
                <div key={step.num} className="text-left">
                  <div className="text-6xl font-bold text-foreground opacity-20 leading-none mb-3">{step.num}</div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-yellow rounded-2xl p-6">
              <ul className="space-y-2 font-medium text-black">
                <li>• <strong>Platnost:</strong> 12 měsíců od vystavení</li>
                <li>• <strong>Forma:</strong> elektronická (email) nebo tištěná</li>
                <li>• <strong>Hodnota:</strong> podle vašeho výběru — domluvíme se</li>
                <li>• <strong>Přenositelnost:</strong> poukázku může využít kdokoliv</li>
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
            Objednat poukázku
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
