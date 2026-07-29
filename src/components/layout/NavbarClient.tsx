"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import type { SportNavRow } from "@/lib/content/types";

/*
  Header — main nav (logo + 3 top-level items + contact CTA) +
  sticky yellow sports subheader that slides in after scrolling.
*/
type NavItem = {
  href: string;
  label: string;
  /** When provided, shows a chevron and opens a dropdown on hover/focus. */
  submenu?: { href: string; label: string }[];
  /** Yellow pill highlight (no submenu). */
  highlight?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  {
    href: "/organizace",
    label: "O NÁS",
    submenu: [
      { href: "/organizace", label: "Náš tým" },
      { href: "/galerie", label: "Galerie" },
      { href: "/vseobecne-podminky", label: "Všeobecné podmínky" },
      { href: "/pripoj-se-k-nam", label: "Připoj se k nám" },
      { href: "/kontakt", label: "Kontakt" },
      { href: "/organizace#podporuji", label: "Podporují nás tyto subjekty" },
    ],
  },
  {
    href: "/primestske-tabory",
    label: "PŘÍMĚSTSKÉ TÁBORY",
    highlight: true,
  },
  {
    href: "/dale-nabizime",
    label: "DÁLE NABÍZÍME",
    submenu: [
      { href: "/dale-nabizime/bruslirna", label: "Bruslírna" },
      { href: "/dale-nabizime/darkove-poukazky", label: "Dárkové poukázky" },
      { href: "/dale-nabizime/firemni-akce", label: "Firemní akce" },
      { href: "/dale-nabizime/pro-skolky-a-skoly", label: "Pro školky a školy" },
      { href: "/dale-nabizime/nocni-jizdy", label: "Noční jízdy" },
      { href: "/dale-nabizime/narozeninove-oslavy", label: "Narozeninové oslavy" },
    ],
  },
];

export default function NavbarClient({ sportRows }: { sportRows: SportNavRow[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [subVisible, setSubVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setSubVisible(y > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "bg-background/85 backdrop-blur-xl shadow-[0_2px_24px_-18px_rgba(0,0,0,0.35)]"
            : "bg-background/70 backdrop-blur-md",
        )}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 h-[72px] lg:h-[80px]">
            <Logo />

            {/* Desktop main nav */}
            <nav
              className="hidden lg:flex items-center gap-1 xl:gap-2"
              aria-label="Hlavní navigace"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={
                    pathname === item.href ||
                    pathname.startsWith(item.href + "/")
                  }
                  reduce={!!reduce}
                />
              ))}
            </nav>

            <div className="hidden lg:flex shrink-0 items-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center rounded-[10px] bg-cta-green border border-foreground text-foreground font-medium px-5 py-2 text-[14px] transition-all duration-200 hover:scale-[1.04] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
              >
                Kontaktujte nás
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Otevřít menu"
              className="lg:hidden inline-flex size-11 items-center justify-center rounded-[10px] bg-cta-green border border-foreground text-foreground"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Sticky yellow sports subheader — slides in below main header after sport strip is scrolled past */}
      <AnimatePresence>
        {subVisible && (
          <motion.div
            key="sports-subheader"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block fixed inset-x-0 top-[80px] z-40 bg-brand-yellow border-b border-foreground/10 shadow-[0_2px_12px_-8px_rgba(0,0,0,0.18)]"
          >
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
              <nav
                className="flex items-center justify-center gap-0.5 h-10"
                aria-label="Sportovní disciplíny"
              >
                {sportRows.map((row) => {
                  const href = `/sporty/${row.slug}`;
                  const active = pathname === href;
                  return (
                    <Link
                      key={row.slug}
                      href={href}
                      className={cn(
                        "inline-flex items-center rounded-[8px] px-3 py-1.5 text-[14px] font-semibold leading-none text-foreground transition-colors duration-200",
                        active
                          ? "bg-foreground/15"
                          : "hover:bg-foreground/10",
                      )}
                    >
                      {row.stripLabel ?? row.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} sportRows={sportRows} />
    </>
  );
}

function NavLink({
  item,
  active,
  reduce,
}: {
  item: NavItem;
  active: boolean;
  reduce: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasSubmenu = !!item.submenu?.length;

  const onEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (hasSubmenu) setOpen(true);
  };
  const onLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  if (item.highlight) {
    return (
      <Link
        href={item.href}
        className={cn(
          "inline-flex items-center rounded-[10px] px-4 py-2 text-[14px] font-bold leading-none border border-foreground transition-all duration-200",
          active
            ? "bg-brand-yellow text-foreground"
            : "bg-brand-yellow text-foreground hover:brightness-105 hover:scale-[1.03]",
        )}
      >
        {item.label}
      </Link>
    );
  }

  const triggerOpen = hasSubmenu && open;
  const triggerClass = cn(
    "inline-flex items-center gap-1 rounded-[10px] px-3 py-2 text-[14px] font-semibold leading-none transition-colors duration-200 text-foreground",
    triggerOpen
      ? "bg-nav-dropdown-bg shadow-[0_12px_40px_-16px_rgba(0,0,0,0.22)] z-[60] relative"
      : active
        ? "bg-nav-active-pill"
        : "hover:bg-nav-hover-pill",
  );

  return (
    <div
      className="relative"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <Link
        href={item.href}
        aria-haspopup={hasSubmenu ? "menu" : undefined}
        aria-expanded={hasSubmenu ? open : undefined}
        className={triggerClass}
      >
        {item.label}
        {hasSubmenu && (
          <ChevronDown
            className={cn(
              "size-3.5 -mr-0.5 shrink-0 stroke-[2.25] transition-transform duration-200",
              open && "rotate-180",
            )}
            aria-hidden
          />
        )}
      </Link>

      <AnimatePresence>
        {hasSubmenu && open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="menu"
            className="absolute left-1/2 -translate-x-1/2 top-full pt-1 z-50 w-[min(100vw-2rem,240px)]"
          >
            <div className="rounded-[22px] bg-nav-dropdown-bg py-4 px-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.28)] border border-foreground/5">
              {item.submenu!.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  role="menuitem"
                  className="block rounded-[12px] px-4 py-2.5 text-[14px] font-semibold text-foreground hover:bg-nav-hover-pill transition-colors"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

