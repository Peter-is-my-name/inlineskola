"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  CyclistDoodle,
  IceSkaterDoodle,
  InlineSkaterDoodle,
  KayakDoodle,
  PaddleboardDoodle,
  ScooterDoodle,
  SkierDoodle,
} from "@/components/illustrations/sports";

const SPORTS = [
  { slug: "brusleni", label: "Bruslení", Doodle: InlineSkaterDoodle },
  { slug: "freestyle-kolobezky", label: "Freestyle koloběžky", Doodle: ScooterDoodle },
  { slug: "ledni-brusleni", label: "Lední bruslení", Doodle: IceSkaterDoodle },
  { slug: "paddleboardy", label: "Paddleboardy", Doodle: PaddleboardDoodle },
  { slug: "kanoistika", label: "Kanoistika", Doodle: KayakDoodle },
  { slug: "lyzovani", label: "Lyžování", Doodle: SkierDoodle },
  { slug: "cyklistika", label: "Cyklistika", Doodle: CyclistDoodle },
] as const;

interface SportNavProps {
  /** Slug of the currently active sport — gets the highlighted background tint. */
  active?: typeof SPORTS[number]["slug"];
  className?: string;
}

/*
  Horizontal strip of seven sport tiles that sits immediately below the
  primary navbar on the homepage (Figma frame 1-6780).

  Mobile: snaps horizontally; desktop: spreads to fill the row.
  Each tile is a stick-figure athlete on a yellow card with a label pill.
*/
export function SportNav({ active, className }: SportNavProps) {
  const reduce = useReducedMotion();
  return (
    <section
      aria-label="Sportovní disciplíny"
      className={cn(
        "relative z-30 border-b border-border/60 bg-background/70 backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ul
          className="flex gap-3 sm:gap-4 overflow-x-auto py-4 sm:py-5 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="list"
        >
          {SPORTS.map(({ slug, label, Doodle }, i) => {
            const isActive = active === slug;
            return (
              <li key={slug} className="snap-start shrink-0">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: "easeOut" }}
                >
                  <Link
                    href={`/sporty/${slug}`}
                    className={cn(
                      "group relative flex h-[150px] w-[140px] sm:h-[180px] sm:w-[170px] flex-col items-center justify-between overflow-hidden rounded-tile border-2 border-foreground/10 px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]",
                      isActive
                        ? "bg-cat-blue text-white border-foreground/20"
                        : "bg-brand-yellow text-brand-yellow-ink hover:border-brand-yellow-ink/60",
                    )}
                  >
                    <Doodle
                      className={cn(
                        "h-[100px] w-[100px] sm:h-[120px] sm:w-[120px] mt-1 transition-transform duration-300 group-hover:rotate-3",
                        isActive ? "[&_path]:stroke-white [&_circle]:stroke-white [&_line]:stroke-white [&_ellipse]:stroke-white" : "",
                      )}
                    />
                    <span
                      className={cn(
                        "inline-flex items-center justify-center w-full px-2 py-1 rounded-pill text-[11px] sm:text-xs font-semibold whitespace-nowrap text-center",
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-background/80 text-brand-yellow-ink border border-brand-yellow-ink/40",
                      )}
                    >
                      {label}
                    </span>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export const SPORT_LIST = SPORTS;
