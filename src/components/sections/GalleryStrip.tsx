"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Camera, Instagram, Facebook } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

/*
  Gallery cards mirror the Figma row: photos and "empty yellow" tiles
  alternating with playful rotations. The yellow placeholder cards keep
  the rhythm even when fewer photos are available.
*/
type GalleryCard =
  | { kind: "photo"; src: string; alt: string; rotate: number }
  | { kind: "yellow"; rotate: number; href: string; platform: "Instagram" | "Facebook" };

const PHOTOS: GalleryCard[] = [
  { kind: "yellow", rotate: 5, href: "https://www.instagram.com/inlineskola.cz/", platform: "Instagram" },
  { kind: "photo", src: "/photos/kid-D190.jpg", alt: "Skupina dětí v helmách na inline bruslích", rotate: -2 },
  { kind: "yellow", rotate: -6, href: "https://www.facebook.com/inlineskola.cz", platform: "Facebook" },
  { kind: "photo", src: "/photos/kid-D107.jpg", alt: "Dítě s helmou na inline kurzu", rotate: -3 },
  { kind: "yellow", rotate: 4, href: "https://www.instagram.com/inlineskola.cz/", platform: "Instagram" },
  { kind: "photo", src: "/photos/kid-D190.jpg", alt: "Skupina dětí v helmách na inline bruslích", rotate: 3 },
  { kind: "yellow", rotate: -4, href: "https://www.facebook.com/inlineskola.cz", platform: "Facebook" },
  { kind: "photo", src: "/photos/kid-D107.jpg", alt: "Dítě s helmou na inline kurzu", rotate: 2 },
  { kind: "yellow", rotate: 5, href: "https://www.instagram.com/inlineskola.cz/", platform: "Instagram" },
  { kind: "photo", src: "/photos/kid-D190.jpg", alt: "Skupina dětí v helmách na inline bruslích", rotate: -3 },
];

interface GalleryStripProps {
  /** When true, omits the “Další fotografie” button (e.g. on `/galerie`). */
  hideMoreLink?: boolean;
}

export default function GalleryStrip({ hideMoreLink = false }: GalleryStripProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -580]);

  return (
    <section
      ref={sectionRef}
      id="galerie"
      aria-labelledby="galerie-heading"
      className="relative pt-24 sm:pt-32 pb-0"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <header className="text-center max-w-3xl mx-auto">
          <SectionPill tone="neutral" icon={<Camera className="h-3.5 w-3.5" />} className="bg-foreground text-background border-foreground">Fotogalerie</SectionPill>
          <HighlightedHeading as="h2" size="section" id="galerie-heading" className="mt-5">
            Je to hlavně o zážitcích!
          </HighlightedHeading>
          <SectionLead className="mt-6">
            Pro děti pořádáme pravidelné jednodenní campy a kroužky. Učíme zábavnou
            a hravou formou, různá cvičení prokládají zajímavými hrami. Pro děti
            pořádáme pravidelné jednodenní campy a kroužky.
          </SectionLead>
        </header>

        <motion.ul
          role="list"
          style={{ x }}
          className="mt-14 flex flex-nowrap items-center justify-center gap-6 sm:gap-8 pb-6"
        >
          {PHOTOS.map((p, i) => (
            <motion.li
              key={i}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
              }}
              style={{ rotate: `${reduce ? 0 : p.rotate}deg` }}
              className="relative size-[200px] sm:size-[240px] md:size-[260px] shrink-0"
            >
              {p.kind === "photo" ? (
                <div className="relative size-full overflow-hidden rounded-[20px] border-[3px] border-foreground bg-muted shadow-[0_18px_40px_-22px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.04]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 210px, 180px"
                    className="object-cover"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                </div>
              ) : (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sledujte nás na ${p.platform}`}
                  className="relative size-full rounded-[20px] border-[3px] border-foreground bg-brand-yellow shadow-[0_14px_30px_-20px_rgba(0,0,0,0.35)] flex flex-col items-center justify-center gap-2 transition-opacity duration-200 hover:opacity-80"
                >
                  {p.platform === "Instagram" ? (
                    <Instagram className="size-8" aria-hidden />
                  ) : (
                    <Facebook className="size-8" aria-hidden />
                  )}
                  <span className="text-sm font-semibold">{p.platform}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/mac-icon.jpg"
                    alt=""
                    aria-hidden
                    className="absolute bottom-3 right-3 w-9 h-9 object-contain"
                    style={{ mixBlendMode: "multiply" }}
                  />
                </a>
              )}
            </motion.li>
          ))}
        </motion.ul>

        {!hideMoreLink && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/galerie"
              className="inline-flex items-center justify-center gap-2 rounded-pill bg-foreground text-background font-semibold px-8 py-3.5 text-[15px] hover:scale-[1.03] hover:brightness-110 transition-all duration-200"
            >
              Další fotografie
            </Link>
          </div>
        )}

      </div>

      {/* Decorative line with skaters — full width, between gallery and contact */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/illustrations/bento grid menu/line-with-skaters.svg"
        alt=""
        aria-hidden
        className="pointer-events-none w-full mt-8"
      />
    </section>
  );
}
