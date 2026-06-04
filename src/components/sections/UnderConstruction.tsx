"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { SectionLead } from "@/components/ui/SectionLead";

export default function UnderConstruction() {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/80 backdrop-blur-sm">
        <nav className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex h-16 items-center justify-between">
            <Logo variant="header" />
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-muted px-4 py-2 text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              <ArrowLeft className="size-4" />
              Zpět na hlavní stránku
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl text-center"
        >
          {/* Construction Icon */}
          <div className="mb-8 relative">
            <div className="mx-auto w-32 h-32 rounded-full bg-brand-yellow flex items-center justify-center">
              <div className="text-4xl font-bold text-foreground">🚧</div>
            </div>
            <motion.div
              initial={reduce ? false : { scale: 0 }}
              animate={reduce ? undefined : { scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
              className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-orange text-white text-sm font-bold flex items-center justify-center"
            >
              !
            </motion.div>
          </div>

          {/* Title */}
          <h1 className="mb-4 font-display font-bold text-foreground leading-tight">
            <span className="block text-4xl sm:text-5xl lg:text-6xl">Stránka ve výstavbě</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl text-brand-orange mt-2">
              Pracujeme na tom!
            </span>
          </h1>

          {/* Description */}
          <SectionLead className="mb-8" maxWidth="2xl">
            Tato stránka se připravuje. Brzy zde najdete všechny informace o našich kurzech,
            akcích a službách. Zatím se můžete podívat na naši hlavní stránku nebo nás kontaktovat.
          </SectionLead>

          {/* Contact Info */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
            className="bg-muted rounded-2xl border border-foreground/10 p-6 sm:p-8"
          >
            <h2 className="font-display font-semibold text-xl text-foreground mb-4">
              Máte dotazy?
            </h2>
            <div className="space-y-3">
              <a
                href="mailto:info@inlineskola.cz"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                  <Mail className="size-5 text-brand-orange" />
                </div>
                <span className="font-medium">info@inlineskola.cz</span>
              </a>
              <a
                href="tel:+420775552557"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                  <Phone className="size-5 text-brand-orange" />
                </div>
                <span className="font-medium">+420 775 555 257</span>
              </a>
            </div>
          </motion.div>

          {/* Back to Home Button */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
            className="mt-8"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow text-foreground px-8 py-4 font-semibold text-lg hover:scale-105 transition-transform border-2 border-foreground"
            >
              <ArrowLeft className="size-5" />
              Zpět na hlavní stránku
            </Link>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-foreground/10 bg-muted">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Logo variant="footer" />
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Inlineškola.cz — Všechna práva vyhrazena
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
