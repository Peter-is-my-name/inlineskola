"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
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

const MOBILE_SPORT_LINKS = SPORT_NAV_ROWS.map((item) => ({
  href: `/sporty/${item.slug}`,
  label: sportStripLabel(item),
  icon: item.icon,
}));

/*
  Mobile menu — single sports view (Figma "IS_menu_sporty").
  Full-bleed yellow tiles with sport label + doodle. The active sport tile
  gets the light-blue fill with black border.
*/
export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  // Lock background scroll while the menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Hlavní menu"
          className="lg:hidden fixed inset-0 z-[60] bg-background overflow-y-auto"
        >
          <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-3">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              aria-label="Zavřít menu"
              className="inline-flex size-11 items-center justify-center rounded-pill bg-brand-yellow text-foreground"
            >
              <X className="size-5" strokeWidth={2.5} />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="px-5 pb-10"
          >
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
