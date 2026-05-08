"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeUp, viewportOptions } from "@/lib/animations";

const teamMembers = [
  { name: "Jan Novák", role: "Hlavní instruktor inline bruslení", emoji: "🛼" },
  { name: "Petra Kovářová", role: "Instruktorka ledního bruslení", emoji: "⛸️" },
  { name: "Tomáš Beneš", role: "Instruktor cyklistiky a MTB", emoji: "🚴" },
  { name: "Lucie Marková", role: "Instruktorka paddleboardu", emoji: "🏄" },
  { name: "Martin Dvořák", role: "Instruktor lyžování a snowboardu", emoji: "🎿" },
  { name: "Klára Procházková", role: "Koordinátorka táborů", emoji: "🏕️" },
];

const sponsors = [
  "Praha 6", "Sportovní Praha", "Czech Inline", "Surf Spot", "Rock Point", "Štefánikova aréna",
];

export default function OrganizaceContent() {
  return (
    <div className="py-16 lg:py-24">
      {/* Story section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOptions}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-6" style={{ fontFamily: "var(--font-nunito)" }}>
              Náš příběh od <span className="highlight-yellow">roku 2012</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Sportovní projekt Inlineškola.cz vznikl v roce 2012 s jednoduchou myšlenkou — naučit co nejvíce lidí bruslení a předat jim radost z pohybu.</p>
              <p>Během let jsme rozšířili nabídku o lední bruslení, cyklistiku, paddleboarding, lyžování, longboardy a freestyle koloběžky. Každý rok pořádáme desítky kurzů, kroužků a příměstských táborů.</p>
              <p>Naší filozofií je profesionální výuka v přátelském prostředí. Instruktoři jsou nejen skvělí sportovci, ale také pedagogové se srdcem pro věc.</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOptions}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { emoji: "🏆", value: "500+", label: "Kurzů" },
              { emoji: "👨‍🏫", value: "10+", label: "Instruktorů" },
              { emoji: "📍", value: "15+", label: "Lokalit v Praze" },
              { emoji: "🎯", value: "12", label: "Let zkušeností" },
            ].map((s) => (
              <div key={s.label} className="bg-card rounded-2xl p-6 border border-border text-center">
                <div className="text-3xl mb-2">{s.emoji}</div>
                <div className="text-2xl font-black text-primary" style={{ fontFamily: "var(--font-nunito)" }}>{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section id="tym" className="bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOptions}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-3" style={{ fontFamily: "var(--font-nunito)" }}>
              Náš <span className="highlight-yellow">tým</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Poznejte lidi, kteří dělají Inlineškolu výjimečnou.</p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5"
          >
            {teamMembers.map((m) => (
              <motion.div
                key={m.name}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="bg-background rounded-2xl p-5 border border-border text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{m.emoji}</div>
                <div className="font-bold text-sm mb-1" style={{ fontFamily: "var(--font-nunito)" }}>{m.name}</div>
                <div className="text-xs text-muted-foreground leading-snug">{m.role}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-black mb-3" style={{ fontFamily: "var(--font-nunito)" }}>
            Podporují nás
          </h2>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="flex flex-wrap justify-center gap-4"
        >
          {sponsors.map((s) => (
            <motion.div
              key={s}
              variants={staggerItem}
              className="bg-card border border-border rounded-xl px-6 py-3 text-sm font-semibold text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
            >
              {s}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Join us */}
      <section className="bg-card py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOptions}
          >
            <div className="text-5xl mb-4">🤝</div>
            <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "var(--font-nunito)" }}>
              Připoj se k nám
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Hledáme nadšené instruktory a spolupracovníky. Pokud milujete sport a práci s lidmi, ozvěte se nám!
            </p>
            <a
              href="mailto:info@inlineskola.cz"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-4 rounded-xl hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg"
            >
              Napište nám
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
