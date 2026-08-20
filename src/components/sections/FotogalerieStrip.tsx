"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Images, ArrowRight } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import type { GalleryAlbum } from "@/lib/content/types";

/*
  Pás fotogalerie podle návrhu (Figma 104:57).

  Alba jsou nakloněné karty položené na žluté vlnovce — stejný motiv, jaký
  má stránka sportu. Naklonění se střídá podle pořadí, aby řada nevypadala
  jako srovnaná tabulka.

  Odkaz vede na Rajče, kde fotky ve skutečnosti jsou. Vlastní galerii tu
  nestavíme — klient fotky nahrává tam a nechce to dělat dvakrát.
*/
const NAKLON = [-3, 2, -2, 3, -1.5, 2.5];

export function FotogalerieStrip({
  nadpis,
  lead,
  alba,
}: {
  nadpis: string;
  lead?: string;
  alba: GalleryAlbum[];
}) {
  const reduce = useReducedMotion();
  if (alba.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-12 sm:py-16">
      {/* Vlnovka, na které karty leží */}
      <Image
        src="/illustrations/last-line-w-characters.svg"
        alt=""
        aria-hidden
        width={1440}
        height={249}
        className="pointer-events-none absolute inset-x-0 top-[46%] w-full h-auto z-0 opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <SectionPill tone="lilac" icon={<Images className="h-3.5 w-3.5" />}>
            Fotogalerie
          </SectionPill>
          <HighlightedHeading as="h2" size="section" className="mt-5">
            {nadpis}
          </HighlightedHeading>
          {lead && <SectionLead className="mt-6">{lead}</SectionLead>}
        </div>

        <ul className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 sm:justify-center sm:flex-wrap sm:overflow-visible">
          {alba.slice(0, 6).map((a, i) => (
            <motion.li
              key={a.url}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
              style={{ rotate: `${NAKLON[i % NAKLON.length]}deg` }}
              className="w-[240px] shrink-0 snap-center"
            >
              <Link
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[20px] border-[1.5px] border-foreground bg-white p-2.5 shadow-[0_16px_34px_-20px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[14px] bg-muted">
                  {a.thumbnail ? (
                    <Image
                      src={a.thumbnail}
                      alt={a.title}
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center text-muted-foreground">
                      <Images className="size-8" />
                    </span>
                  )}
                </span>
                <span className="block px-1.5 pb-1 pt-3">
                  <span className="block font-display text-[15px] font-semibold leading-tight text-foreground">
                    {a.title}
                  </span>
                  <span className="mt-1 block text-[13px] text-muted-foreground">
                    {[a.dateRange, a.photoCount ? `${a.photoCount} fotek` : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="mt-4 text-center">
          <Link
            href="/galerie"
            className="inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-brand-yellow px-6 py-3 text-[15px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-brand-yellow"
          >
            Zobrazit celou fotogalerii
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
