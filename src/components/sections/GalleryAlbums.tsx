"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Camera, ExternalLink, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import type { GalleryAlbum, GalleryCategory } from "@/lib/content/types";

/*
  Category ("zaměření") pill row -> grid of real album cards, each
  linking out to the client's Rajče album. Replaces the old site's plain
  HTML album table with the same drill-down visual language used on the
  sport and tábory pages.

  Dáta prichádzajú z databázy cez server komponent — tento komponent je
  klientský (interaktívne filtrovanie), takže ich dostáva ako prop.
*/
export default function GalleryAlbums({
  categories,
}: {
  categories: GalleryCategory[];
}) {
  const [active, setActive] = useState<string | "all">("all");
  const reduce = useReducedMotion();

  const albums: (GalleryAlbum & { categoryLabel: string; icon: string })[] =
    active === "all"
      ? categories.flatMap((c) =>
          c.albums.map((a) => ({ ...a, categoryLabel: c.label, icon: c.icon })),
        )
      : (() => {
          const cat = categories.find((c) => c.key === active);
          return cat ? cat.albums.map((a) => ({ ...a, categoryLabel: cat.label, icon: cat.icon })) : [];
        })();

  return (
    <section className="relative pt-10 sm:pt-14 pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        <SectionPill tone="lilac" icon={<LayoutGrid className="h-3.5 w-3.5" />}>
          Alba
        </SectionPill>
        <HighlightedHeading as="h1" size="section" className="mt-5">
          Procházejte fotky podle zaměření
        </HighlightedHeading>
        <SectionLead className="mt-6">
          Podívejte se, jak to u nás vypadá. Fotky z kurzů, táborů a sportovních
          akcí za více než 12 let působení v Praze.
        </SectionLead>

        <div
          role="tablist"
          aria-label="Vyberte zaměření alba"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === "all"}
            onClick={() => setActive("all")}
            className={cn(
              "inline-flex items-center gap-2 rounded-[10px] border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
              active === "all"
                ? "bg-cat-blue border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                : "bg-white border-foreground/30 text-foreground hover:border-foreground/80",
            )}
          >
            Vše
          </button>
          {categories.map((cat) => {
            const isActive = active === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat.key)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-[10px] border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
                  isActive
                    ? "bg-cat-blue border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                    : "bg-white border-foreground/30 text-foreground hover:border-foreground/80",
                )}
              >
                <Image src={cat.icon} alt="" width={20} height={20} className="h-5 w-auto" aria-hidden />
                {cat.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={active}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left"
        >
          {albums.map((album) => (
            <a
              key={album.url}
              href={album.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[20px] border-[1.5px] border-foreground/90 bg-white shadow-[0_14px_30px_-20px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.35)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-foreground/5">
                <Image
                  src={album.thumbnail}
                  alt={album.title}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center justify-center rounded-xl bg-brand-yellow border-[1.5px] border-foreground/80 size-10 shadow-[0_6px_14px_-6px_rgba(0,0,0,0.4)]">
                  <Image src={album.icon} alt="" width={24} height={24} className="h-6 w-auto" aria-hidden />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                  {album.categoryLabel}
                </p>
                <h3 className="font-display font-semibold text-foreground text-lg leading-snug mb-3">
                  {album.title}
                </h3>
                <div className="mt-auto flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0" /> {album.dateRange}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="h-3.5 w-3.5 shrink-0" /> {album.photoCount} fotek
                  </span>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:underline">
                  Zobrazit album <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
