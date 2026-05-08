"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, CreditCard } from "lucide-react";
import { staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const clubs = [
  {
    emoji: "🛼",
    title: "Inline bruslení kroužky",
    desc: "Pravidelné týdenní kroužky inline bruslení pro děti. Výuka základů, bezpečného zabrzdění a jízdy v terénu. Pro začátečníky i pokročilé.",
    location: "Praha 6, Praha 5, Praha 4",
    time: "Středa / Pátek 15:00–17:00",
    price: "od 2 500 Kč/semestr",
    color: "border-sport-blue/30 bg-sport-blue/5",
    accent: "text-sport-blue",
  },
  {
    emoji: "🛴",
    title: "Freestyle koloběžky",
    desc: "Kroužek freestyle koloběžek — naučíme děti základní triky, bezpečnou jízdu a kreativní pohyb na koloběžce.",
    location: "Praha 6, Letná",
    time: "Úterý 15:30–17:00",
    price: "od 2 200 Kč/semestr",
    color: "border-sport-orange/30 bg-sport-orange/5",
    accent: "text-sport-orange",
  },
  {
    emoji: "⛸️",
    title: "Lední bruslení kroužky",
    desc: "Kroužky ledního bruslení na zimních stadionech v Praze. Výuka správné techniky, jízdy pozpátku a základních pohybů.",
    location: "Štefánikova aréna, Opatov, Letňany",
    time: "Sobota 9:00–10:30",
    price: "od 2 800 Kč/semestr",
    color: "border-primary/30 bg-primary/5",
    accent: "text-primary",
  },
  {
    emoji: "🎿",
    title: "Lyžování",
    desc: "Příprava na lyžařský výcvik a zdokonalení lyžařských dovedností. Výuka v bezpečném prostředí.",
    location: "Harrachov, Krkonoše",
    time: "Víkendy v zimní sezóně",
    price: "od 1 500 Kč/den",
    color: "border-sport-blue/30 bg-sport-blue/5",
    accent: "text-sport-blue",
  },
  {
    emoji: "🚴",
    title: "Cyklistika",
    desc: "Bezpečná jízda na kole, základy cyklistiky v terénu i na silnici. Pro děti od 5 let.",
    location: "Praha — parky a cyklostezky",
    time: "Sobota 10:00–12:00",
    price: "od 1 800 Kč/semestr",
    color: "border-sport-orange/30 bg-sport-orange/5",
    accent: "text-sport-orange",
  },
  {
    emoji: "🛶",
    title: "Vodácké sporty",
    desc: "Základy kanoistiky a vodáckých dovedností. Bezpečně na vodě — výuka pro děti od 6 let.",
    location: "Vltava, Praha",
    time: "Letní sezóna",
    price: "od 2 000 Kč/semestr",
    color: "border-sport-purple/30 bg-sport-purple/5",
    accent: "text-sport-purple",
  },
  {
    emoji: "🏄",
    title: "Paddleboard pro školy",
    desc: "Program pro základní školy — výuka paddleboardu pro třídy a školní skupiny na Vltavě.",
    location: "Vltava — Zbraslav / Braník",
    time: "Po domluvě",
    price: "Skupinová cena — poptejte",
    color: "border-primary/30 bg-primary/5",
    accent: "text-primary",
  },
];

export default function KrouzkyContent() {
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
          {clubs.map((club) => (
            <motion.div
              key={club.title}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className={`rounded-2xl border p-7 flex flex-col hover:shadow-lg transition-shadow ${club.color}`}
            >
              <div className="text-5xl mb-4">{club.emoji}</div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-nunito)" }}>
                {club.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{club.desc}</p>
              <div className="space-y-2 mb-5 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  {club.location}
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                  {club.time}
                </div>
                <div className={`flex items-start gap-2 font-semibold ${club.accent}`}>
                  <CreditCard className="w-4 h-4 mt-0.5 shrink-0" />
                  {club.price}
                </div>
              </div>
              <Link
                href="/kontakt"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "bg-primary hover:bg-primary-dark text-primary-foreground font-semibold w-full justify-center"
                )}
              >
                Přihlásit se
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
