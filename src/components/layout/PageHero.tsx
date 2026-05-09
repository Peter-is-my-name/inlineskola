"use client";

import { motion, useReducedMotion } from "framer-motion";
import { StickGuyDoodle } from "@/components/illustrations/sports";
import { WavyLine } from "@/components/illustrations/WavyLine";

interface PageHeroProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  emoji?: string;
}

/*
  Inner-page hero shared by /organizace, /krouzky-pro-deti, /kurzy-pro-dospele,
  /individualni-vyuka, /jednodenni-akce, /primestske-tabory, /kontakt.
  Visual style aligned with the Figma redesign — orange section pill, big
  Poppins display heading with optional <hl> word, soft wavy line spilling.
*/
export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  emoji,
}: PageHeroProps) {
  const reduce = useReducedMotion();

  const renderTitle = () => {
    if (!highlight) return title;
    const idx = title.indexOf(highlight);
    if (idx === -1) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="hl">{highlight}</span>
        {title.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <section className="relative pt-28 pb-12 lg:pt-32 lg:pb-16 overflow-hidden">
      <StickGuyDoodle
        aria-hidden
        className="hidden lg:block absolute right-12 top-24 h-32 w-32 opacity-90 animate-float-slow"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl text-center mx-auto"
        >
          {badge && (
            <span className="section-pill mb-5">{badge}</span>
          )}
          {emoji && (
            <div className="text-5xl lg:text-6xl mb-5" aria-hidden>
              {emoji}
            </div>
          )}
          <h1
            className="font-display font-semibold leading-[1.08] tracking-[-0.01em] text-foreground text-[clamp(36px,5.4vw,68px)] mb-5"
          >
            {renderTitle()}
          </h1>
          {subtitle && (
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 -bottom-2 h-[80px] opacity-90">
        <WavyLine className="h-full w-full" />
      </div>
    </section>
  );
}
