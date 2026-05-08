"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOptions } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const events = [
  { emoji: "🛼", title: "Inline campy", desc: "Jednodenní intenzivní campy inline bruslení pro děti i dospělé. Plný den bruslení, her a zábavy.", price: "od 600 Kč/den", color: "bg-sport-blue/10 border-sport-blue/30" },
  { emoji: "🛴", title: "Freestyle koloběžky", desc: "Jednodenní kurz freestyle koloběžek — základní triky, bezpečná jízda a skvělá zábava pro děti.", price: "od 550 Kč/den", color: "bg-sport-orange/10 border-sport-orange/30" },
  { emoji: "🎿", title: "Lyžařské campy", desc: "Jednodenní lyžařské výjezdy a campy. Výuka na sjezdovkách s profesionálním instruktorem.", price: "od 1 200 Kč/den", color: "bg-sport-purple/10 border-sport-purple/30" },
  { emoji: "🛶", title: "Vodácký kroužek", desc: "Jednodenní vodácká akce na Vltavě — kanoistika, paddleboard a vodní hry. Pro děti i dospělé.", price: "od 700 Kč/den", color: "bg-sport-blue/10 border-sport-blue/30" },
  { emoji: "🏠", title: "Inline bruslení v hale PVA", desc: "Inline bruslení v krytém areálu PVA EXPO Praha. Bez ohledu na počasí, celý rok.", price: "od 500 Kč/den", color: "bg-primary/10 border-primary/30" },
  { emoji: "🎁", title: "Dárkové poukázky", desc: "Darujte zážitek — poukázka na libovolnou aktivitu. Ideální dárek pro narozeniny nebo vánoce.", price: "Dle výběru aktivity", color: "bg-sport-orange/10 border-sport-orange/30" },
  { emoji: "🏢", title: "Firemní akce", desc: "Sportovní teambuilding pro firmy — inline, paddleboard, cyklistika nebo vodácké akce. Zorganizujeme vše.", price: "Individuální nacenění", color: "bg-sport-purple/10 border-sport-purple/30" },
  { emoji: "🏫", title: "Pro školky a školy", desc: "Sportovní programy pro mateřské a základní školy. Přijedeme k vám nebo připravíme akci na místě.", price: "Skupinová cena", color: "bg-sport-blue/10 border-sport-blue/30" },
  { emoji: "🌙", title: "Noční jízdy", desc: "Večerní inline bruslení po Praze s osvětlením a dobrou partou. Nezapomenutelný zážitek.", price: "od 400 Kč/os.", color: "bg-primary/10 border-primary/30" },
  { emoji: "🎂", title: "Narozeninové oslavy", desc: "Uspořádáme sportovní narozeninovou oslavu pro vaše dítě — bruslení, hry a zábava pro celou partu.", price: "od 2 500 Kč/skupina", color: "bg-sport-orange/10 border-sport-orange/30" },
];

export default function JednodenníContent() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {events.map((e) => (
            <motion.div
              key={e.title}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className={`rounded-2xl border p-7 flex flex-col hover:shadow-lg transition-shadow ${e.color}`}
            >
              <div className="text-4xl mb-4">{e.emoji}</div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-nunito)" }}>{e.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{e.desc}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                <span className="text-sm font-bold text-primary">{e.price}</span>
                <Link href="/kontakt" className={cn(buttonVariants({ size: "sm" }), "bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-xs")}>
                  Poptejte
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
