"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem, fadeUp, viewportOptions } from "@/lib/animations";

const courseTypes = [
  { value: "krouzky-deti", label: "Kroužky pro děti" },
  { value: "kurzy-dospeli", label: "Kurzy pro dospělé" },
  { value: "individualni", label: "Individuální výuka" },
  { value: "jednodenni", label: "Jednodenní akce" },
  { value: "tabory", label: "Příměstské tábory" },
  { value: "firmy", label: "Firemní akce" },
  { value: "jine", label: "Jiný dotaz" },
];

export default function KontaktContent() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="lg:col-span-2 space-y-6"
          >
            <motion.div variants={staggerItem}>
              <h2 className="text-2xl font-black mb-6" style={{ fontFamily: "var(--font-nunito)" }}>
                Kontaktní <span className="highlight-yellow">informace</span>
              </h2>
            </motion.div>

            {[
              {
                icon: Phone,
                label: "Telefon",
                value: "+420 123 456 789",
                href: "tel:+420123456789",
                color: "text-sport-blue",
                bg: "bg-sport-blue/10",
              },
              {
                icon: Mail,
                label: "E-mail",
                value: "info@inlineskola.cz",
                href: "mailto:info@inlineskola.cz",
                color: "text-sport-orange",
                bg: "bg-sport-orange/10",
              },
              {
                icon: MapPin,
                label: "Adresa",
                value: "Praha, Česká republika",
                href: null,
                color: "text-sport-purple",
                bg: "bg-sport-purple/10",
              },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                    <div className="font-semibold">{item.value}</div>
                  </div>
                </div>
              );
              return (
                <motion.div key={item.label} variants={staggerItem}>
                  {item.href ? (
                    <a href={item.href} className="block hover:opacity-80 transition-opacity">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}

            {/* Facebook */}
            <motion.div variants={staggerItem}>
              <a
                href="https://www.facebook.com/inlineskola.cz/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 hover:opacity-80 transition-opacity"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-primary" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">Facebook</div>
                  <div className="font-semibold">facebook.com/inlineskola.cz</div>
                </div>
              </a>
            </motion.div>

            {/* Map placeholder */}
            <motion.div variants={staggerItem}>
              <div className="rounded-2xl bg-card border border-border overflow-hidden h-48 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Praha, Česká republika</p>
                  <a
                    href="https://maps.google.com/?q=Praha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline mt-1 inline-block"
                  >
                    Otevřít v Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOptions}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-nunito)" }}>
                    Zpráva odeslána!
                  </h3>
                  <p className="text-muted-foreground">
                    Ozveme se vám co nejdříve, obvykle do 24 hodin.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-nunito)" }}>
                    Napište nám
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Vyplňte formulář a ozveme se vám co nejdříve.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                        Jméno a příjmení <span className="text-destructive">*</span>
                      </label>
                      <Input id="name" name="name" placeholder="Jan Novák" required className="rounded-xl" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                        Telefon
                      </label>
                      <Input id="phone" name="phone" type="tel" placeholder="+420 123 456 789" className="rounded-xl" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                      E-mail <span className="text-destructive">*</span>
                    </label>
                    <Input id="email" name="email" type="email" placeholder="jan@email.cz" required className="rounded-xl" />
                  </div>

                  <div>
                    <label htmlFor="type" className="block text-sm font-medium mb-1.5">
                      Typ kurzu / dotaz
                    </label>
                    <Select name="type">
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Vyberte typ kurzu..." />
                      </SelectTrigger>
                      <SelectContent>
                        {courseTypes.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                      Zpráva <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Napište nám váš dotaz, zájem o konkrétní kurz, termíny..."
                      required
                      rows={5}
                      className="rounded-xl resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full bg-primary hover:bg-primary-dark text-primary-foreground font-bold rounded-xl transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                    )}
                  >
                    {loading ? "Odesílám..." : "Odeslat zprávu"}
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    Odesláním souhlasíte se zpracováním osobních údajů dle GDPR.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
