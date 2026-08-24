"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";

/*
  Hero — Figma node 1:8041 (Homepage frame, 1440 wide).
  
  ─────────────────────────────────────────────────────────────────────────────
   Layout strategy
  ─────────────────────────────────────────────────────────────────────────────
  The Figma source is a 1440×1500 stage:

    • headline area:            y ≈ 240..720
    • yellow wavy line:         y ≈ 580..820 — spans full width, edge to edge
    • photo card (918×606):     y ≈ 891..1497, x ≈ 261..1179

  All decorations (purple skater, orange thumb, yellow cyclist & skater, tick
  marks) are positioned in absolute % coordinates relative to that 1440×1500
  stage so they scale fluidly across screen sizes while preserving the Figma
  layout exactly.

  Below `lg` we switch to a different stacked layout that mirrors the Figma
  mobile artwork (vertical phone, stick-figure leaning on the photo).
*/

const HERO_PHOTO = "/photos/hero-skatepark.jpg";

export default function Hero({ videoId }: { videoId?: string }) {
  /*
    Tlačítko přehrání dřív nedělalo nic — na velké i mobilní variantě.
    Teď se po kliknutí fotka vymění za přehrávač. Načítá se až po kliknutí,
    aby se úvodní stránka nezdržovala stahováním přehrávače YouTube.

    Každá varianta má vlastní stav. Obě jsou totiž v stránce zároveň (jedna
    je jen skrytá stylem) — se společným stavem by se spustily obě naráz
    a zvuk by hrál dvakrát přes sebe.
  */
  const [hrajeVelke, setHrajeVelke] = useState(false);
  const [hrajeMale, setHrajeMale] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-x-clip"
    >
      {/* Yellow wavy line with characters — full width, no start/end points */}
      { }
      <motion.img
        src="/illustrations/hero-line-w-characters.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 w-full hidden lg:block"
        style={{ top: "6%", zIndex: 0 }}
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
      />

      {/* ===================== DESKTOP STAGE (≥1024px) ===================== */}
      <div className="hidden lg:block">
        <div
          className="relative mx-auto w-full max-w-[1440px]"
          style={{ aspectRatio: "1440 / 1200" }}
        >
          {/* Yellow cyclist now included in hero-line-w-characters.svg (moved outside stage) */}

          {/* ─── Headline (Figma 1:8541) ─────────────────────────────────
              The text is ABSOLUTELY POSITIONED so we can layer doodles on
              top without forcing word wrap. Three lines are forced via
              <br/>; spacing for the inline doodles comes from an em-width
              non-breaking space which the doodles overlap. */}
          <motion.h1
            id="hero-heading"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 mx-auto text-center font-display font-semibold text-foreground tracking-[-0.02em] leading-[0.95]"
            style={{
              top: "10%",
              fontSize: "clamp(44px, 6.36vw, 91.66px)",
            }}
          >
            <span className="block whitespace-nowrap">Vítáme&nbsp;&nbsp;&nbsp;vás,</span>
            <span className="block whitespace-nowrap">všechny&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;malé i velké</span>
            <span className="block">nadšence</span>
          </motion.h1>

          {/* ─── Decorations layered over headline ─────────────────────── */}

          {/* Tick marks above "Vítáme" (left side) */}
          <Decoration
            src="/illustrations/hero-text-effect-v1.svg"
            style={{ left: "26%", top: "5%", width: "4%" }}
            originalSize={[67, 132]}
            delay={0.25}
          />

          {/* Purple stick figure — sits in the gap between "Vítáme" and "vás".
              Centered horizontally on 50% of the canvas (the headline is also
              centered, so the gap between the two words is at canvas midpoint). */}
          <Decoration
            src="/illustrations/hero-purple-skater.svg"
            style={{
              left: "55%",
              top: "14%",
              width: "9%",
              transform: "translate(-50%, -50%)",
            }}
            originalSize={[210, 231]}
            wiggle
            delay={0.35}
          />


          {/* Orange thumbs-up — sits in the gap between "všechny" and "malé".
              Same horizontal-centre trick as the purple skater above. */}
          <Decoration
            src="/illustrations/hero-orange-skate.svg"
            style={{
              left: "44%",
              top: "21%",
              width: "8.5%",
              transform: "translate(-50%, -50%)",
            }}
            originalSize={[150, 152]}
            wiggle
            delay={0.4}
          />

          {/* Tick marks around "nadšence" (right side) */}
          <Decoration
            src="/illustrations/hero-text-effect-v2.svg"
            style={{ left: "66%", top: "30%", width: "4%", transform: "translate(0%, -50%)" }}
            originalSize={[66, 119]}
            delay={0.3}
          />

          {/* Yellow cyclist now included in hero-line-w-characters.svg */}

          {/* ─── Photo card (Figma 1:8113) ───────────────────────────────
              918×606 at x=261, y=891 in the 1440×1500 stage. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
            style={{
              left: "17%",
              top: "44%",
              width: "66%",
              aspectRatio: "918 / 606",
            }}
          >
            <div className="relative size-full overflow-hidden rounded-[28px] border-[12px] border-foreground bg-muted shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
              {hrajeVelke && videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="Inlineškola.cz — ukázkové video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              ) : (
                <>
                  <Image
                    src={HERO_PHOTO}
                    alt="Děti v helmách a chráničích na inline kurzu v pražském skateparku"
                    fill
                    sizes="(min-width: 1024px) 918px, 100vw"
                    className="object-cover object-[center_30%]"
                    priority
                  />
                  {videoId && (
                    <button
                      type="button"
                      onClick={() => setHrajeVelke(true)}
                      aria-label="Přehrát ukázku"
                      className="absolute inset-0 m-auto inline-flex size-[110px] items-center justify-center rounded-full bg-brand-orange text-white border-[2px] border-foreground pulse-ring hover:scale-105 transition-transform"
                    >
                      <Play className="size-11 ml-2" fill="currentColor" />
                    </button>
                  )}
                </>
              )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Yellow wavy line with character — full viewport width */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/illustrations/line-video-section.svg"
        alt=""
        aria-hidden
        className="pointer-events-none hidden lg:block absolute inset-x-0 w-full"
        style={{ top: "45%", zIndex: -1 }}
      />

      {/* ===================== MOBILE / TABLET (<1024px) =====================
          Mirror of the Figma mobile artwork (IS_home_mobil): left-aligned
          headline, large orange skate icon overlapping the photo top-right,
          cyan/blue stick figure leaning on the photo bottom-left, and an
          "O nás" chip directly below the photo. */}
      <div className="lg:hidden relative px-5 sm:px-7 pt-10 sm:pt-14 pb-10 overflow-visible">
        <div className="relative mx-auto max-w-[420px] overflow-visible">
          {/* Headline — LEFT-aligned, four lines, with two pairs of tick
              marks (top-right above "Vítáme" and bottom-right after the
              "nadšence" line). */}
          <motion.h1
            id="hero-heading-mobile"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative font-display font-bold text-foreground tracking-[-0.025em] leading-[1.0] text-[clamp(44px,12.5vw,64px)]"
          >
            <span className="block">Vítáme</span>
            <span className="block whitespace-nowrap">vás, všechny</span>
            <span className="block">malé i velké</span>
            <span className="block">nadšence</span>

            {/* Tick marks top-right of "Vítáme" */}
            <Image
              src="/illustrations/hero-text-effect-v2.svg"
              alt=""
              width={66}
              height={119}
              aria-hidden
              className="absolute top-52 sm:top-52 left-[74%] sm:left-[76%] h-[58px] sm:h-[58px] w-auto"
            />
            {/* Tick marks after "nadšence" — bottom-right corner */}
            <Image
              src="/illustrations/hero-text-effect-v1.svg"
              alt=""
              width={67}
              height={132}
              aria-hidden
              className="absolute left-[56%] sm:left-[56%] sm:right-auto bottom-[85%] sm:bottom-[78%] h-[58px] sm:h-[90px] w-auto -scale-x-100"
            />
          </motion.h1>

          {/* Yellow wavy line crossing edge-to-edge below the headline */}
          <div
            className="relative mt-6 left-1/2 -translate-x-1/2 w-screen pointer-events-none"
            aria-hidden
          >
            <Image
              src="/illustrations/line-hero-section.svg"
              alt=""
              width={1440}
              height={219}
              className="block w-full h-auto"
            />
            {/* Small yellow cyclist on the line, left side */}
            <Image
              src="/illustrations/hero-yellow-cyclist.svg"
              alt=""
              width={130}
              height={121}
              className="absolute left-[8%] bottom-[10%] h-[58px] w-auto"
            />
          </div>

          {/* Vertical photo card with orange play button + stick-figure
              leaning on the bottom-left and large orange skate top-right. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-2 mx-auto w-full max-w-[320px] sm:max-w-[780px] overflow-visible"
          >
            <div className="relative w-full aspect-[330/410] sm:aspect-[16/10] overflow-hidden rounded-[28px] border-[2px] sm:border-[10px] border-foreground bg-muted shadow-[0_18px_44px_-24px_rgba(0,0,0,0.35)] sm:shadow-[0_28px_56px_-28px_rgba(0,0,0,0.4)]">
              {hrajeMale && videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="Inlineškola.cz — ukázkové video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              ) : (
                <>
                  <Image
                    src={HERO_PHOTO}
                    alt="Děti v helmách a chráničích na inline kurzu v pražském skateparku"
                    fill
                    sizes="(max-width:1024px) 320px, 320px"
                    className="object-cover object-[center_30%]"
                    priority
                  />
                  {videoId && (
                    <button
                      type="button"
                      onClick={() => setHrajeMale(true)}
                      aria-label="Přehrát ukázku"
                      className="absolute inset-0 m-auto inline-flex size-[78px] sm:size-[104px] items-center justify-center rounded-full bg-brand-orange text-white border-[1.5px] sm:border-2 border-foreground pulse-ring"
                    >
                      <Play className="size-8 sm:size-11 ml-1 sm:ml-2" fill="currentColor" />
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Large orange skate icon overlapping photo top-right */}
            <Image
              src="/illustrations/hero-orange-skate.svg"
              alt=""
              width={150}
              height={152}
              aria-hidden
              className="pointer-events-none absolute -right-2 -top-10 h-[110px] w-auto animate-wiggle"
            />

            {/* Blue stick figure leaning on photo bottom-left */}
            <Image
              src="/illustrations/hero-purple-skater.svg"
              alt=""
              width={160}
              height={180}
              aria-hidden
              className="pointer-events-none absolute -bottom-2 h-[140px] w-auto animate-float-slow"
              style={{ filter: "hue-rotate(180deg) saturate(0.85)", left: "0px", transform: "translateX(-160px)" }}
            />
          </motion.div>

          {/* "O nás" lilac chip below photo */}
          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/90 bg-cat-lilac px-4 py-2 text-[13px] font-medium text-foreground">
              <span className="inline-block size-1.5 rounded-full bg-foreground" />
              O nás
            </span>
          </div>

          {/* Second wavy line below the photo — more decorative */}
          <div
            className="relative mt-4 left-1/2 -translate-x-1/2 w-screen pointer-events-none"
            aria-hidden
          >
            <Image
              src="/illustrations/line-hero-section.svg"
              alt=""
              width={1440}
              height={219}
              className="block w-full h-auto -scale-x-100"
            />
            {/* Yellow skater on the line, right side */}
            <Image
              src="/illustrations/hero-yellow-skater.svg"
              alt=""
              width={149}
              height={125}
              className="absolute right-[8%] top-[20%] h-[42px] w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/*
  Absolute-positioned decorative SVG. Width is given as a percentage of the
  canvas; height is computed from the SVG's intrinsic aspect ratio.
*/
function Decoration({
  src,
  style,
  originalSize,
  float = false,
  wiggle = false,
  delay = 0,
}: {
  src: string;
  style: React.CSSProperties;
  originalSize: [number, number];
  float?: boolean;
  wiggle?: boolean;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const [w, h] = originalSize;
  return (
    <motion.span
      className="absolute pointer-events-none"
      style={{ ...style, aspectRatio: `${w} / ${h}` }}
      aria-hidden
      initial={reduce ? false : { opacity: 0 }}
      animate={reduce ? undefined : { opacity: 1 }}
      transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <Image
        src={src}
        alt=""
        width={w}
        height={h}
        className={`h-full w-full ${float ? "animate-float" : ""} ${wiggle ? "animate-wiggle" : ""}`.trim()}
      />
    </motion.span>
  );
}
