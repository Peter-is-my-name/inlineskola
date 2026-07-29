"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import type { SportNavRow } from "@/lib/content/types";

interface MobileNavProps {
  sportRows: SportNavRow[];
  open: boolean;
  onClose: () => void;
  pathname: string;
}



type AccordionItem = {
  label: string;
  href?: string;
  highlight?: boolean;
  children?: { href: string; label: string }[];
};

const ACCORDION_ITEMS: AccordionItem[] = [
  {
    label: "O NÁS",
    children: [
      { href: "/organizace", label: "Náš tým" },
      { href: "/galerie", label: "Galerie" },
      { href: "/vseobecne-podminky", label: "Všeobecné podmínky" },
      { href: "/pripoj-se-k-nam", label: "Připoj se k nám" },
      { href: "/kontakt", label: "Kontakt" },
      { href: "/organizace#podporuji", label: "Podporují nás tyto subjekty" },
    ],
  },
  {
    label: "PŘÍMĚSTSKÉ TÁBORY",
    href: "/primestske-tabory",
    highlight: true,
  },
  {
    label: "DÁLE NABÍZÍME",
    children: [
      { href: "/dale-nabizime/bruslirna", label: "Bruslírna" },
      { href: "/dale-nabizime/darkove-poukazky", label: "Dárkové poukázky" },
      { href: "/dale-nabizime/firemni-akce", label: "Firemní akce" },
      { href: "/dale-nabizime/pro-skolky-a-skoly", label: "Pro školky a školy" },
      { href: "/dale-nabizime/nocni-jizdy", label: "Noční jízdy" },
      { href: "/dale-nabizime/narozeninove-oslavy", label: "Narozeninové oslavy" },
    ],
  },
];

/*
  Mobile menu — accordion nav items (O NÁS, PŘÍMĚSTSKÉ TÁBORY, DÁLE NABÍZÍME)
  above the sport tiles (Figma "IS_menu_sporty").
*/
export function MobileNav({ open, onClose, pathname, sportRows }: MobileNavProps) {
  const MOBILE_SPORT_LINKS = sportRows.map((item) => ({
    href: `/sporty/${item.slug}`,
    label: item.stripLabel ?? item.label,
    icon: item.icon,
  }));
  const [expanded, setExpanded] = useState<string | null>(null);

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
              className="inline-flex size-11 items-center justify-center rounded-[10px] bg-brand-yellow text-foreground"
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
            {/* Accordion nav items */}
            <ul className="flex flex-col gap-2 mb-5">
              {ACCORDION_ITEMS.map((item) => {
                const isExpanded = expanded === item.label;

                if (item.href && !item.children) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center rounded-[14px] px-5 py-4",
                          item.highlight
                            ? "bg-brand-yellow"
                            : "bg-muted",
                        )}
                      >
                        <span className="font-display font-bold text-[18px] leading-none text-foreground">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : item.label)}
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between rounded-[14px] px-5 py-4 bg-muted text-foreground"
                    >
                      <span className="font-display font-bold text-[18px] leading-none">
                        {item.label}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-5 shrink-0 transition-transform duration-200",
                          isExpanded && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden pl-3 pt-1 flex flex-col gap-0.5"
                        >
                          {item.children!.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className="block rounded-[10px] px-4 py-3 text-[15px] font-semibold text-foreground hover:bg-nav-hover-pill transition-colors"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            {/* Sport tiles */}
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
