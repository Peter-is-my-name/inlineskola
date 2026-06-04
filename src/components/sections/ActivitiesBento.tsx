"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading, HL } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";

/*
  Activities bento — Figma node 1:8041 (Homepage).
  Grid layout matches Figma exactly:
  Row 1: Tábory (blue, 7col) | Kurzy děti (yellow, 5col) — both 2 rows tall
  Row 2: Photo kid (3col) | Kurzy dospělí (4col) | Photo inline (5col) — 2 rows tall
  Row 3: Dále pořádáme (7col) | [continues Kurzy děti / photo inline from row 2]
  Row 4: Eshop (5col) | Teambuildingy (7col)  [actually: Eshop left, Team right]
  
  Figma Bento folder SVGs:
    tabory.svg, kurzy deti.svg, kurzy dospeli.svg, teambuildingy.svg, blue-brusle.svg
  Photos: image-kid.png, image-brusleni-kids.png
*/

const KID_PHOTO = "/illustrations/bento grid menu/image-kid.png";
const SKATERS_PHOTO = "/illustrations/bento grid menu/image-brusleni-kids.png";

export default function ActivitiesBento() {
  const reduce = useReducedMotion();

  return (
    <section
      id="aktivity"
      aria-labelledby="aktivity-heading"
      className="relative py-24 sm:py-32"
    >
      {/* Decorative line — full width, positioned relative to section */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/illustrations/bento grid menu/line-with-character.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 w-full"
        style={{ top: "calc(6rem + 390px)", zIndex: -1 }}
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <header className="text-center max-w-3xl mx-auto">
          <SectionPill
            tone="lilac"
            icon={
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/illustrations/brusle-icon-inlineskola.svg" alt="" className="size-5" />
            }
          >
            O nás
          </SectionPill>
          <HighlightedHeading as="h2" size="section" id="aktivity-heading" className="mt-5">
            Co je <HL>Inlineškola</HL> a co nabízíme? Objevte naše aktivity.
          </HighlightedHeading>
          <SectionLead className="mt-6">
            Pro děti pořádáme pravidelné jednodenní campy a kroužky. Učíme zábavnou
            a hravou formou, různá cvičení prokládají zajímavými hrami. Pro děti pořádáme
            pravidelné jednodenní campy a kroužky. Učíme zábavnou a hravou formou, různá
            cvičení prokládají zajímavými hrami.
          </SectionLead>
        </header>

        {/*
          Figma grid (12 cols, 5 rows):
          [tabory  tabory  tabory  tabory  tabory  tabory  tabory  deti  deti  deti  deti  deti ]  row1 160px
          [photo   photo   photo   kurzy   kurzy   kurzy   kurzy   deti  deti  deti  deti  deti ]  row2 190px
          [photo   photo   photo   kurzy   kurzy   kurzy   kurzy   skate skate skate skate skate]  row3 190px
          [photo   photo   photo   kurzy   kurzy   kurzy   kurzy   dale  dale  dale  dale  dale ]  row4 150px
          [eshop   eshop   eshop   eshop   eshop   team    team    team  team  team  team  team ]  row5 150px
        */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
          }}
          className={cn(
            "relative z-10 mt-14 grid gap-4 sm:gap-5",
            "grid-cols-1",
            "md:grid-cols-12",
            "md:grid-rows-[160px_190px_190px_150px_150px]",
            "md:[grid-template-areas:'tabory_tabory_tabory_tabory_tabory_tabory_tabory_deti_deti_deti_deti_deti'_'photo_photo_photo_kurzy_kurzy_kurzy_kurzy_deti_deti_deti_deti_deti'_'photo_photo_photo_kurzy_kurzy_kurzy_kurzy_skate_skate_skate_skate_skate'_'photo_photo_photo_kurzy_kurzy_kurzy_kurzy_dale_dale_dale_dale_dale'_'eshop_eshop_eshop_eshop_eshop_team_team_team_team_team_team_team']",
          )}
        >
          {/* Tábory */}
          <Tile href="/primestske-tabory" color="blue" className="md:[grid-area:tabory]" title="Tábory">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/tabory.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 bottom-0 h-[90%] w-auto object-contain transition-opacity duration-300 group-hover:opacity-0" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/hover-tabory.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 bottom-0 h-[90%] w-auto object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Tile>

          {/* Kurzy děti */}
          <Tile href="/krouzky-pro-deti" color="yellow" className="md:[grid-area:deti]" title="Kurzy děti">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/kurzy deti.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-2 bottom-0 h-[88%] w-auto object-contain transition-opacity duration-300 group-hover:opacity-0" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/hover-kurzy deti.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-2 bottom-0 h-[88%] w-auto object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Tile>

          {/* Kid photo + blue-brusle overlay */}
          <div className="relative overflow-visible md:[grid-area:photo]">
            <Tile href="/kurzy-pro-dospele" color="photo" className="h-full" title=""
              photo={KID_PHOTO} photoAlt="Dítě v helmě na inline bruslích" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/blue-brusle.svg" alt="" aria-hidden
              className="pointer-events-none absolute -left-16 bottom-[12%] h-[28%] w-auto object-contain z-20" />
          </div>

          {/* Kurzy dospělí */}
          <Tile href="/kurzy-pro-dospele" color="yellow" className="md:[grid-area:kurzy]" title="Kurzy dospělí">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/kurzy dospeli.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 bottom-0 h-[90%] w-auto object-contain transition-opacity duration-300 group-hover:opacity-0" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/hover-kurzy dospeli.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 bottom-0 h-[90%] w-auto object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Tile>

          {/* Skaters photo */}
          <Tile href="/kurzy-pro-dospele" color="photo" className="md:[grid-area:skate]" title=""
            photo={SKATERS_PHOTO} photoAlt="Skupina inline bruslařů v helmách" />

          {/* Dále pořádáme */}
          <Tile href="/jednodenni-akce" color="yellow" className="md:[grid-area:dale]" title="Dále pořádáme">
            <div className="absolute bottom-5 left-5 flex gap-2 pointer-events-none" aria-hidden>
              <span className="size-2.5 rounded-full bg-foreground/40" />
              <span className="size-2.5 rounded-full bg-foreground/40" />
              <span className="size-2.5 rounded-full bg-foreground/40" />
            </div>
          </Tile>

          {/* Eshop */}
          <Tile href="/eshop" color="yellow" className="md:[grid-area:eshop]" title="Eshop" />

          {/* Teambuildingy */}
          <Tile href="/jednodenni-akce#firemni" color="yellow" className="md:[grid-area:team]" title="Teambuildingy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/teambuildingy.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 top-0 h-full w-auto object-contain transition-opacity duration-300 group-hover:opacity-0" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/bento grid menu/hover-teambuildingy.svg" alt="" aria-hidden
              className="pointer-events-none absolute right-0 top-0 h-full w-auto object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Tile>
        </motion.div>
      </div>
    </section>
  );
}

interface TileProps {
  href: string;
  title: string;
  color: "blue" | "yellow" | "photo";
  className?: string;
  children?: React.ReactNode;
  photo?: string;
  photoAlt?: string;
}

function Tile({ href, title, color, className, children, photo, photoAlt }: TileProps) {
  const isPhoto = color === "photo";
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
      }}
      className={cn(
        "group relative isolate overflow-hidden rounded-[28px] border-[1.5px] border-foreground/90",
        "min-h-[180px] md:min-h-0",
        color === "blue" && "bg-brand-yellow hover:bg-cat-blue transition-colors duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-26px_rgba(0,0,0,0.35)]",
        color === "yellow" && "bg-brand-yellow hover:bg-cat-blue transition-colors duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-26px_rgba(0,0,0,0.35)]",
        color === "photo" && "bg-muted",
        className,
      )}
    >
      <Link href={href} className="absolute inset-0 z-30" aria-label={title || "Přejít"} />

      {isPhoto && photo && (
        <Image
          src={photo}
          alt={photoAlt ?? ""}
          fill
          sizes="(min-width: 768px) 25vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}

      {children}

      {title && (
        <div className="absolute inset-0 z-10 p-5 sm:p-6 flex">
          <h3
            className={cn(
              "font-display font-semibold text-2xl sm:text-[28px] tracking-tight leading-tight max-w-[14ch] self-start",
              color === "blue" && "text-foreground",
              color === "yellow" && "text-foreground",
              isPhoto && "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]",
            )}
          >
            {title}
          </h3>
        </div>
      )}
    </motion.div>
  );
}
