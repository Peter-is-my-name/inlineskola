"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Camera } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { StickGuyDoodle } from "@/components/illustrations/sports";
import { WavyLine } from "@/components/illustrations/WavyLine";

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80",
    alt: "Děti s helmami na inline bruslích trénují slalom mezi kužely",
    rotate: -4,
  },
  {
    src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
    alt: "Skupina dětí na inline bruslích na slunečné dráze",
    rotate: 3,
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
    alt: "Dítě s helmou se učí inline bruslit",
    rotate: -2,
  },
  {
    src: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?auto=format&fit=crop&w=900&q=80",
    alt: "Lidé na paddleboardech na klidné řece",
    rotate: 4,
  },
  {
    src: "https://images.unsplash.com/photo-1502472584811-0a2f2feb8968?auto=format&fit=crop&w=900&q=80",
    alt: "Cyklisté na lesní cestě",
    rotate: -3,
  },
  {
    src: "https://images.unsplash.com/photo-1551763319-b2acdcf80c93?auto=format&fit=crop&w=900&q=80",
    alt: "Dítě na koloběžce na hřišti",
    rotate: 2,
  },
  {
    src: "https://images.unsplash.com/photo-1551582045-6ec9c11d8697?auto=format&fit=crop&w=900&q=80",
    alt: "Lyžaři na zimním svahu",
    rotate: -5,
  },
];

interface GalleryStripProps {
  /** When true, omits the “Další fotografie” button (e.g. on `/galerie`). */
  hideMoreLink?: boolean;
}

export default function GalleryStrip({ hideMoreLink = false }: GalleryStripProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="galerie"
      aria-labelledby="galerie-heading"
      className="relative py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[72px] -translate-y-[36%] opacity-[0.88]"
        aria-hidden
      >
        <WavyLine className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <header className="text-center max-w-3xl mx-auto">
          <SectionPill icon={<Camera className="h-4 w-4" />}>Fotogalerie</SectionPill>
          <HighlightedHeading as="h2" size="section" id="galerie-heading" className="mt-5">
            Je to hlavně o zážitcích!
          </HighlightedHeading>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Pro děti pořádáme pravidelné jednodenní campy a kroužky. Učíme zábavnou
            a hravou formou, různá cvičení prokládají zajímavými hrami. Pro děti
            pořádáme pravidelné jednodenní campy a kroužky.
          </p>
        </header>

        <motion.ul
          role="list"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
          }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-7"
        >
          {PHOTOS.map((p, i) => (
            <motion.li
              key={p.src}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
              }}
              style={{ rotate: `${reduce ? 0 : p.rotate}deg` }}
              className="relative size-[200px] sm:size-[230px] md:size-[260px]"
            >
              <span
                aria-hidden
                className="absolute -inset-3 rounded-card bg-brand-yellow"
                style={{ rotate: `${reduce ? 0 : -p.rotate * 1.4}deg` }}
              />
              <div className="relative size-full overflow-hidden rounded-card border-2 border-foreground/10 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.04]">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 230px, 200px"
                  className="object-cover"
                  loading={i < 3 ? "eager" : "lazy"}
                />
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {!hideMoreLink && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/galerie"
              className="inline-flex items-center justify-center gap-2 rounded-pill bg-brand-yellow text-brand-yellow-ink font-semibold px-7 py-3.5 text-base shadow-[0_14px_30px_-16px_rgba(140,113,17,0.7)] hover:scale-[1.04] hover:brightness-105 transition-all duration-200"
            >
              <Camera className="size-4" /> Další fotografie
            </Link>
          </div>
        )}

        <StickGuyDoodle aria-hidden className="mx-auto mt-10 h-24 w-24 opacity-80 animate-float-slow" />
      </div>
    </section>
  );
}
