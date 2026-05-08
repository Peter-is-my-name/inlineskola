"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skater } from "@/components/illustrations/Skater";

const navLinks = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-[0_2px_20px_-10px_rgba(0,0,0,0.1)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 py-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0"
            aria-label="Inlineškola.cz – domů"
          >
            <motion.div
              className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-sm"
              whileHover={{ rotate: -8, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Skater className="w-7 h-9" />
            </motion.div>
            <span
              className="font-heading font-black text-lg tracking-tight"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Inline<span className="text-foreground/70">škola</span>
              <span className="text-primary">.cz</span>
            </span>
          </Link>

          {/* Desktop nav — yellow pill bar */}
          <nav className="hidden lg:flex items-center bg-primary rounded-full px-2 py-1.5 shadow-sm">
            {navLinks.map((link, i) => (
              <div key={link.href} className="flex items-center">
                <Link
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-[13px] font-semibold rounded-full transition-all duration-200",
                    pathname === link.href
                      ? "bg-foreground text-background"
                      : "text-foreground/85 hover:text-foreground hover:bg-white/40"
                  )}
                >
                  {link.label}
                </Link>
                {i < navLinks.length - 1 && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-foreground/40 mx-0.5"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Right side: Kontakt button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/kontakt"
              className="bg-coral hover:bg-coral-dark text-white font-bold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 shadow-sm hover:shadow-md"
            >
              Kontakt
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Zavřít menu" : "Otevřít menu"}
            className="lg:hidden w-10 h-10 bg-primary rounded-xl flex items-center justify-center"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden bg-background border-t border-border overflow-hidden"
          >
            <nav className="max-w-[1440px] mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-xl text-base font-semibold transition-colors",
                      pathname === link.href
                        ? "bg-primary text-foreground"
                        : "text-foreground/80 hover:bg-primary/30"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/kontakt"
                onClick={() => setMobileOpen(false)}
                className="mt-3 block text-center bg-coral text-white font-bold px-6 py-3.5 rounded-full"
              >
                Kontakt
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
