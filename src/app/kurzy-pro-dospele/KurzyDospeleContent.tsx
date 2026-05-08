"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, CreditCard, Calendar } from "lucide-react";
import { staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const courses = [
  {
    emoji: "🛼",
    title: "Kurzy inline bruslení",
    desc: "Víkendové kurzy inline bruslení pro dospělé — od naprostých začátečníků po pokročilé. Naučíme vás správnou techniku, zabrzdění a jízdu v různém terénu.",
    location: "Praha — Stromovka, Letná",
    schedule: "Sobota 10:00–12:00",
    price: "od 1 200 Kč/kurz",
    color: "border-sport-blue/30 bg-sport-blue/5",
    accent: "text-sport-blue",
  },
  {
    emoji: "🏒",
    title: "Bruslení Jinonice SPM aréna",
    desc: "Kurz ledního bruslení v SPM aréně Jinonice. Výuka v malých skupinách, individuální přístup. Vhodné pro všechny úrovně.",
    location: "SPM aréna Jinonice, Praha 5",
    schedule: "Středa 19:00–20:30",
    price: "od 1 500 Kč/kurz",
    color: "border-primary/30 bg-primary/5",
    accent: "text-primary",
  },
  {
    emoji: "⛸️",
    title: "Lední bruslení — Letňany",
    desc: "Kurz ledního bruslení na zimním stadionu Letňany. Skupinová výuka s profesionálním instruktorem.",
    location: "Zimní stadion Letňany, Praha 18",
    schedule: "Pátek 18:00–19:30",
    price: "od 1 400 Kč/kurz",
    color: "border-sport-blue/30 bg-sport-blue/5",
    accent: "text-sport-blue",
  },
  {
    emoji: "🏟️",
    title: "Lední bruslení — Opatov",
    desc: "Kurz ledního bruslení v hale na Opatově. Ideální pro dospělé, kteří chtějí zdokonalit svou techniku v pohodlném prostředí.",
    location: "Zimní hala Opatov, Praha 11",
    schedule: "Pondělí 19:00–20:30",
    price: "od 1 400 Kč/kurz",
    color: "border-sport-orange/30 bg-sport-orange/5",
    accent: "text-sport-orange",
  },
  {
    emoji: "🏠",
    title: "Inline bruslení v hale",
    desc: "Inline bruslení v krytých halách — ideální pro zimní období nebo deštivé počasí. Výuka bez ohledu na počasí.",
    location: "PVA EXPO Praha, Letňany",
    schedule: "Neděle 10:00–12:00",
    price: "od 1 300 Kč/kurz",
    color: "border-sport-purple/30 bg-sport-purple/5",
    accent: "text-sport-purple",
  },
  {
    emoji: "🏄",
    title: "Paddleboard Zbraslav–Braník",
    desc: "Jednodenní výlet na paddleboardech po Vltavě z Braníku do Zbraslavi nebo zpět. Skvělý zážitek pro začátečníky i pokročilé.",
    location: "Vltava — Braník / Zbraslav",
    schedule: "Víkendy, letní sezóna",
    price: "od 900 Kč/výlet",
    color: "border-sport-blue/30 bg-sport-blue/5",
    accent: "text-sport-blue",
  },
];

export default function KurzyDospeleContent() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((c) => (
            <motion.div
              key={c.title}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className={`rounded-2xl border p-7 flex flex-col hover:shadow-lg transition-shadow ${c.color}`}
            >
              <div className="text-5xl mb-4">{c.emoji}</div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-nunito)" }}>{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{c.desc}</p>
              <div className="space-y-2 mb-5 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />{c.location}</div>
                <div className="flex items-start gap-2 text-muted-foreground"><Calendar className="w-4 h-4 mt-0.5 shrink-0" />{c.schedule}</div>
                <div className={`flex items-start gap-2 font-semibold ${c.accent}`}><CreditCard className="w-4 h-4 mt-0.5 shrink-0" />{c.price}</div>
              </div>
              <Link href="/kontakt" className={cn(buttonVariants({ size: "sm" }), "bg-primary hover:bg-primary-dark text-primary-foreground font-semibold w-full justify-center")}>
                Přihlásit se
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
