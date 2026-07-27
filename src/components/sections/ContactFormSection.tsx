"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";


interface ContactFormSectionProps {
  /** Hide the heading + intro when embedded inside /kontakt page that already shows them. */
  compact?: boolean;
}

export default function ContactFormSection({ compact = false }: ContactFormSectionProps) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "submitting" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    try {
      // Placeholder for server action. Replace with your real handler.
      await new Promise((r) => setTimeout(r, 600));
      setStatus("ok");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("err");
    }
  }

  return (
    <section
      id="kontakt-form"
      aria-labelledby="kontakt-form-heading"
      className="relative pt-10 pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {!compact && (
          <header className="text-center max-w-4xl mx-auto">
            <SectionPill tone="green" icon={<Mail className="h-3.5 w-3.5" />}>Kontaktní formulář</SectionPill>
            <HighlightedHeading as="h2" size="section" id="kontakt-form-heading" className="mt-5">
              Můžete nám nechat zprávu a my se vám ozveme zpět.
            </HighlightedHeading>
          </header>
        )}

        <div className="relative mt-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative grid gap-0 lg:gap-12 lg:grid-cols-2 rounded-[28px] border-[1.5px] border-foreground/90 p-6 sm:p-10 lg:p-12 overflow-hidden"
          style={{ backgroundColor: "#BACBEE" }}
        >
          {/* Contact form character — centered behind the form (Figma) */}
          <Image
            src="/illustrations/character-contact-form.svg"
            alt=""
            width={280}
            height={320}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[100%] w-auto opacity-40"
            style={{ filter: "invert(52%) sepia(18%) saturate(748%) hue-rotate(182deg) brightness(88%) contrast(85%)" }}
          />

          <div className="relative">
            <h3 className="font-display font-semibold text-[28px] sm:text-[34px] tracking-tight text-foreground max-w-md leading-[1.1]">
              Máte dotazy? Kontaktujte nás!
            </h3>
            <p className="mt-4 max-w-md text-[15px] text-foreground/75 leading-relaxed">
              Chcete se dozvědět více o našich službách? Kontaktujte nás a zjistěte,
              jak vám naše služby mohou pomoci.
            </p>

            <ul className="mt-6 space-y-1 text-sm text-foreground/80">
              <li><strong className="font-semibold text-foreground">E-mail:</strong> info@inlineskola.cz</li>
              <li><strong className="font-semibold text-foreground">Telefon:</strong> 724 92 92 69 · 775 55 25 57</li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="relative grid grid-cols-2 gap-3 sm:gap-4 mt-8 lg:mt-0">
            <Field id="jmeno" label="Jméno" required />
            <Field id="prijmeni" label="Příjmení" required />
            <Field id="email" label="Email" type="email" required />
            <Field id="telefon" label="Telefon" type="tel" />
            <div className="col-span-2">
              <label htmlFor="zprava" className="sr-only">Zpráva</label>
              <textarea
                id="zprava"
                name="zprava"
                rows={5}
                required
                placeholder="Zpráva"
                className="w-full rounded-[18px] bg-background px-4 py-3 text-foreground placeholder:text-foreground/55 outline-none ring-1 ring-foreground/15 focus:ring-2 focus:ring-brand-yellow"
              />
            </div>
            <div className="col-span-2 flex items-center gap-2 text-xs text-foreground/70">
              <input
                id="souhlas"
                name="souhlas"
                type="checkbox"
                required
                className="size-4 accent-brand-yellow"
              />
              <label htmlFor="souhlas">
                Souhlasím se zpracováním osobních údajů.
              </label>
            </div>
            <div className="col-span-2 flex items-center justify-between gap-4 mt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center rounded-[10px] bg-foreground text-background font-semibold px-8 py-3.5 text-base disabled:opacity-60 hover:scale-[1.03] hover:brightness-110 transition-all duration-200"
              >
                {status === "submitting" ? "Odesílám…" : "Odeslat"}
              </button>
              <span aria-live="polite" className="text-sm">
                {status === "ok" && (
                  <span className="text-cat-mint font-semibold">Zpráva odeslána, brzy se ozveme.</span>
                )}
                {status === "err" && (
                  <span className="text-cat-pink font-semibold">Něco se pokazilo, zkuste to znovu.</span>
                )}
              </span>
            </div>
          </form>
        </motion.div>

          {/* Blue character — outside bottom-right of form (Figma) */}
          <Image
            src="/illustrations/fullfilled-blue-character.svg"
            alt=""
            width={200}
            height={280}
            aria-hidden
            className="pointer-events-none hidden md:block absolute -bottom-24 -right-16 lg:-right-20 h-[260px] lg:h-[320px] w-auto"
          />
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="col-span-2 sm:col-span-1">
      <label htmlFor={id} className="sr-only">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={label}
        className="w-full rounded-pill bg-background px-5 py-3 text-foreground placeholder:text-foreground/55 outline-none ring-1 ring-foreground/15 focus:ring-2 focus:ring-brand-yellow"
      />
    </div>
  );
}
