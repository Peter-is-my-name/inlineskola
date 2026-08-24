"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, MapPin, Tag, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import type { CampCategory } from "@/lib/content/types";

/*
  Category ("Zaměření") -> location ("Lokalita") drill-down, matching the
  pattern used on /sporty/[slug]. Every location has a real registration
  link (shared Fillout form used across the client's live site).

  Kategórie prichádzajú z databázy cez server komponent — tento komponent
  je klientský (interaktívny výber), takže ich dostáva ako prop.
*/
export default function TaboryOffering({
  categories,
  nadpis = "Vyberte si zaměření a lokalitu",
}: {
  categories: CampCategory[];
  nadpis?: string;
}) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeLocation, setActiveLocation] = useState(0);
  const reduce = useReducedMotion();

  const category = categories[activeCategory];
  const current = category.locations[activeLocation] ?? category.locations[0];

  function selectCategory(index: number) {
    setActiveCategory(index);
    setActiveLocation(0);
  }

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        <SectionPill tone="lilac" icon={<Layers className="h-3.5 w-3.5" />}>
          Nabídka
        </SectionPill>
        <HighlightedHeading as="h2" size="section" className="mt-5">
          {nadpis}
        </HighlightedHeading>

        {/* Step 1 — category */}
        <div
          role="tablist"
          aria-label="Vyberte zaměření tábora"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {categories.map((c, i) => {
            const isActive = i === activeCategory;
            return (
              <button
                key={c.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(i)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-[10px] border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
                  isActive
                    ? "bg-cat-blue border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                    : "bg-white border-foreground/30 text-foreground hover:border-foreground/80",
                )}
              >
                <span aria-hidden="true">{c.emoji}</span>
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Category price / age summary */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" /> Cena od {category.priceFrom}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> {category.ageRange}
          </span>
        </div>

        {/* Step 2 — location */}
        <div className="mt-12">
          <SectionPill tone="lilac" icon={<MapPin className="h-3.5 w-3.5" />}>
            Lokality
          </SectionPill>
          <HighlightedHeading as="h2" size="section" className="mt-5">
            Kde tábor probíhá
          </HighlightedHeading>
        </div>

        <div
          role="tablist"
          aria-label="Vyberte lokalitu tábora"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {category.locations.map((loc, i) => {
            const isActive = i === activeLocation;
            return (
              <button
                key={loc.location + i}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveLocation(i)}
                className={cn(
                  "inline-flex items-center justify-center rounded-[10px] border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
                  isActive
                    ? "bg-cta-green border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                    : "bg-brand-yellow border-foreground/80 text-foreground hover:bg-brand-yellow/80",
                )}
              >
                {loc.location}
              </button>
            );
          })}
        </div>

        {/* Step 3 — detail + registration */}
        <motion.div
          key={`${activeCategory}-${activeLocation}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-10 mx-auto max-w-3xl rounded-[24px] border-[1.5px] border-foreground/90 bg-background p-7 sm:p-9 text-left shadow-[0_18px_40px_-22px_rgba(0,0,0,0.25)]"
        >
          <h3 className="font-display font-semibold text-foreground text-[22px] sm:text-[26px] leading-tight">
            {current.location}
          </h3>
          <p className="mt-4 text-[15px] sm:text-[16px] text-muted-foreground leading-relaxed">
            {current.description ?? category.summary}
          </p>

          {/*
            Vedle registrace stojí odkaz na vlastní stránku tábora — klient
            si ho přál pro rodiče, kteří se chtějí nejdřív dočíst podrobnosti
            a teprve pak přihlásit. Tábor bez vlastní stránky tlačítko nemá.
          */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={current.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-cta-green px-6 py-2.5 font-medium text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45)]"
            >
              Registrovat se
              <span aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>

            {current.slug && (
              <Link
                href={`/${current.slug}`}
                className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-white px-6 py-2.5 font-medium text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-white"
              >
                Více informací
                <span aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
