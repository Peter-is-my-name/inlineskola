"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { SPORT_NAV_ROWS, sportStripLabel } from "@/data/sport-nav";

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
  { href: "/kontakt", label: "Kontakt" },
];

const MOBILE_SPORT_LINKS = SPORT_NAV_ROWS.map((item) => ({
  href: `/sporty/${item.slug}`,
  label: sportStripLabel(item),
  icon: item.icon,
}));

/*
  Two-stage mobile menu (Figma frames "IS_Menu" + "IS_menu_sporty"):
  • Primary view — large stacked nav links + a "Sporty" pill that swaps view.
  • Sport view  — full-bleed yellow tiles with sport label + doodle, active
    sport tile gets the light-blue fill with black border.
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
          className="lg:hidden fixed inset-0 z-50 bg-background overflow-y-auto"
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
              className="inline-flex size-11 items-center justify-center rounded-pill bg-brand-yellow text-foreground"
            >
              <X className="size-5" strokeWidth={2.5} />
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
                className="px-5 pb-10"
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
                          isActive
                            ? "text-foreground underline underline-offset-8 decoration-2"
                            : "text-foreground/90",
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setView("sports")}
                    className="inline-flex items-center justify-center rounded-pill bg-cta-green text-foreground border border-foreground font-medium px-5 py-3"
                  >
                    Sporty →
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sports"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.22 }}
                className="px-5 pb-10"
              >
                <button
                  type="button"
                  onClick={() => setView("main")}
                  className="mb-3 inline-flex items-center gap-2 rounded-pill border border-border bg-background-soft px-4 py-2 text-sm font-semibold"
                >
                  ← Zpět
                </button>
                <ul className="flex flex-col gap-3">
                  {MOBILE_SPORT_LINKS.map(({ href, label, icon }) => {
                    const isSportActive = pathname === href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-[14px] px-5 py-3 h-[78px]",
                            isSportActive
                              ? "bg-sport-active border-2 border-foreground text-foreground"
                              : "bg-brand-yellow text-foreground",
                          )}
                        >
                          <span className="font-display font-semibold text-[26px] leading-none">
                            {label}
                          </span>
                          <Image
                            src={icon}
                            alt=""
                            width={64}
                            height={64}
                            className="h-[58px] w-auto shrink-0"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
