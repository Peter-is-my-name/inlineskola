import type { Metadata } from "next";
import Link from "next/link";
import { Users, Heart, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

export const metadata: Metadata = {
  title: "Organizace | Inlineškola.cz",
  description: "Jsme sportovní škola s tradicí od roku 2012. Poznajte náš tým, naše hodnoty a jak se k nám přidat.",
};

const VALUES = [
  { emoji: "🏅", title: "Od roku 2012", text: "Více než 12 let zkušeností s výukou bruslení a dalších sportů pro děti i dospělé v Praze." },
  { emoji: "👨‍🏫", title: "Zkušení instruktoři", text: "Náš tým tvoří certifikovaní trenéři a instruktoři s vášní pro sport a práci s dětmi." },
  { emoji: "❤️", title: "Bezpečnost na prvním místě", text: "Každý kurz probíhá v bezpečném prostředí s důrazem na správnou techniku a vybavení." },
  { emoji: "🌍", title: "Praha a okolí", text: "Působíme na desítkách míst v Praze a okolí, aby byl sport dostupný co největšímu počtu lidí." },
];

const ENTITIES = [
  {
    name: "Sportfun Camp s.r.o.",
    ic: "04966881",
    address: "Ostravská 623, Praha 18",
    desc: "Provozovatel komerčních sportovních kurzů, táborů a akcí.",
  },
  {
    name: "Sportškola z.s.",
    ic: "07136323",
    address: "Štúrova 1755, Praha 4",
    desc: "Spolek zaměřený na výuku sportu a rozvoj mládežnického sportu.",
  },
];

const SUPPORTERS = [
  { name: "Magistrát hl. m. Prahy", desc: "Podpora sportovních aktivit pro mládež" },
  { name: "Ministerstvo školství, mládeže a tělovýchovy", desc: "Grantová podpora sportovních programů" },
  { name: "Městské části Prahy", desc: "Spolupráce na komunitním sportu v Praze" },
  { name: "Czech Inline", desc: "Národní svaz inline bruslení" },
];

export default function OrganizacePage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Users className="h-3.5 w-3.5" />}>
              O nás
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Kdo jsme
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Inlineškola.cz je sportovní škola s tradicí od roku 2012. Učíme inline bruslení,
              lední bruslení, freestyle koloběžky a další sporty děti i dospělé po celé Praze.
            </SectionLead>
          </div>
        </section>

        {/* Values grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VALUES.map((v) => (
                <div key={v.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="text-3xl mb-3">{v.emoji}</div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Náš tým */}
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-6">
              Náš tým
            </h2>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <p className="text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
                Náš tým tvoří více než 20 aktivních instruktorů a trenérů. Všichni procházejí
                pravidelným školením a mají certifikaci v příslušném sportu. Věříme, že
                kvalitní výuka začíná kvalitními lidmi — proto si zakládáme na přátelském,
                ale profesionálním přístupu ke každému svěřenci.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["Inline bruslení", "Lední bruslení", "Koloběžky", "Cyklistika", "Lyžování", "Paddleboard", "Kanoistika"].map((sport) => (
                  <span key={sport} className="rounded-full bg-brand-yellow border border-foreground/20 px-4 py-1.5 text-sm font-medium text-foreground">
                    {sport}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Právní subjekty */}
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-8">
              Právní subjekty
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ENTITIES.map((e) => (
                <div key={e.name} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h3 className="font-semibold text-foreground text-lg mb-1">{e.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">IČ: {e.ic} &nbsp;·&nbsp; {e.address}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Připoj se k nám */}
        <section id="pripoj-se" className="py-12 sm:py-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="flex justify-center mb-6">
              <SectionPill tone="yellow" icon={<Heart className="h-3.5 w-3.5" />}>
                Kariéra
              </SectionPill>
            </div>
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-4">
              Připoj se k nám
            </h2>
            <p className="text-gray-600 text-base leading-relaxed text-center max-w-2xl mx-auto mb-8">
              Hledáme nadšené instruktory a trenéry, kteří chtějí sdílet svou lásku ke sportu
              s dětmi i dospělými. Nabízíme flexibilní spolupráci, přátelský kolektiv a možnost
              profesního rozvoje.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {[
                { num: "01", title: "Napiš nám", text: "Pošli email s informacemi o sobě a svých sportovních zkušenostech." },
                { num: "02", title: "Osobní setkání", text: "Pozveme tě na neformální setkání s naším týmem." },
                { num: "03", title: "Začínáme", text: "Projdeš zaškolením a začneš pracovat s prvními svěřenci." },
              ].map((step) => (
                <div key={step.num} className="text-left">
                  <div className="text-6xl font-bold text-foreground opacity-20 leading-none mb-3">{step.num}</div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-brand-yellow text-black border-2 border-black px-8 py-3 font-medium transition-colors duration-200 hover:bg-black hover:text-brand-yellow"
              >
                <Mail className="h-4 w-4" />
                Napsat nám
              </Link>
            </div>
          </div>
        </section>

        {/* Podporují nás */}
        <section id="podporuji" className="py-12 sm:py-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              Podporují nás
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SUPPORTERS.map((s) => (
                <div key={s.name} className="rounded-2xl border border-gray-200 bg-white p-5 flex items-start gap-4">
                  <div className="mt-0.5 h-10 w-10 shrink-0 rounded-full bg-brand-yellow flex items-center justify-center text-foreground font-bold text-lg">
                    {s.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{s.name}</h3>
                    <p className="text-gray-500 text-sm">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
