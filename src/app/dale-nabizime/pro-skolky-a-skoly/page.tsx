import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Pro školky a školy | Inlineškola.cz",
  description: "Sportovní výukové programy pro základní školy a mateřské školky v Praze. Bruslení, koloběžky a pohybová výchova.",
};

const PROGRAMS = [
  { emoji: "🏫", title: "Program pro MŠ (3–6 let)", text: "Hravý pohybový program zaměřený na rozvoj motoriky, rovnováhy a koordinace. Probíhá přímo ve školce nebo na hřišti." },
  { emoji: "🛼", title: "Výuka bruslení pro ZŠ", text: "Kurzy inline nebo ledního bruslení pro třídy 1.–9. ročníku. Přizpůsobeno věku a úrovni žáků." },
  { emoji: "🛴", title: "Koloběžky a kola", text: "Program zaměřený na bezpečnou jízdu na koloběžce a kole, dopravní výchovu a správnou techniku." },
  { emoji: "🏊", title: "Pohybová výchova", text: "Komplexní pohybový program jako náhrada nebo doplněk standardní tělesné výchovy." },
];

const HOW = [
  { num: "01", title: "Poptejte nás", text: "Napište nebo zavolejte. Domluvíme se na programu, věku dětí a termínu." },
  { num: "02", title: "Přijedeme k vám", text: "Instruktoři dorazí přímo do vaší školy nebo školky. Nic nemusíte organizovat." },
  { num: "03", title: "Program proběhne", text: "Děti se zapojí do zábavného pohybového programu pod odborným vedením." },
];

export default function ProSkolkyASkolyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<GraduationCap className="h-3.5 w-3.5" />}>
              Školy
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Pro školky a školy
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Přinášíme sport přímo do škol a školek. Naše výukové programy jsou uzpůsobeny
              věku dětí a probíhají pod dohledem zkušených a certifikovaných instruktorů.
            </SectionLead>
          </div>
        </section>

        {/* Programs */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Naše programy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PROGRAMS.map((p) => (
                <div key={p.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{p.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{p.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Jak to funguje
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {HOW.map((step) => (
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
                <li>• <strong>Věk:</strong> 3–15 let (MŠ i ZŠ)</li>
                <li>• <strong>Místo:</strong> ve vaší škole nebo na hřišti v Praze</li>
                <li>• <strong>Délka programu:</strong> 45–90 minut</li>
                <li>• <strong>Vybavení:</strong> přineseme s sebou</li>
                <li>• <strong>Cena:</strong> dle dohody, výhodné skupinové ceny</li>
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
            Nezávazná poptávka pro školu
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
