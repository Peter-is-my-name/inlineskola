"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SPORT_NAV_ROWS, sportStripLabel } from "@/data/sport-nav";

interface SportNavProps {
  /** Slug of the currently-active sport — gets the blue background. */
  active?: SportNavRowSlug;
  className?: string;
}

type SportNavRowSlug = (typeof SPORT_NAV_ROWS)[number]["slug"];

/*
  Horizontal strip of seven sport tiles below the navbar (Figma rectangles
  1:8309-1:8405). Tiles are 140×183 yellow cards with a hand-drawn doodle
  on top and a centered label at the bottom. The active tile uses the
  light-blue fill (#9ac6df) with a 2px black border.
*/
export function SportNav({ active, className }: SportNavProps) {
  const reduce = useReducedMotion();
  return (
    <section
      aria-label="Sportovní disciplíny"
      className={cn("relative z-30 hidden lg:block", className)}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ul
          className="flex justify-center gap-2 sm:gap-3 lg:gap-3 overflow-x-auto pt-4 sm:pt-5 pb-12 -mb-6 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="list"
        >
          {SPORT_NAV_ROWS.map((row, i) => {
            const { slug, icon } = row;
            const isActive = active === slug;
            const tileLabel = sportStripLabel(row);
            return (
              <li key={slug} className="snap-start shrink-0">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease: "easeOut" }}
                >
                  <Link
                    href={`/sporty/${slug}`}
                    className={cn(
                      "group relative flex flex-col items-center justify-between rounded-[10px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] hover:bg-[#9AC6DF] hover:border-2 hover:border-foreground border-2 border-transparent",
                      "h-[140px] w-[110px] sm:h-[160px] sm:w-[125px] lg:h-[183px] lg:w-[140px]",
                      "px-2 pt-3 pb-3",
                      isActive
                        ? "bg-sport-active border-2 border-foreground"
                        : "bg-brand-yellow",
                    )}
                  >
                    <div className="relative flex-1 w-full flex items-center justify-center">
                      <Image
                        src={icon}
                        alt=""
                        width={120}
                        height={120}
                        className={cn(
                          "h-[88px] w-auto sm:h-[96px] lg:h-[124px] transition-transform duration-300 group-hover:rotate-[2deg]",
                          isActive && "drop-shadow-sm",
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "font-medium text-[12px] sm:text-[13px] lg:text-[14px] leading-tight text-center mt-1 text-foreground",
                        isActive ? "text-foreground" : "text-foreground",
                      )}
                    >
                      {tileLabel}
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

export { SPORT_NAV_ROWS as SPORT_LIST } from "@/data/sport-nav";
