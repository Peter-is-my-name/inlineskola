"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, User } from "lucide-react";
import { staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const types = [
  {
    emoji: "🛼",
    title: "Inline bruslení",
    desc: "Individuální výuka inline bruslení pro všechny věkové kategorie a úrovně — od první jízdy po pokročilé techniky a triky.",
    includes: ["Základy jízdy a brzdění", "Jízda v terénu", "Pokročilé techniky", "Příprava na kurzy"],
    price: "od 800 Kč/hod",
    color: "bg-sport-blue/10 border-sport-blue/30",
  },
  {
    emoji: "⛸️",
    title: "Lední bruslení",
    desc: "Individuální lekce ledního bruslení na zimním stadionu. Naučíme vás správnou techniku jízdy, brzdění i jízdy pozpátku.",
    includes: ["Základy techniky", "Brzdění a zatáčení", "Jízda pozpátku", "Koordinace pohybů"],
    price: "od 900 Kč/hod",
    color: "bg-primary/10 border-primary/30",
  },
  {
    emoji: "🎿",
    title: "Lyžování / Snowboarding",
    desc: "Soukromá výuka lyžování nebo snowboardingu — ideální pro ty, kteří chtějí rychlý postup nebo mají specifické cíle.",
    includes: ["Základní techniky sjíždění", "Zatáčení a brzdění", "Jízda mimo trasy", "Příprava na pokročilé svahy"],
    price: "od 1 000 Kč/hod",
    color: "bg-sport-purple/10 border-sport-purple/30",
  },
  {
    emoji: "🚴",
    title: "Cyklistika",
    desc: "Individuální výuka cyklistiky pro děti i dospělé — od naučení se jezdit bez kolečka po zdokonalení techniky na horském kole.",
    includes: ["Jízda bez pomocných koleček", "Správná technika šlapání", "Jízda v terénu", "Bezpečnost na silnici"],
    price: "od 700 Kč/hod",
    color: "bg-sport-orange/10 border-sport-orange/30",
  },
];

const steps = [
  { num: "01", title: "Kontaktujte nás", desc: "Napište nebo zavolejte — sdělte nám, co chcete naučit a jakou máte úroveň." },
  { num: "02", title: "Domluvíme termín", desc: "Vybereme společně vhodný termín a místo, které vám vyhovuje." },
  { num: "03", title: "Výuka na míru", desc: "Zkušený instruktor se přizpůsobí vašemu tempu a cílům." },
  { num: "04", title: "Postupný rozvoj", desc: "Po každé lekci dostanete zpětnou vazbu a doporučení na procvičení." },
];

export default function IndividualniContent() {
  return (
    <div className="py-16 lg:py-24">
      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOptions} className="text-center mb-12">
          <h2 className="text-3xl font-black mb-3" style={{ fontFamily: "var(--font-nunito)" }}>Jak to funguje?</h2>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <motion.div key={s.num} variants={staggerItem} className="relative bg-card rounded-2xl p-6 border border-border">
              <div className="text-5xl font-black text-primary/20 mb-3" style={{ fontFamily: "var(--font-nunito)" }}>{s.num}</div>
              <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-nunito)" }}>{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Types */}
      <section className="bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOptions} className="text-center mb-12">
            <h2 className="text-3xl font-black" style={{ fontFamily: "var(--font-nunito)" }}>Typy <span className="highlight-yellow">výuky</span></h2>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOptions} className="grid sm:grid-cols-2 gap-6">
            {types.map((t) => (
              <motion.div key={t.title} variants={staggerItem} whileHover={{ y: -4 }} className={`rounded-2xl border p-8 hover:shadow-lg transition-shadow ${t.color}`}>
                <div className="text-4xl mb-4">{t.emoji}</div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-nunito)" }}>{t.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{t.desc}</p>
                <ul className="space-y-1.5 mb-5">
                  {t.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary text-lg">{t.price}</span>
                  <Link href="/kontakt" className={cn(buttonVariants({ size: "sm" }), "bg-primary hover:bg-primary-dark text-primary-foreground font-semibold")}>
                    Rezervovat
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
