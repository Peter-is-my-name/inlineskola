import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  MapPin,
  Gift,
  Briefcase,
  GraduationCap,
  Moon,
  PartyPopper,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import { getTextyStranky } from "@/lib/content/pages";
import { getDalsiSluzby } from "@/lib/content/dale-nabizime";

/*
  Rozcestník sekce „Dále nabízíme".

  Položka v nabídce na tuhle adresu odkazovala od začátku, jenže stránka
  neexistovala a vracela 404. Ostatní sekce svůj rozcestník mají („O nás"
  vede na /organizace), takže tahle byla jediná slepá.

  Karty se skládají z textů jednotlivých stránek — viz getDalsiSluzby.
  Tady se upravuje jen úvod.
*/
const STRANKA = "dale-nabizime";

/** Ikona ke každé službě, stejná jako na její vlastní stránce. */
const IKONY: Record<string, React.ComponentType<{ className?: string }>> = {
  bruslirna: MapPin,
  "darkove-poukazky": Gift,
  "firemni-akce": Briefcase,
  "pro-skolky-a-skoly": GraduationCap,
  "nocni-jizdy": Moon,
  "narozeninove-oslavy": PartyPopper,
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTextyStranky(STRANKA);
  return {
    title: t.text("meta_title", "Dále nabízíme"),
    description: t.text(
      "meta_description",
      "Bruslírna, dárkové poukázky, firemní akce, programy pro školy, noční jízdy a narozeninové oslavy s Inlineškolou.",
    ),
    alternates: { canonical: "/dale-nabizime" },
  };
}

export default async function DaleNabizimePage() {
  const [t, sluzby] = await Promise.all([
    getTextyStranky(STRANKA),
    getDalsiSluzby(),
  ]);

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        <section className="relative pt-10 pb-8 sm:pt-14 sm:pb-12">
          <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-10">
            <SectionPill tone="lilac" icon={<Sparkles className="h-3.5 w-3.5" />}>
              {t.text("pill", "Dále nabízíme")}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {t.text("heading", "Co u nás ještě najdete")}
            </HighlightedHeading>
            <SectionLead className="mt-6">
              {t.text(
                "lead",
                "Kromě kurzů a táborů pořádáme spoustu dalšího — od volného bruslení v naší bruslírně přes narozeninové oslavy až po noční jízdy Prahou.",
              )}
            </SectionLead>
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sluzby.map((s) => {
                // Emoji zvolené v administraci má přednost před ikonou ze sady.
                const Ikona = IKONY[s.kratkySlug] ?? Sparkles;
                return (
                  <li key={s.slug}>
                    <Link
                      href={s.cesta}
                      className="group flex h-full flex-col rounded-[20px] border-[1.5px] border-foreground/15 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground hover:shadow-[0_18px_36px_-22px_rgba(0,0,0,0.45)]"
                    >
                      <span className="mb-4 inline-flex size-11 items-center justify-center rounded-[12px] border-[1.5px] border-foreground bg-brand-yellow">
                        {s.ikona ? (
                          <span aria-hidden className="text-[22px] leading-none">{s.ikona}</span>
                        ) : (
                          <Ikona className="size-5 text-foreground" />
                        )}
                      </span>
                      <h2 className="font-display text-[19px] font-semibold leading-tight text-foreground">
                        {s.nazev}
                      </h2>
                      {s.popis && (
                        <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                          {s.popis}
                        </p>
                      )}
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-foreground">
                        Zjistit víc
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
