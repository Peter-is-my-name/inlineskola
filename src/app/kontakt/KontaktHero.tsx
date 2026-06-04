"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";

/*
  Kontakt page hero — Figma node 1:7696
  Three contact cards (Kam volat a psát? / Sportfun Camp / Sportškola)
  with playful sticker-style illustration overlays on the corners.
*/
export default function KontaktHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative pt-10 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
      {/* Yellow decorative line with skier across cards */}
      <Image
        src="/illustrations/last-line-w-characters.svg"
        alt=""
        aria-hidden
        width={1440}
        height={200}
        className="pointer-events-none absolute inset-x-0 top-[340px] sm:top-[380px] md:top-[320px] w-full h-auto z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Pill + heading */}
        <header className="text-center max-w-4xl mx-auto">
          <SectionPill tone="lilac" icon={<Phone className="h-3.5 w-3.5" />}>
            Kontakty
          </SectionPill>
          <HighlightedHeading as="h1" size="section" className="mt-6">
            Máte dotazy? Stačí nám napsat nebo zavolat
          </HighlightedHeading>
        </header>

        {/* Contact cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="mt-16 sm:mt-20 grid gap-6 sm:gap-7 md:grid-cols-3"
        >
          {/* Card 1 — Purple — Kam volat a psát? */}
          <motion.article
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            className="relative overflow-visible"
          >
            {/* Orange skate sticker — top-left */}
            <Image
              src="/illustrations/hero-orange-skate.svg"
              alt=""
              aria-hidden
              width={220}
              height={160}
              className="pointer-events-none absolute -top-16 -left-10 sm:-left-12 w-[170px] sm:w-[200px] h-auto z-20 drop-shadow-[0_10px_22px_rgba(0,0,0,0.22)]"
            />
            <div className="relative rounded-[28px] bg-cat-lilac p-7 sm:p-8 pt-24 sm:pt-28 min-h-[260px] sm:min-h-[300px] flex flex-col justify-end shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)]">
              <h2 className="font-display font-semibold text-foreground text-[22px] sm:text-[24px] leading-tight">
                Kam volat a psát?
              </h2>
              <ul className="mt-4 space-y-2 text-foreground text-[15px] sm:text-base">
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0" />
                  <a href="mailto:info@inlineskola.cz" className="hover:underline">
                    info@inlineskola.cz
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0" />
                  <a href="tel:+420724929269" className="hover:underline">
                    724 929 269
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0" />
                  <a href="tel:+420775552557" className="hover:underline">
                    775 552 557
                  </a>
                </li>
              </ul>
            </div>
          </motion.article>

          {/* Card 2 — Green — Sportfun Camp */}
          <motion.article
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            className="relative overflow-visible"
          >
            {/* Orange tent sticker — top-left */}
            <Image
              src="/illustrations/orange-tent.svg"
              alt=""
              aria-hidden
              width={200}
              height={160}
              className="pointer-events-none absolute -top-14 -left-6 sm:-left-8 w-[150px] sm:w-[180px] h-auto z-20 drop-shadow-[0_10px_22px_rgba(0,0,0,0.22)]"
            />
            <div className="relative rounded-[28px] bg-cta-green p-7 sm:p-8 pt-24 sm:pt-28 min-h-[260px] sm:min-h-[300px] flex flex-col justify-end shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)]">
              <h2 className="font-display font-semibold text-foreground text-[22px] sm:text-[24px] leading-tight">
                Sportfun Camp
              </h2>
              <div className="mt-4 space-y-1 text-foreground text-[15px] sm:text-base leading-relaxed">
                <p>Sportfun Camp s.r.o.</p>
                <p>IČ: 04966881</p>
                <p>Ostravská 623 Praha 18</p>
              </div>
            </div>
          </motion.article>

          {/* Card 3 — Gray — Sportškola */}
          <motion.article
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            className="relative overflow-visible"
          >
            {/* Blue kayak sticker — top-right */}
            <Image
              src="/illustrations/blue-kayak.svg"
              alt=""
              aria-hidden
              width={200}
              height={160}
              className="pointer-events-none absolute -top-14 -right-6 sm:-right-8 w-[150px] sm:w-[180px] h-auto z-20 drop-shadow-[0_10px_22px_rgba(0,0,0,0.22)]"
            />
            <div className="relative rounded-[28px] bg-[#D9D9D9] p-7 sm:p-8 pt-24 sm:pt-28 min-h-[260px] sm:min-h-[300px] flex flex-col justify-end shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)]">
              <h2 className="font-display font-semibold text-foreground text-[22px] sm:text-[24px] leading-tight">
                Sportškola
              </h2>
              <div className="mt-4 space-y-1 text-foreground text-[15px] sm:text-base leading-relaxed">
                <p>Sportškola z.s.</p>
                <p>IČ: 7136323</p>
                <p>Štúrova 1755 Praha 4</p>
              </div>
            </div>
          </motion.article>
        </motion.div>

      </div>
    </section>
  );
}
