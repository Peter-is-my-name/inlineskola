"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Sparkles, BookOpen, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import YouTubeVideo from "@/components/sections/YouTubeVideo";
import {
  VelkyPanacik,
  LinkaSPostavami,
  PanacikUVidea,
} from "@/components/sections/SportDekorace";
import type { SportDetail, TopicTone } from "@/lib/content/types";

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
    1. Hero    — pill + title + lead + side stickers
    2. Video   — poster image with play button + decorative line
    3. Topics  — "Co se děti na kurzu naučí?" colored chips ("Cíle")
    4. Offering — "Co u nás najdete" course-type pills, then
                  "Najděte kurz ve své lokalitě" location pills for the
                  selected course type, then course detail + registration.
*/
export default function SportDetail({ detail }: Props) {
  return (
    <>
      <SportHero detail={detail} />
      <SportVideo detail={detail} />
      <SportTopics detail={detail} />
      <SportOffering detail={detail} />
    </>
  );
}

/* ---------- Hero ---------- */

function SportHero({ detail }: Props) {
  const reduce = useReducedMotion();
  return (
    <section className="relative pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-hidden">
      {/*
        Panáček podle sportu. Dřív tu byl stan — i na stránce bruslení,
        což byl přesně ten nesoulad, na který klient upozorňoval.
      */}
      <VelkyPanacik slug={detail.slug} />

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

  /*
    Když je vyplněné video, přehraje se doopravdy. Dřív tu byl jen obrázek
    s tlačítkem, které nic nedělalo — proto klient hlásil, že se změna
    videa v administraci neprojeví.
  */
  if (detail.videoYoutubeId) {
    return (
      <>
        <div className="relative">
          <YouTubeVideo
            videoId={detail.videoYoutubeId}
            title={`${detail.title} – ukázkové video`}
            poster={detail.poster || undefined}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-16 mx-auto max-w-[880px] px-4 sm:px-6 lg:px-10">
            <PanacikUVidea slug={detail.slug} />
          </div>
        </div>
        <LinkaSPostavami slug={detail.slug} />
      </>
    );
  }

  // Bez videa zůstane samotný obrázek — bez tlačítka, které by lhalo.
  if (!detail.poster) return null;

  return (
    <section className="relative pb-16 sm:pb-24">
      <div className="relative mx-auto max-w-[880px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative rounded-[28px] overflow-hidden border-[1.5px] border-foreground/90 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] aspect-[16/9] bg-foreground/5"
        >
          <Image
            src={detail.poster}
            alt={detail.title}
            fill
            sizes="(min-width: 880px) 880px, 100vw"
            className="object-cover"
            priority
          />
        </motion.div>
      </div>

      <LinkaSPostavami slug={detail.slug} />
    </section>
  );
}

/* ---------- Topics ("Cíle") ---------- */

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

/* ---------- Offering: course type ("Nabídka") -> location ("Lokality") -> registration ---------- */

function SportOffering({ detail }: Props) {
  const [activeService, setActiveService] = useState(0);
  const [activeLocation, setActiveLocation] = useState(0);
  const reduce = useReducedMotion();

  const service = detail.services[activeService];
  if (!service) return null;

  const hasMultipleLocations = service.entries.length > 1;
  const current = service.entries[activeLocation] ?? service.entries[0];

  function selectService(index: number) {
    setActiveService(index);
    setActiveLocation(0);
  }

  return (
    <section className="relative pt-8 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
        {/* Step 1 — course type */}
        <SectionPill tone="lilac" icon={<Layers className="h-3.5 w-3.5" />}>
          Nabídka
        </SectionPill>
        <HighlightedHeading as="h2" size="section" className="mt-5">
          Co u nás najdete
        </HighlightedHeading>

        <div
          role="tablist"
          aria-label="Vyberte typ kurzu"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {detail.services.map((s, i) => {
            const isActive = i === activeService;
            return (
              <button
                key={s.label}
                role="tab"
                aria-selected={isActive}
                onClick={() => selectService(i)}
                className={cn(
                  "inline-flex items-center justify-center rounded-[10px] border-[1.5px] px-5 py-2.5 text-[14px] sm:text-[15px] font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5",
                  isActive
                    ? "bg-cat-blue border-foreground text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]"
                    : "bg-white border-foreground/30 text-foreground hover:border-foreground/80",
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/*
          Popis vybraného typu kurzu.

          Klient si ho přál mezi záložkami a výběrem lokality: kdo klikne
          na „Jednodenní campy", má hned vědět, o co jde, a ne až u výběru
          místa. Prázdný popis se nezobrazuje, aby stránka nemusela mít
          text jen proto, že tu je místo.
        */}
        {service.description.trim() && (
          <motion.div
            key={service.label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mx-auto mt-7 max-w-[760px]"
          >
            {service.description
              .split(/\n\s*\n/)
              .map((o) => o.trim())
              .filter(Boolean)
              .map((o, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-[16.5px] leading-relaxed text-muted-foreground first:mt-0 mt-3"
                >
                  {o}
                </p>
              ))}
          </motion.div>
        )}

        {/* Step 2 — location (only when the course type has more than one) */}
        {hasMultipleLocations && (
          <>
            {/* Linka s postavami, jak ji má návrh před výběrem lokality */}
            <div className="mt-10">
              <LinkaSPostavami
                slug={detail.slug}
                varianta="pred-lokalitami"
              />
            </div>
            <div className="mt-6 sm:mt-8">
              <SectionPill tone="lilac" icon={<MapPin className="h-3.5 w-3.5" />}>
                Lokality
              </SectionPill>
              <HighlightedHeading as="h2" size="section" className="mt-5">
                Najděte kurz ve své lokalitě
              </HighlightedHeading>
            </div>

            <div
              role="tablist"
              aria-label="Vyberte lokalitu kurzu"
              className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {service.entries.map((c, i) => {
                const isActive = i === activeLocation;
                return (
                  <button
                    key={c.location + i}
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
                    {c.location}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Step 3 — course detail + registration */}
        <motion.div
          key={`${activeService}-${activeLocation}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-10 mx-auto max-w-3xl rounded-[24px] border-[1.5px] border-foreground/90 bg-background p-7 sm:p-9 text-left shadow-[0_18px_40px_-22px_rgba(0,0,0,0.25)]"
        >
          {hasMultipleLocations && (
            <h3 className="font-display font-semibold text-foreground text-[22px] sm:text-[26px] leading-tight">
              {current.location}
            </h3>
          )}
          {current.schedule && (
            <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {current.schedule}
            </p>
          )}
          <p className="mt-4 text-[15px] sm:text-[16px] text-muted-foreground leading-relaxed">
            {current.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={current.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-cta-green px-6 py-2.5 font-medium text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45)]"
            >
              Registrovat se
              <span aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            {current.moreInfoLink && (
              <Link
                href={current.moreInfoLink}
                className="inline-flex items-center gap-2 rounded-[10px] border-2 border-black bg-brand-yellow px-6 py-2.5 font-medium text-sm text-foreground transition-colors duration-200 hover:bg-foreground hover:text-brand-yellow"
              >
                {current.moreInfoLabel ?? "Více informací"}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
