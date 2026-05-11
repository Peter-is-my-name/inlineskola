"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading, HL } from "@/components/ui/HighlightedHeading";
import {
  CyclistDoodle,
  InlineSkaterDoodle,
  ScooterDoodle,
  StickGuyDoodle,
} from "@/components/illustrations/sports";
import { WavyLine } from "@/components/illustrations/WavyLine";

interface Card {
  title: string;
  href: string;
  copy: string;
  area: string;        // grid-area
  bg?: string;
  photo?: string;
  alt?: string;
  doodle?: "cyclist" | "skater" | "scooter" | "stickguy";
}

const CARDS: Card[] = [
  {
    title: "Tábory",
    href: "/primestske-tabory",
    copy: "Příměstské tábory v Praze, plné sportu a zážitků celé léto.",
    area: "tabory",
    photo:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
    alt: "Skupina dětí na inline bruslích na letním táboře",
  },
  {
    title: "Kurzy děti",
    href: "/krouzky-pro-deti",
    copy: "Kroužky a jednodenní campy pro děti — zábavně, hravě, bezpečně.",
    area: "deti",
    photo:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
    alt: "Dítě s helmou na inline bruslích",
  },
  {
    title: "Kurzy dospělí",
    href: "/kurzy-pro-dospele",
    copy: "Naučíme vás stylové bruslení, dokonalé brždění a sebevědomé jízdy.",
    area: "dospeli",
    doodle: "skater",
  },
  {
    title: "Dále pořádáme",
    href: "/jednodenni-akce",
    copy: "Firemní akce, dárkové poukázky, narozeninové oslavy a noční jízdy.",
    area: "dale",
    photo:
      "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?auto=format&fit=crop&w=1200&q=80",
    alt: "Skupina lidí na paddleboardech na vodě",
  },
  {
    title: "Eshop",
    href: "/eshop",
    copy: "Vybavení, doplňky a dárkové poukazy.",
    area: "eshop",
    doodle: "scooter",
  },
  {
    title: "Teambuildingy",
    href: "/jednodenni-akce#firemni",
    copy: "Akce na míru pro firmy — sport, parta a dobrá nálada.",
    area: "team",
    doodle: "cyclist",
  },
];

export default function ActivitiesBento() {
  const reduce = useReducedMotion();

  return (
    <section
      id="aktivity"
      aria-labelledby="aktivity-heading"
      className="relative py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[88px] -translate-y-[42%] opacity-[0.9]"
        aria-hidden
      >
        <WavyLine className="h-full w-full scale-x-[-1]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <header className="text-center max-w-3xl mx-auto">
          <SectionPill icon={<StickGuyDoodle className="h-5 w-5" />}>O nás</SectionPill>
          <HighlightedHeading as="h2" size="section" id="aktivity-heading" className="mt-5">
            Co je <HL>Inlineškola</HL> a co nabízíme? Objevte naše aktivity.
          </HighlightedHeading>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Pro děti pořádáme pravidelné jednodenní campy a kroužky. Učíme zábavnou
            a hravou formou, různá cvičení prokládají zajímavými hrami.
          </p>
        </header>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduce ? 0 : 0.06 } },
          }}
          className={cn(
            "mt-14 grid gap-4 sm:gap-5",
            "grid-cols-1 md:grid-cols-6 md:auto-rows-[160px]",
            "[grid-template-areas:'tabory'_'deti'_'dospeli'_'dale'_'eshop'_'team']",
            "md:[grid-template-areas:'tabory_tabory_tabory_deti_deti_deti'_'tabory_tabory_tabory_deti_deti_deti'_'dospeli_dospeli_dale_dale_eshop_eshop'_'dospeli_dospeli_dale_dale_team_team'_'dospeli_dospeli_dale_dale_team_team']",
          )}
        >
          {CARDS.map((card) => (
            <BentoTile key={card.title} card={card} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function BentoTile({ card }: { card: Card }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      }}
      style={{ gridArea: card.area }}
      className="group relative isolate overflow-hidden rounded-card bg-brand-yellow border border-brand-yellow-ink/15 hover:shadow-[0_30px_60px_-30px_rgba(140,113,17,0.55)] transition-all duration-300 hover:-translate-y-1 min-h-[160px] md:min-h-0"
    >
      <Link href={card.href} className="absolute inset-0 z-20" aria-label={card.title} />

      {card.photo && (
        <Image
          src={card.photo}
          alt={card.alt ?? ""}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}
      {card.photo && (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/0 via-foreground/0 to-foreground/55" aria-hidden />
      )}

      {card.doodle === "skater" && (
        <InlineSkaterDoodle
          className="absolute right-2 bottom-0 h-[70%] w-auto opacity-90 transition-transform duration-300 group-hover:rotate-3"
          aria-hidden
        />
      )}
      {card.doodle === "scooter" && (
        <ScooterDoodle
          className="absolute right-3 bottom-1 h-[78%] w-auto opacity-90 transition-transform duration-300 group-hover:-rotate-3"
          aria-hidden
        />
      )}
      {card.doodle === "cyclist" && (
        <CyclistDoodle
          className="absolute right-2 bottom-0 h-[78%] w-auto opacity-90 transition-transform duration-300 group-hover:rotate-3"
          aria-hidden
        />
      )}

      <div className={cn(
        "absolute inset-0 p-6 sm:p-7 flex flex-col justify-between",
        card.photo ? "text-white" : "text-brand-yellow-ink",
      )}>
        <div>
          <h3 className="font-display font-semibold text-2xl sm:text-3xl md:text-[clamp(28px,2.6vw,40px)] leading-tight tracking-tight max-w-[14ch]">
            {card.title}
          </h3>
          <p className={cn(
            "mt-2 text-sm sm:text-base max-w-[28ch] leading-snug",
            card.photo ? "text-white/85" : "text-brand-yellow-ink/85",
          )}>
            {card.copy}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-end">
          <span className={cn(
            "inline-flex size-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45",
            card.photo
              ? "bg-white text-foreground"
              : "bg-brand-yellow-ink text-brand-yellow",
          )}>
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
