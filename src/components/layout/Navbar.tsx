"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { SPORT_NAV_ROWS, sportStripLabel } from "@/data/sport-nav";

/*
  Header — Figma node 1:8691 (Group 75735) on the desktop homepage frame.
  • Logo (left), 6 nav links separated by tilted orange diamonds, green
    "Kontaktujte nás" pill on the right.
  • The active item gets a subtle beige pill behind it (Figma node 1:8697).
  • "Kurzy pro dospělé" opens a small white dropdown with course shortcuts
    (Figma frame 1:8692).
*/
type NavItem = {
  href: string;
  label: string;
  /** When provided, shows a chevron and opens a dropdown on hover/focus. */
  submenu?: { href: string; label: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  {
    href: "/kurzy-pro-dospele",
    label: "Kurzy pro dospělé",
    submenu: [
      { href: "/sporty/ledni-brusleni", label: "Lední bruslení" },
      { href: "/sporty/brusleni", label: "Inline bruslení" },
      { href: "/sporty/paddleboardy", label: "Výlet paddleboard" },
    ],
  },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

          <AnimatePresence>
            {scrolled && (
              <motion.nav
                key="sport-nav"
                aria-label="Sportovní disciplíny"
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden lg:flex items-center gap-1 xl:gap-2"
              >
                {SPORT_NAV_ROWS.map((row) => {
                  const href = `/sporty/${row.slug}`;
                  const active = pathname === href;
                  return (
                    <Link
                      key={row.slug}
                      href={href}
                      className={cn(
                        "inline-flex items-center rounded-[10px] px-3 py-2 text-[14px] font-semibold leading-none text-foreground transition-colors duration-200",
                        active ? "bg-nav-active-pill" : "hover:bg-nav-hover-pill",
                      )}
                    >
                      {sportStripLabel(row)}
                    </Link>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>

          <div className="hidden lg:flex shrink-0 items-center">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center rounded-pill bg-cta-green border border-foreground text-foreground font-medium px-5 py-2 text-[14px] transition-all duration-200 hover:scale-[1.04] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
            >
              Kontaktujte nás
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Otevřít menu"
            className="lg:hidden inline-flex size-11 items-center justify-center rounded-pill bg-cta-green border border-foreground text-foreground"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

    </motion.header>
    <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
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
            className="absolute left-1/2 -translate-x-1/2 top-full pt-1 z-50 w-[min(100vw-2rem,220px)]"
          >
            <div
              className="rounded-[22px] bg-nav-dropdown-bg py-4 px-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.28)] border border-foreground/5"
            >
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

