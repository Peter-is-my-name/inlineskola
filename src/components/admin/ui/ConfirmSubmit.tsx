"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle } from "lucide-react";
import { Button, type ButtonProps } from "./Button";

/*
  Potvrdenie pred nezvratnou akciou.

  Používa sa namiesto submit tlačidla vo formulári so server akciou —
  po potvrdení sa formulár odošle normálne, takže akcia funguje aj bez JS
  logiky navyše.

  Nepoužívam window.confirm: vyzerá ako systémové okno prehliadača a v takom
  produkte pôsobí lacno. Vlastný dialóg navyše vie vysvetliť dôsledok.
*/
type Props = {
  children: React.ReactNode;
  /** Nadpis dialógu — čo sa chystá stať. */
  nadpis: string;
  /** Vysvetlenie dôsledku, ideálne konkrétne. */
  popis: string;
  /** Text potvrdzovacieho tlačidla. */
  potvrdit: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  tonNebezpecny?: boolean;
  className?: string;
};

export function ConfirmSubmit({
  children,
  nadpis,
  popis,
  potvrdit,
  variant = "secondary",
  size = "sm",
  tonNebezpecny = false,
  className,
}: Props) {
  // Dialóg sa otvára až kliknutím, takže sa vždy portáluje na klientovi
  // a nepotrebuje kontrolu, či je komponent pripojený.
  const [otvorene, setOtvorene] = useState(false);
  const tlacidlo = useRef<HTMLButtonElement>(null);
  const potvrdenie = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!otvorene) return;
    potvrdenie.current?.focus();
    const naKlaves = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOtvorene(false);
    };
    document.addEventListener("keydown", naKlaves);
    return () => document.removeEventListener("keydown", naKlaves);
  }, [otvorene]);

  function zavriAVratFokus() {
    setOtvorene(false);
    tlacidlo.current?.focus();
  }

  function potvrd() {
    setOtvorene(false);
    // Odošle formulár, v ktorom je tlačidlo — server akcia sa vykoná ako inak.
    tlacidlo.current?.form?.requestSubmit();
  }

  return (
    <>
      <Button
        ref={tlacidlo}
        type="submit"
        variant={variant}
        size={size}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          setOtvorene(true);
        }}
      >
        {children}
      </Button>

      {otvorene &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="presentation"
            onClick={zavriAVratFokus}
          >
            <div className="absolute inset-0 bg-foreground/45 backdrop-blur-[2px]" />
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="potvrdenie-nadpis"
              aria-describedby="potvrdenie-popis"
              className="relative w-full max-w-[420px] rounded-[16px] border-[1.5px] border-foreground bg-white p-6 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]"
              onClick={(e) => e.stopPropagation()}
            >
              <span
                className={[
                  "mb-4 inline-flex size-11 items-center justify-center rounded-[12px] border-[1.5px] border-foreground",
                  tonNebezpecny ? "bg-[#F5C7C0]" : "bg-brand-yellow",
                ].join(" ")}
              >
                <AlertTriangle className="size-5 text-foreground" />
              </span>

              <h2
                id="potvrdenie-nadpis"
                className="font-display text-[19px] font-semibold text-foreground"
              >
                {nadpis}
              </h2>
              <p
                id="potvrdenie-popis"
                className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground"
              >
                {popis}
              </p>

              <div className="mt-6 flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={zavriAVratFokus}
                >
                  Zpět
                </Button>
                <Button
                  ref={potvrdenie}
                  type="button"
                  variant={tonNebezpecny ? "danger" : "primary"}
                  size="sm"
                  onClick={potvrd}
                >
                  {potvrdit}
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
