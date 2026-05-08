"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { MobileNav } from "@/components/layout/MobileNav";

const NAV_LINKS = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
  { href: "/eshop", label: "Eshop" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      setHidden(y > 200 && y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={reduce ? undefined : { y: hidden ? -90 : 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl shadow-[0_2px_24px_-18px_rgba(0,0,0,0.35)]"
          : "bg-background/70 backdrop-blur-md",
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 py-3 lg:py-4">
          <Logo />

          <nav aria-label="Hlavní" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <div key={link.href} className="flex items-center gap-1 xl:gap-2">
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-full px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
                      isActive
                        ? "text-brand-orange"
                        : "text-foreground/80 hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                  {i < NAV_LINKS.length - 1 && (
                    <span aria-hidden className="size-1.5 rounded-full bg-brand-orange/70" />
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link
              href="/kontakt"
              className={cn(
                "inline-flex items-center justify-center rounded-pill px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.04] hover:brightness-105",
                pathname === "/kontakt"
                  ? "bg-foreground text-background"
                  : "bg-brand-yellow text-brand-yellow-ink shadow-[0_10px_24px_-14px_rgba(140,113,17,0.6)]",
              )}
            >
              Kontakt
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Otevřít menu"
            className="lg:hidden inline-flex size-11 items-center justify-center rounded-tile bg-brand-yellow text-brand-yellow-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "m"}
                initial={reduce ? false : { rotate: -45, opacity: 0 }}
                animate={reduce ? undefined : { rotate: 0, opacity: 1 }}
                exit={reduce ? undefined : { rotate: 45, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <MobileNav open={open} onClose={() => setOpen(false)} pathname={pathname} />
    </motion.header>
  );
}
