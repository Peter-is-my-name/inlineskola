"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Skater } from "@/components/illustrations/Skater";
import { WavyLine } from "@/components/illustrations/WavyLine";

interface PageHeroProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  emoji?: string;
}

export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  emoji,
}: PageHeroProps) {
  const renderTitle = () => {
    if (!highlight) return title;
    const idx = title.indexOf(highlight);
    if (idx === -1) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="highlight-yellow">{highlight}</span>
        {title.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
      <WavyLine
        variant="left"
        className="absolute top-32 left-0 w-32 h-[500px] pointer-events-none opacity-90"
      />
      <WavyLine
        variant="right"
        className="absolute top-20 right-0 w-32 h-[500px] pointer-events-none opacity-90"
      />

      {/* Floating skater decoration */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute right-12 top-32 w-28 h-36 opacity-90"
      >
        <Skater />
      </motion.div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12 relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-center mx-auto"
        >
          {badge && (
            <motion.span
              variants={fadeUp}
              className="inline-block bg-foreground text-background text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider"
            >
              {badge}
            </motion.span>
          )}
          {emoji && (
            <motion.div variants={fadeUp} className="text-6xl lg:text-7xl mb-5">
              {emoji}
            </motion.div>
          )}
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.05] mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            {renderTitle()}
          </motion.h1>
          {subtitle && (
            <motion.p
              variants={fadeUp}
              className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
