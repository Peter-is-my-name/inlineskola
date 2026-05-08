"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import {
  InlineSkaterDoodle,
  StickGuyDoodle,
} from "@/components/illustrations/sports";
import { WavyLine } from "@/components/illustrations/WavyLine";

const HEADLINE = ["Sportujte", "s námi", "pro radost"];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-6 pb-20 sm:pb-28 lg:pt-12 lg:pb-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 relative">
            <h1
              id="hero-heading"
              className="font-display font-semibold tracking-[-0.02em] text-brand-orange leading-[1.04] text-[clamp(48px,8vw,96px)]"
            >
              {HEADLINE.map((word, i) => (
                <motion.span
                  key={word}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.55, ease: "easeOut" }}
                  className="block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-6 max-w-md text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              Kurzy inline a ledního bruslení, příměstské tábory, kroužky a další
              sporty pro děti i dospělé v Praze od roku 2012.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/krouzky-pro-deti"
                className="inline-flex items-center justify-center rounded-pill bg-brand-yellow text-brand-yellow-ink font-semibold px-6 py-3.5 text-base shadow-[0_14px_30px_-16px_rgba(140,113,17,0.7)] hover:scale-[1.04] hover:brightness-105 transition-all duration-200"
              >
                Prozkoumat kurzy
              </Link>
              <Link
                href="/organizace"
                className="text-sm font-semibold text-foreground/80 hover:text-foreground underline-offset-4 hover:underline"
              >
                Více o nás →
              </Link>
            </motion.div>

            <StickGuyDoodle
              aria-hidden
              className="hidden md:block absolute -left-12 -bottom-32 h-44 w-44 opacity-90 animate-float-slow [&>g>circle]:fill-brand-orange"
            />
          </div>

          <div className="lg:col-span-7 relative">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 30 }}
              animate={reduce ? undefined : { opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative mx-auto w-full max-w-[680px] aspect-[16/11]"
            >
              {/* Tablet bezel */}
              <div className="absolute inset-0 rounded-[40px] bg-foreground/95 p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
                <div className="relative size-full overflow-hidden rounded-[28px] bg-muted">
                  <Image
                    src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80"
                    alt="Děti v helmách na inline bruslích trénují s instruktorem v Praze"
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-foreground/10" aria-hidden />
                  <button
                    type="button"
                    aria-label="Přehrát ukázku"
                    className="absolute inset-0 m-auto inline-flex size-20 sm:size-24 items-center justify-center rounded-full bg-brand-yellow text-brand-yellow-ink pulse-ring hover:scale-105 transition-transform"
                  >
                    <Play className="size-9 sm:size-10 ml-1.5" fill="currentColor" />
                  </button>
                </div>
              </div>
              {/* Front skater doodle leaning on the tablet */}
              <InlineSkaterDoodle
                aria-hidden
                className="absolute -left-10 -bottom-12 h-44 w-44 sm:h-56 sm:w-56 animate-float [&>g>circle]:fill-brand-yellow"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* wavy line spilling below the hero */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-2 h-[120px] opacity-90">
        <WavyLine className="h-full w-full" />
      </div>
    </section>
  );
}
