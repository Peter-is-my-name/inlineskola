import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Mail, Check, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Připoj se k nám | Inlineškola.cz",
  description:
    "Hledáme nové instruktory pro letní příměstské tábory — inline bruslení, cyklistiku, kanoistiku, paddleboardy a freestyle koloběžky. Přidej se k našemu týmu.",
};

/* Zálohy — použijú sa, len ak text v databáze chýba. */
const OFFERS = [
  "Práci v přátelském kolektivu",
  "Školení didaktiky sportu a sportovních her",
  "Mzdu ve výši 120–155 Kč na hodinu",
  "Firemní benefity — trička, sleva na brusle a sportovní vybavení",
  "Možnost výběru termínu i lokality — jeden týden nebo celé prázdniny",
  "Práci na DPP nebo živnostenský list",
  "Časté stmelovací akce pro celý tým",
];

const EXPECTATIONS = [
  "Aktivní a pracovitý přístup",
  "Vysokou sportovní úroveň",
  "Spolehlivost",
  "Zkušenost s prací s dětmi, trenérstvím nebo profesionálním sportem",
  "Ochotu pracovat celý táborový turnus — 5 dní v kuse, 8:00–17:00",
  "Aktivní účast na firemních školeních",
  "Vůdčí schopnosti",
];

const STEPS = [
  {
    num: "01",
    title: "Napiš nám",
    text: (
      <>
        Pošli e-mail na <strong className="font-bold text-foreground">info@inlineskola.cz</strong> a
        přilož životopis se svými sportovními zkušenostmi.
      </>
    ),
  },
  {
    num: "02",
    title: "Osobní setkání",
    text: "Pozveme tě na neformální setkání, kde si popovídáme a poznáme se navzájem.",
  },
  {
    num: "03",
    title: "Začínáme",
    text: "Projdeš zaškolením v didaktice sportu a začneš pracovat s prvními svěřenci na táboře.",
  },
];

export default async function PripojSeKNamPage() {
  const t = await getTextyStranky("pripoj-se-k-nam");
  const offers = t.zoznam("offers", OFFERS);
  const expectations = t.zoznam("expectations", EXPECTATIONS);
  const steps = STEPS.map((s, i) => ({
    ...s,
    title: t.text(`step${i + 1}_title`, s.title),
    text: t.text(`step${i + 1}_text`, "") || s.text,
  }));

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="yellow" icon={<Heart className="h-3.5 w-3.5" />}>
              {t.text("pill", "Kariéra")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Připoj se k nám")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Do našeho týmu hledáme nové instruktory pro letní příměstské tábory. Užíváš si práci spojenou se sportem, zábavou a prima lidmi? Přes léto pořádáme desítky táborů se zaměřením na inline bruslení, cyklistiku, kanoistiku, paddleboardy a freestyle koloběžky — přidej se k nám.",
              )}
            </SectionLead>
          </div>
        </section>

        {/* Photo + offers/expectations */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-start">
              <div className="order-3 lg:order-1 relative mx-auto lg:mx-0 w-full max-w-[280px] lg:max-w-none aspect-[888/1974]">
                <Image
                  src="/careers/join-us-hero-v2.png"
                  alt="Instruktorka Inlineškoly v týmovém tričku na inline bruslích"
                  fill
                  sizes="(min-width: 1024px) 320px, 280px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="font-display font-semibold text-foreground text-xl mb-4">
                    {t.text("offers_heading", "Co nabízíme")}
                  </h2>
                  <ul className="space-y-2.5">
                    {offers.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-600 leading-relaxed">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-cta-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="font-display font-semibold text-foreground text-xl mb-4">
                    {t.text("expectations_heading", "Co očekáváme")}
                  </h2>
                  <ul className="space-y-2.5">
                    {expectations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-600 leading-relaxed">
                        <Users className="h-4 w-4 mt-0.5 shrink-0 text-foreground/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process steps */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-10">
              {t.text("steps_heading", "Jak to probíhá")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {steps.map((step) => (
                <div key={step.num} className="text-left">
                  <div className="text-6xl font-bold text-foreground opacity-20 leading-none mb-3">
                    {step.num}
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pt-4 pb-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="rounded-[28px] bg-brand-yellow p-8 sm:p-10 text-center">
              <p className="font-display font-semibold text-foreground text-xl sm:text-2xl mb-2">
                Máš zájem?
              </p>
              <p className="text-foreground/70 text-base mb-6">
                Napiš nám na e-mail a přilož svůj životopis. Děkujeme a těšíme se na spolupráci!
              </p>
              <a
                href="mailto:info@inlineskola.cz"
                className="inline-flex items-center gap-2 rounded-[10px] bg-foreground text-background border-2 border-foreground px-8 py-3 font-medium transition-colors duration-200 hover:bg-white hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                info@inlineskola.cz
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
