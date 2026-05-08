"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, CreditCard, Clock } from "lucide-react";
import { staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const camps = [
  {
    emoji: "🛼",
    title: "Inline bruslení tábory",
    desc: "Celý den inline bruslení, hry a sport. Učíme techniku, brzdění, jízdu v terénu i malé triky. Velká zábava zaručena!",
    location: "Praha — různé lokality",
    dates: "Červen – Srpen 2026",
    price: "od 2 800 Kč/týden",
    age: "6–15 let",
    color: "border-sport-blue/30 bg-sport-blue/5",
  },
  {
    emoji: "🚴",
    title: "Cyklo tábory",
    desc: "Výlety na kolech po Praze a okolí, technický trénink a dobrodružné trasy. Děti se naučí bezpečně jezdit v provozu i v přírodě.",
    location: "Praha a okolí",
    dates: "Červen – Srpen 2026",
    price: "od 2 600 Kč/týden",
    age: "7–15 let",
    color: "border-sport-orange/30 bg-sport-orange/5",
  },
  {
    emoji: "🛶",
    title: "Vodácké tábory",
    desc: "Kanoistika a paddleboard na Vltavě. Hry na vodě, výlety a skvělá parta. Děti se naučí ovládat loď a paddleboard.",
    location: "Vltava, Praha — Braník/Zbraslav",
    dates: "Červenec – Srpen 2026",
    price: "od 3 000 Kč/týden",
    age: "8–15 let",
    color: "border-sport-blue/30 bg-sport-blue/5",
  },
  {
    emoji: "🛴",
    title: "Freestyle koloběžky a longboardy",
    desc: "Tabor freestyle koloběžek a longboardů — naučíme základy i pokročilé triky v bezpečném prostředí.",
    location: "Praha — skateparky",
    dates: "Červen – Srpen 2026",
    price: "od 2 500 Kč/týden",
    age: "6–14 let",
    color: "border-sport-orange/30 bg-sport-orange/5",
  },
  {
    emoji: "🏅",
    title: "Multisport letní",
    desc: "Každý den jiný sport — bruslení, kolo, paddleboard, fotbal, volejbal a další. Ideální pro děti, které chtějí zkoušet vše.",
    location: "Praha — různé sportoviště",
    dates: "Červen – Srpen 2026",
    price: "od 2 900 Kč/týden",
    age: "6–15 let",
    color: "border-primary/30 bg-primary/5",
  },
  {
    emoji: "🏕️",
    title: "Pobytové tábory",
    desc: "Vícedenní pobytové tábory mimo město. Sport, příroda, nová přátelství a nezapomenutelné zážitky.",
    location: "Mimo Praha — upřesníme",
    dates: "Červenec – Srpen 2026",
    price: "od 5 500 Kč/týden",
    age: "8–15 let",
    color: "border-sport-purple/30 bg-sport-purple/5",
  },
  {
    emoji: "🧗",
    title: "Lezení",
    desc: "Tábor lezení na umělých stěnách i v přírodě. Děti se naučí základy lezení, jištění a spolupráce.",
    location: "Lezecká centra Praha",
    dates: "Červen – Srpen 2026",
    price: "od 2 700 Kč/týden",
    age: "7–15 let",
    color: "border-sport-orange/30 bg-sport-orange/5",
  },
  {
    emoji: "🍂",
    title: "Podzimní prázdniny",
    desc: "Příměstský tábor během podzimních prázdnin — sport, hry a zábava pro děti. Ideální hlídání s přidanou hodnotou.",
    location: "Praha — různé lokality",
    dates: "Říjen 2026",
    price: "od 1 500 Kč/týden",
    age: "5–15 let",
    color: "border-primary/30 bg-primary/5",
  },
];

export default function TaboryContent() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          className="bg-primary/10 border border-primary/30 rounded-2xl p-6 mb-10 flex flex-wrap gap-4 items-center"
        >
          <div className="text-3xl">📋</div>
          <div>
            <div className="font-bold mb-1">Jak se přihlásit?</div>
            <p className="text-sm text-muted-foreground">Vyberte tábor, klikněte na přihlásit a vyplňte kontaktní formulář. Ozveme se vám do 24 hodin s potvrzením a platebními informacemi.</p>
          </div>
        </motion.div>

        {/* Camps grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {camps.map((c) => (
            <motion.div
              key={c.title}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className={`rounded-2xl border p-6 flex flex-col hover:shadow-lg transition-shadow ${c.color}`}
            >
              <div className="text-4xl mb-3">{c.emoji}</div>
              <h3 className="text-base font-bold mb-2" style={{ fontFamily: "var(--font-nunito)" }}>{c.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{c.desc}</p>
              <div className="space-y-1.5 mb-4 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground"><MapPin className="w-3 h-3 shrink-0" />{c.location}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="w-3 h-3 shrink-0" />{c.dates}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="w-3 h-3 shrink-0" />Věk: {c.age}</div>
                <div className="flex items-center gap-1.5 font-bold text-primary"><CreditCard className="w-3 h-3 shrink-0" />{c.price}</div>
              </div>
              <Link href="/kontakt" className={cn(buttonVariants({ size: "sm" }), "bg-primary hover:bg-primary-dark text-primary-foreground font-semibold w-full justify-center text-xs")}>
                Přihlásit se
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
