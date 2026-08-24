"use client";

import { useState } from "react";
import { Input, Textarea } from "./Field";
import { cn } from "@/lib/utils";

/*
  Textové pole s počítadlem znaků.

  Dřív měla pole `maxLength` — psaní se po dosažení limitu prostě zastavilo
  a nikde nebylo napsáno proč. Klient si toho všiml a právem si stěžoval.

  Teď limit nic neblokuje: píše se dál, jen počítadlo napřed zežloutne
  a po překročení zčervená. Vlastní kontrola zůstává na serveru, kde
  vrátí srozumitelnou hlášku — na tu se dá spolehnout i tehdy, když
  klient text vloží schránkou nebo mu vypadne JavaScript.

  Limity jsou kvůli vzhledu, ne kvůli databázi. Nadpis přes tři řádky
  rozbije rozvržení stránky, a proto se hlídá; odstavec se snese
  jakkoli dlouhý.
*/
type Spolocne = {
  max?: number;
  invalid?: boolean;
  viacriadkove?: boolean;
  rows?: number;
};

type Props = Spolocne &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "maxLength"> &
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "maxLength" | "rows">;

export function PoleSPocitadlom({
  max,
  invalid,
  viacriadkove,
  defaultValue,
  onChange,
  rows,
  ...props
}: Props) {
  const pociatocne = typeof defaultValue === "string" ? defaultValue.length : 0;
  const [dlzka, setDlzka] = useState(pociatocne);

  const zapis = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDlzka(e.target.value.length);
    // Případný vlastní onChange volajícího zůstane funkční.
    (onChange as ((ev: typeof e) => void) | undefined)?.(e);
  };

  const prekroceno = max !== undefined && dlzka > max;
  const blizko = max !== undefined && !prekroceno && dlzka > max * 0.9;

  return (
    <div>
      {viacriadkove ? (
        <Textarea
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          rows={rows ?? 4}
          defaultValue={defaultValue as string | undefined}
          invalid={invalid || prekroceno}
          onChange={zapis}
        />
      ) : (
        <Input
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          defaultValue={defaultValue as string | undefined}
          invalid={invalid || prekroceno}
          onChange={zapis}
        />
      )}

      {max !== undefined && (
        <p
          /*
            Počítadlo je jen doplňková informace. Čtečce obrazovky ho
            hlásíme zdvořile (`polite`), aby při každém napsaném písmenu
            neskákala do řeči.
          */
          aria-live="polite"
          className={cn(
            "mt-1 text-right text-[12px] tabular-nums",
            prekroceno
              ? "font-semibold text-cat-pink"
              : blizko
                ? "font-medium text-brand-yellow-ink"
                : "text-muted-foreground/70",
          )}
        >
          {prekroceno
            ? `O ${dlzka - max} znaků přes limit ${max}`
            : `${dlzka} / ${max}`}
        </p>
      )}
    </div>
  );
}
