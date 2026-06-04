"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, MapPin, Sparkles, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import type { SportDetail, TopicTone } from "@/data/sports-detail";

const TONE_CHIP: Record<TopicTone, string> = {
  yellow: "bg-brand-yellow text-foreground border-foreground",
  green: "bg-cta-green text-foreground border-foreground",
  blue: "bg-cat-blue text-foreground border-foreground",
  pink: "bg-cat-pink text-white border-foreground",
  lilac: "bg-cat-lilac text-foreground border-foreground",
  orange: "bg-cat-orange text-foreground border-foreground",
  mint: "bg-cat-mint text-foreground border-foreground",
};

interface Props {
  detail: SportDetail;
}

/*
  Sport detail page (Figma node 104:56).

  Sections, top to bottom:
    1. Hero  — pill + title + lead + side stickers
    2. Video — poster image with play button + decorative line
    3. Topics — "Co se děti na kurzu naučí?" colored chips
    4. Locations — "Najděte kurz ve své lokalitě" tabs + course detail
*/
export default function SportDetail({ detail }: Props) {
  return (
    <>
      <SportHero detail={detail} />
      <SportVideo detail={detail} />
      <SportTopics detail={detail} />
      <SportLocations detail={detail} />
    </>
  );
}

/* ---------- Hero ---------- */

function SportHero({ detail }: Props) {
  const reduce = useReducedMotion();
  return (
    <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-hidden">
      {/* Left orange skater sticker */}
      <Image
        src="/illustrations/hero-orange-skate.svg"
        alt=""
        aria-hidden
        width={200}
        height={160}
        className="pointer-events-none absolute hidden md:block left-2 lg:left-10 top-2 w-[120px] lg:w-[160px] h-auto z-0 drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
      />
      {/* Right tent / kayak sticker */}
      <Image
        src="/illustrations/orange-tent.svg"
        alt=""
        aria-hidden
        width={180}
        height={160}
        className="pointer-events-none absolute hidden md:block right-2 lg:right-10 top-2 w-[110px] lg:w-[150px] h-auto z-0 drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionPill tone="lilac" icon={<BookOpen className="h-3.5 w-3.5" />}>
            {detail.pillLabel}
          </SectionPill>
          <HighlightedHeading as="h1" size="section" className="mt-5">
            {detail.title}
          </HighlightedHeading>
          <SectionLead className="mt-6">{detail.description}</SectionLead>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Video / Poster ---------- */

function SportVideo({ detail }: Props) {
  const reduce = useReducedMotion();
  return (
    <section className="relative pb-16 sm:pb-24">
      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative rounded-[28px] overflow-hidden border-[1.5px] border-foreground/90 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] aspect-[16/9] bg-foreground/5"
        >
          <Image
            src={detail.poster}
            alt={`${detail.title} – ukázkové video`}
            fill
            sizes="(min-width: 1100px) 1100px, 100vw"
            className="object-cover"
            priority
          />
          {/* Play button overlay */}
          <button
            type="button"
            aria-label="Přehrát video"
            className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center size-[88px] sm:size-[104px] rounded-full bg-cta-green border-[2.5px] border-foreground hover:scale-105 transition-transform shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]"
          >
            <Play className="size-9 sm:size-11 fill-foreground text-foreground ml-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Topics ---------- */

function SportTopics({ detail }: Props) {
  const reduce = useReducedMotion();
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        <SectionPill tone="lilac" icon={<Sparkles className="h-3.5 w-3.5" />}>
          Cíle
        </SectionPill>
        <HighlightedHeading as="h2" size="section" className="mt-5">
          Co se děti na kurzu naučí?
        </HighlightedHeading>

        <motion.ul
          role="list"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-3xl mx-auto"
        >
          {detail.topics.map((t) => (
            <motion.li
              key={t.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: reduce
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
              }}
              className={cn(
                "inline-flex items-center rounded-pill border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none",
                TONE_CHIP[t.tone],
              )}
            >
              {t.label}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- Locations ---------- */

function SportLocations({ detail }: Props) {
  const [active, setActive] = useState(0);
  const current = detail.courses[active];
  const reduce = useReducedMotion();

  return (
    <section className="relative pt-8 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        <SectionPill tone="lilac" icon={<MapPin className="h-3.5 w-3.5" />}>
          Lokality
        </SectionPill>
        <HighlightedHeading as="h2" size="section" className="mt-5">
          Najděte kurz ve své lokalitě
        </HighlightedHeading>

        {/* Location pills row */}
        <div
          role="tablist"
          aria-label="Vyberte lokalitu kurzu"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {detail.courses.map((c, i) => {
            const isActive = i === active;
            return (
              <button
                key={c.location + i}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={cn(
                  "inline-flex items-center justify-center rounded-pill border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
                  isActive
                    ? "bg-cta-green border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                    : "bg-brand-yellow border-foreground/80 text-foreground hover:bg-brand-yellow/80",
                )}
              >
                {c.location}
              </button>
            );
          })}
        </div>

        {/* Course detail card */}
        <motion.div
          key={active}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-10 mx-auto max-w-3xl rounded-[24px] border-[1.5px] border-foreground/90 bg-background p-7 sm:p-9 text-left shadow-[0_18px_40px_-22px_rgba(0,0,0,0.25)]"
        >
          <h3 className="font-display font-semibold text-foreground text-[22px] sm:text-[26px] leading-tight">
            {current.location}
          </h3>
          <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
            {current.schedule}
          </p>
          <p className="mt-4 text-[15px] sm:text-[16px] text-muted-foreground leading-relaxed">
            {current.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
