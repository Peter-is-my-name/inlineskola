import type { Metadata } from "next";
import Link from "next/link";
import { Sun, Check, X, CreditCard, Quote, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import TaboryOffering from "@/components/sections/TaboryOffering";
import YouTubeVideo from "@/components/sections/YouTubeVideo";
import { getCampCategories, getCampMeta } from "@/lib/content/tabory";

export const metadata: Metadata = {
  title: "Příměstské tábory | Inlineškola.cz",
  description:
    "Sportovní příměstské tábory se zaměřením na inline bruslení, cyklistiku, vodácké sporty, multisport, freestyle koloběžky i vícedenní pobytové tábory — po celé Praze a okolí.",
};

const REGISTRATION_LINK = "https://forms.fillout.com/t/8GgBC6xi8Hus?";

export default async function PrimestskeTaboryPage() {
  const [categories, meta] = await Promise.all([
    getCampCategories(),
    getCampMeta(),
  ]);

  /*
    Nejnižší cena se počítá z vypsaných zaměření, ne napevno — jinak by
    stačilo, aby klient v administraci zdražil, a na webu by dál svítila
    stará částka, kterou by po nás rodiče právem chtěli.
  */
  const cenaOd = najnizsiCena(categories);
  const {
    whyCards: WHY_CARDS,
    dailySchedule: DAILY_SCHEDULE,
    priceIncludes: PRICE_INCLUDES,
    priceExcludes: PRICE_EXCLUDES,
    priceNotes: PRICE_NOTES,
    testimonials: TESTIMONIALS,
  } = meta;

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        {/* Hero */}
        <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
            <SectionPill tone="lilac" icon={<Sun className="h-3.5 w-3.5" />}>
              Tábory
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              Příměstské tábory
            </HighlightedHeading>
            <SectionLead className="mt-6">
              Sportovní příměstské tábory s různým zaměřením — inline bruslení, cyklistika,
              vodácké sporty, multisport, freestyle koloběžky i vícedenní pobytové tábory.
              Denně 8:00–17:00, po celou dobu prázdnin, v Praze i mimo ni.
            </SectionLead>
          </div>
        </section>

        <YouTubeVideo videoId="Q1JGBJKvP_8" title="Příměstské tábory Inlineškola.cz" />

        {/* Why cards */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
            <HighlightedHeading as="h2" size="h2" className="mb-10">
              Proč naše tábory?
            </HighlightedHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {WHY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-foreground/10 bg-white p-6 text-center"
                >
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <h3 className="font-semibold text-foreground text-base mb-2">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daily schedule timeline */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
            <HighlightedHeading as="h2" size="h2" className="mb-10">
              Jak vypadá den na táboře
            </HighlightedHeading>
            <ol className="relative space-y-6">
              <span
                aria-hidden="true"
                className="absolute left-[8.5px] top-2.5 bottom-2.5 z-0 w-[3px] bg-brand-yellow"
              />
              {DAILY_SCHEDULE.map((slot) => (
                <li key={slot.time} className="relative pl-8">
                  <span className="absolute left-0 top-0.5 z-10 flex size-5 items-center justify-center rounded-full border-2 border-foreground bg-cta-green" />
                  <p className="text-sm font-semibold text-foreground tracking-wide">{slot.time}</p>
                  <p className="text-muted-foreground text-[15px]">{slot.activity}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground italic">
              Program je orientační, konkrétní rozpis dostanete e-mailem po registraci.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <HighlightedHeading as="h2" size="h2" className="mb-10">
              Co je v ceně
            </HighlightedHeading>
            <div className="rounded-[28px] border-[1.5px] border-foreground/90 bg-white p-7 sm:p-10">
              <div className="flex items-center gap-2 mb-8">
                <CreditCard className="h-6 w-6" />
                <span className="font-display font-semibold text-2xl sm:text-3xl">
                  {cenaOd}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="font-semibold text-foreground mb-3">Cena zahrnuje</p>
                  <ul className="space-y-2.5">
                    {PRICE_INCLUDES.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[15px] text-muted-foreground">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-cta-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-3">Cena nezahrnuje</p>
                  <ul className="space-y-2.5">
                    {PRICE_EXCLUDES.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[15px] text-muted-foreground">
                        <X className="h-4 w-4 mt-0.5 shrink-0 text-cat-pink" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <ul className="mt-8 space-y-1.5 border-t border-foreground/10 pt-6">
                {PRICE_NOTES.map((note) => (
                  <li key={note} className="text-sm text-muted-foreground">
                    · {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Category + location offering */}
        <TaboryOffering categories={categories} />

        {/* Testimonials */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
            <HighlightedHeading as="h2" size="h2" className="mb-10">
              Co říkají rodiče
            </HighlightedHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.author}
                  className="rounded-2xl border border-foreground/10 bg-white p-6 flex flex-col"
                >
                  <Quote className="h-6 w-6 text-brand-yellow-ink mb-3" />
                  <blockquote className="text-[15px] text-muted-foreground leading-relaxed flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-foreground">
                    — {t.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="tabory-cta-heading" className="pt-4 pb-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="relative overflow-hidden rounded-[28px] bg-brand-yellow px-6 py-12 sm:py-16 lg:py-20 text-center">
              <h2
                id="tabory-cta-heading"
                className="font-display font-semibold text-foreground text-[clamp(28px,3.4vw,44px)] tracking-tight leading-[1.18] max-w-3xl mx-auto"
              >
                Vybrali jste tábor? Přihlaste své dítě ještě dnes.
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={REGISTRATION_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-foreground text-background font-semibold px-7 py-3.5 text-base hover:scale-[1.04] hover:brightness-110 transition-all duration-200"
                >
                  Registrovat se <ArrowRight className="size-4" />
                </a>
                <Link
                  href="/kontakt"
                  className="inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground px-7 py-3.5 text-base font-semibold hover:bg-foreground hover:text-brand-yellow transition-colors duration-200"
                >
                  Mám dotaz
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/** Najde nejnižší cenu mezi zaměřeními a vrátí ji jako „Cena od …“. */
function najnizsiCena(kategorie: { priceFrom?: string | null }[]): string {
  const ceny = kategorie
    .map((k) => k.priceFrom ?? "")
    .map((text) => ({
      text,
      cislo: Number(text.replace(/[^\d]/g, "")),
    }))
    .filter((c) => Number.isFinite(c.cislo) && c.cislo > 0);

  if (ceny.length === 0) return "Ceny podle zaměření";

  const nejnizsi = ceny.reduce((a, b) => (b.cislo < a.cislo ? b : a));
  return `Cena od ${nejnizsi.text}`;
}
