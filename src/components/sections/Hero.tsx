"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";

/*
  Hero — Figma node 1:8041 (Homepage frame 1440×8144).
  Within the 1440-wide canvas the hero spans y:313 → y:1497 (1184px tall):
    • Headline "Vítáme vás, všechny malé i velké nadšence"  (1:8541)
    • Yellow wavy line (1:8093 / line-hero-section.svg) crossing horizontally
    • Decorative SVG doodles around the headline (1:8554 / 1:8422 / 1:8604 / 1:8582)
    • Two text-mark SVGs around "vás" and "malé" (hero-text-effect-v1/v2.svg)
    • iPad/tablet mockup with hero photo (1:8113) and play button
    • Purple stick figure leaning into the iPad on the bottom-left (1:8623)

  Positions are kept proportional (% of 1440×1184) so they scale fluidly
  on every desktop width while preserving the Figma layout. On smaller
  breakpoints we dim the decorations and reflow the content vertically.
*/

const HERO_PHOTO =
  "https://www.figma.com/api/mcp/asset/669559ef-1af2-4fd5-b9e5-838d8359dc57";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-12 lg:pb-20"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* ============================ DESKTOP CANVAS ============================ */}
        <div className="relative hidden lg:block w-full mx-auto" style={{ aspectRatio: "1440 / 1184" }}>
          {/* Yellow wavy line spans full width, ~y 575-784 (top 22-40%) */}
          <div
            className="absolute inset-x-0 pointer-events-none"
            style={{ top: "22%", height: "18%" }}
            aria-hidden
          >
            <Image
              src="/illustrations/line-hero-section.svg"
              alt=""
              width={1440}
              height={219}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          {/* Yellow inline skater — top-right, half overflowing the canvas (Group 75664) */}
          <Decoration
            src="/illustrations/hero-yellow-skater.svg"
            alt=""
            style={{ left: "95%", top: "10.7%", width: "10.4%" }}
            originalSize={[149, 125]}
            float
          />

          {/* Yellow cyclist — left, below headline (Group 75721) */}
          <Decoration
            src="/illustrations/hero-yellow-cyclist.svg"
            alt=""
            style={{ left: "12%", top: "29%", width: "9%" }}
            originalSize={[130, 121]}
            float
          />

          {/* Purple stick figure — center, behind/around the headline (Group 75722) */}
          <Decoration
            src="/illustrations/hero-purple-skater.svg"
            alt=""
            style={{ left: "46.2%", top: "12.2%", width: "14.5%" }}
            originalSize={[210, 231]}
            wiggle
          />

          {/* Orange skate splash — left of center, mid-height (Group 75720) */}
          <Decoration
            src="/illustrations/hero-orange-skate.svg"
            alt=""
            style={{ left: "36.5%", top: "23.4%", width: "10.4%" }}
            originalSize={[150, 152]}
          />

          {/* Small line marks beside the headline (hero-text-effect-v1.svg) */}
          <Decoration
            src="/illustrations/hero-text-effect-v1.svg"
            alt=""
            style={{ left: "63.5%", top: "29.2%", width: "4.1%" }}
            originalSize={[67, 132]}
          />

          {/* Star burst between "Vítáme" and "vás" (hero-text-effect-v2.svg) */}
          <Decoration
            src="/illustrations/hero-text-effect-v2.svg"
            alt=""
            style={{ left: "25.1%", top: "13.1%", width: "4.6%" }}
            originalSize={[66, 119]}
          />

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute font-display font-semibold text-foreground text-center tracking-[-0.02em] leading-[0.92]"
            style={{
              left: "14.5%",
              right: "14.5%",
              top: "10.5%",
              fontSize: "clamp(64px, 6.4vw, 91.66px)",
            }}
          >
            <span className="block">
              Vítáme<span className="inline-block w-[0.7em]" /> vás,
            </span>
            <span className="block">
              všechny<span className="inline-block w-[1em]" /> malé i velké
            </span>
            <span className="block">nadšence</span>
          </motion.h1>

          {/* iPad / tablet with hero photo (1:8113) — 918×606 at x:255, y:891 */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6, ease: "easeOut" }}
            className="absolute"
            style={{ left: "17.7%", top: "48.8%", width: "63.75%", aspectRatio: "918 / 606" }}
          >
            <div className="relative size-full rounded-[36px] bg-foreground/95 p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
              <div className="relative size-full overflow-hidden rounded-[26px] bg-muted">
                <Image
                  src={HERO_PHOTO}
                  alt="Děti v helmách a chráničích na inline kurzu v pražském skateparku"
                  fill
                  sizes="(min-width: 1024px) 918px, 100vw"
                  className="object-cover object-[center_30%]"
                  priority
                />
                <div className="absolute inset-0 bg-foreground/10" aria-hidden />
                <button
                  type="button"
                  aria-label="Přehrát ukázku"
                  className="absolute inset-0 m-auto inline-flex size-[88px] items-center justify-center rounded-full bg-cta-green text-foreground border-2 border-foreground pulse-ring hover:scale-105 transition-transform"
                >
                  <Play className="size-9 ml-1.5" fill="currentColor" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Purple stick figure leaning on the iPad (1:8623) — bottom-left of iPad */}
          <Decoration
            src="/illustrations/hero-purple-skater.svg"
            alt=""
            style={{ left: "13%", top: "70%", width: "16%" }}
            originalSize={[210, 231]}
            float
          />
        </div>

        {/* ============================ MOBILE / TABLET ============================ */}
        <div className="lg:hidden relative pt-4">
          <motion.h1
            id="hero-heading-mobile"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="font-display font-semibold text-foreground text-center tracking-[-0.02em] leading-[0.95] text-[clamp(40px,11vw,72px)]"
          >
            <span className="block">Vítáme</span>
            <span className="block">vás, všechny</span>
            <span className="block">malé i velké</span>
            <span className="block">nadšence</span>
          </motion.h1>

          <Image
            src="/illustrations/hero-text-effect-v1.svg"
            alt=""
            width={67}
            height={132}
            aria-hidden
            className="absolute right-3 top-2 h-[64px] w-auto opacity-90 animate-float-slow"
          />
          <Image
            src="/illustrations/hero-text-effect-v2.svg"
            alt=""
            width={66}
            height={119}
            aria-hidden
            className="absolute left-2 top-12 h-[58px] w-auto opacity-90 animate-wiggle"
          />

          <div className="relative mt-6 h-[70px]" aria-hidden>
            <Image
              src="/illustrations/line-hero-section.svg"
              alt=""
              fill
              className="object-cover"
            />
            <Image
              src="/illustrations/hero-yellow-skater.svg"
              alt=""
              width={120}
              height={100}
              aria-hidden
              className="absolute right-2 -top-4 h-[80px] w-auto animate-float"
            />
            <Image
              src="/illustrations/hero-orange-skate.svg"
              alt=""
              width={110}
              height={110}
              aria-hidden
              className="absolute right-[12%] top-2 h-[80px] w-auto"
            />
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="relative mt-4 mx-auto w-full max-w-[420px]"
          >
            <div className="relative w-full aspect-[918/606] rounded-[28px] bg-foreground/95 p-2 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)]">
              <div className="relative size-full overflow-hidden rounded-[22px] bg-muted">
                <Image
                  src={HERO_PHOTO}
                  alt="Děti v helmách a chráničích na inline kurzu v pražském skateparku"
                  fill
                  sizes="(max-width:1024px) 100vw, 420px"
                  className="object-cover object-[center_30%]"
                  priority
                />
                <button
                  type="button"
                  aria-label="Přehrát ukázku"
                  className="absolute inset-0 m-auto inline-flex size-[64px] items-center justify-center rounded-full bg-cta-green text-foreground border-2 border-foreground pulse-ring"
                >
                  <Play className="size-7 ml-1" fill="currentColor" />
                </button>
              </div>
            </div>
            <Image
              src="/illustrations/hero-purple-skater.svg"
              alt=""
              width={160}
              height={180}
              aria-hidden
              className="absolute -left-4 -bottom-6 h-[120px] w-auto animate-float-slow"
            />
            <Image
              src="/illustrations/hero-yellow-cyclist.svg"
              alt=""
              width={84}
              height={80}
              aria-hidden
              className="absolute -right-3 bottom-0 h-[60px] w-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/*
  Absolute-positioned decorative SVG used inside the desktop hero canvas.
  Width is given as a percentage of the canvas; height is computed from the
  SVG's intrinsic aspect ratio (`originalSize`). Optional float / wiggle
  keyframes add subtle life without distracting from the headline.
*/
function Decoration({
  src,
  alt = "",
  style,
  originalSize,
  float = false,
  wiggle = false,
}: {
  src: string;
  alt?: string;
  style: React.CSSProperties;
  originalSize: [number, number];
  float?: boolean;
  wiggle?: boolean;
}) {
  const [w, h] = originalSize;
  return (
    <span
      className="absolute pointer-events-none"
      style={{ ...style, aspectRatio: `${w} / ${h}` }}
      aria-hidden
    >
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        className={`h-full w-full ${float ? "animate-float" : ""} ${wiggle ? "animate-wiggle" : ""}`.trim()}
      />
    </span>
  );
}
