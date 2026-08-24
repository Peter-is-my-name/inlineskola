"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { odesliKontakt, type StavKontaktu } from "@/app/actions/kontakt";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import Link from "next/link";


interface ContactFormSectionProps {
  /** Hide the heading + intro when embedded inside /kontakt page that already shows them. */
  compact?: boolean;
  /*
    Texty přicházejí zvenčí, protože tahle sekce je klientská (animace) a
    načíst si je z databáze sama nemůže. Výchozí hodnoty odpovídají tomu,
    co bylo v komponentě napevno.
  */
  formHeading?: string;
  formNote?: string;
  /** Odkud zpráva přišla — pomůže rozlišit poptávky z úvodní stránky. */
  zdroj?: string;
}

export default function ContactFormSection({
  compact = false,
  formHeading = "Máte dotazy? Kontaktujte nás!",
  formNote = "Chcete se dozvědět více o našich službách? Kontaktujte nás a zjistěte, jak vám naše služby mohou pomoci.",
  zdroj = "/kontakt",
}: ContactFormSectionProps) {
  const reduce = useReducedMotion();
  const [stav, formAction, odesila] = useActionState<StavKontaktu, FormData>(
    odesliKontakt,
    {},
  );
  const formular = useRef<HTMLFormElement>(null);

  // Po úspěšném odeslání vyprázdnit pole — jinak to vypadá, že se nic nestalo
  useEffect(() => {
    if (stav.ok) formular.current?.reset();
  }, [stav.ok]);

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
              {formHeading}
            </h3>
            <p className="mt-4 max-w-md text-[15px] text-foreground/75 leading-relaxed">
              {formNote}
            </p>

            <ul className="mt-6 space-y-1 text-sm text-foreground/80">
              <li><strong className="font-semibold text-foreground">E-mail:</strong> info@inlineskola.cz</li>
              <li><strong className="font-semibold text-foreground">Telefon:</strong> 724 92 92 69 · 775 55 25 57</li>
            </ul>
          </div>

          <form
            ref={formular}
            action={formAction}
            className="relative grid grid-cols-2 gap-3 sm:gap-4 mt-8 lg:mt-0"
          >
            <input type="hidden" name="zdroj" value={zdroj} />
            <Field id="jmeno" label="Jméno" required chyba={stav.chyby?.jmeno} />
            <Field
              id="prijmeni"
              label="Příjmení"
              required
              chyba={stav.chyby?.prijmeni}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              required
              chyba={stav.chyby?.email}
            />
            <Field
              id="telefon"
              label="Telefon"
              type="tel"
              chyba={stav.chyby?.telefon}
            />
            <div className="col-span-2">
              <label htmlFor="zprava" className="sr-only">Zpráva</label>
              <textarea
                id="zprava"
                name="zprava"
                rows={5}
                required
                placeholder="Zpráva"
                aria-invalid={stav.chyby?.zprava ? true : undefined}
                aria-describedby={stav.chyby?.zprava ? "zprava-chyba" : undefined}
                className="w-full rounded-[18px] bg-background px-4 py-3 text-foreground placeholder:text-foreground/55 outline-none ring-1 ring-foreground/15 focus:ring-2 focus:ring-brand-yellow"
              />
              {stav.chyby?.zprava && (
                <p id="zprava-chyba" className="mt-1.5 text-xs font-medium text-cat-pink">
                  {stav.chyby.zprava}
                </p>
              )}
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
                Souhlasím se{" "}
                <Link
                  href="/zasady-ochrany-osobnich-udaju"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  zpracováním osobních údajů
                </Link>
                .
              </label>
            </div>
            {stav.chyby?.souhlas && (
              <p className="col-span-2 -mt-1 text-xs font-medium text-cat-pink">
                {stav.chyby.souhlas}
              </p>
            )}
            <div className="col-span-2 flex items-center justify-between gap-4 mt-2">
              <button
                type="submit"
                disabled={odesila}
                className="inline-flex items-center justify-center rounded-[10px] bg-foreground text-background font-semibold px-8 py-3.5 text-base disabled:opacity-60 hover:scale-[1.03] hover:brightness-110 transition-all duration-200"
              >
                {odesila ? "Odesílám…" : "Odeslat"}
              </button>
              <span aria-live="polite" className="text-sm">
                {stav.ok && (
                  <span className="font-semibold text-cta-green-dark">
                    Zpráva odeslána, brzy se ozveme.
                  </span>
                )}
                {stav.error && (
                  <span className="font-semibold text-cat-pink">{stav.error}</span>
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
  chyba,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  chyba?: string;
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
        aria-invalid={chyba ? true : undefined}
        aria-describedby={chyba ? `${id}-chyba` : undefined}
        className={`w-full rounded-pill bg-background px-5 py-3 text-foreground placeholder:text-foreground/55 outline-none ring-1 focus:ring-2 focus:ring-brand-yellow ${
          chyba ? "ring-cat-pink" : "ring-foreground/15"
        }`}
      />
      {chyba && (
        <p id={`${id}-chyba`} className="mt-1.5 text-xs font-medium text-cat-pink">
          {chyba}
        </p>
      )}
    </div>
  );
}
