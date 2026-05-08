"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import {
  CyclistDoodle,
  IceSkaterDoodle,
  InlineSkaterDoodle,
  KayakDoodle,
  PaddleboardDoodle,
  ScooterDoodle,
  SkierDoodle,
  StickGuyDoodle,
} from "@/components/illustrations/sports";
import { useState } from "react";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

const PRIMARY = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
  { href: "/eshop", label: "Eshop" },
  { href: "/kontakt", label: "Kontakt" },
];

const SPORTS = [
  { href: "/sporty/brusleni", label: "Bruslení", Doodle: InlineSkaterDoodle, active: false },
  { href: "/sporty/freestyle-kolobezky", label: "Koloběžky", Doodle: ScooterDoodle, active: false },
  { href: "/sporty/ledni-brusleni", label: "Lední bruslení", Doodle: IceSkaterDoodle, active: true },
  { href: "/sporty/paddleboardy", label: "Paddleboardy", Doodle: PaddleboardDoodle, active: false },
  { href: "/sporty/kanoistika", label: "Kanoistika", Doodle: KayakDoodle, active: false },
  { href: "/sporty/lyzovani", label: "Lyžování", Doodle: SkierDoodle, active: false },
  { href: "/sporty/cyklistika", label: "Cyklistika", Doodle: CyclistDoodle, active: false },
];

/*
  Two-stage mobile menu (Figma frames 1-9757 + 1-9804):
  • Primary sheet — large stacked nav links + a "Sporty" pill that swaps view.
  • Sport sheet  — yellow sport tiles with stick-figure athletes and labels.
*/
export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const [view, setView] = useState<"main" | "sports">("main");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="lg:hidden fixed inset-0 z-50 bg-background"
        >
          <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-3">
            <Logo />
            <button
              type="button"
              onClick={() => {
                onClose();
                setTimeout(() => setView("main"), 200);
              }}
              aria-label="Zavřít menu"
              className="inline-flex size-11 items-center justify-center rounded-pill bg-background-soft border border-border text-foreground"
            >
              <X className="size-5" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {view === "main" ? (
              <motion.div
                key="main"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="px-5"
              >
                <nav aria-label="Mobilní hlavní" className="mt-4 flex flex-col gap-2">
                  {PRIMARY.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className={cn(
                          "font-display font-semibold text-3xl tracking-tight py-1.5",
                          isActive ? "text-foreground underline underline-offset-8 decoration-2" : "text-foreground/90",
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="relative mt-8">
                  <button
                    type="button"
                    onClick={() => setView("sports")}
                    className="inline-flex items-center justify-center rounded-pill bg-brand-yellow text-brand-yellow-ink font-semibold px-5 py-3 shadow-[0_10px_24px_-14px_rgba(140,113,17,0.6)]"
                  >
                    Sporty →
                  </button>
                  <div className="pointer-events-none absolute -bottom-2 left-2 right-2 flex justify-between opacity-90">
                    <InlineSkaterDoodle className="h-32 w-32 -rotate-6 [&>g>circle]:fill-brand-orange" />
                    <ScooterDoodle className="h-32 w-32 rotate-6 [&>g>circle]:fill-cat-lilac" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sports"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.22 }}
                className="px-5"
              >
                <button
                  type="button"
                  onClick={() => setView("main")}
                  className="mb-3 inline-flex items-center gap-2 rounded-pill border border-border bg-background-soft px-4 py-2 text-sm font-semibold"
                >
                  ← Zpět
                </button>
                <ul className="flex flex-col gap-3">
                  {SPORTS.map(({ href, label, Doodle, active }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-tile border-2 px-5 py-3",
                          active
                            ? "bg-cat-blue text-white border-foreground/20"
                            : "bg-brand-yellow text-brand-yellow-ink border-brand-yellow-ink/30",
                        )}
                      >
                        <span className="font-display font-semibold text-2xl">
                          {label}
                        </span>
                        <Doodle
                          className={cn(
                            "h-16 w-16 shrink-0",
                            active && "[&_path]:stroke-white [&_circle]:stroke-white [&_line]:stroke-white [&_ellipse]:stroke-white",
                          )}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex justify-end opacity-80">
                  <StickGuyDoodle className="h-24 w-24" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
