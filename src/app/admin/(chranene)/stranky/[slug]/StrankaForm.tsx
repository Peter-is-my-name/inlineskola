"use client";

import { useActionState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input, Textarea } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import type { AdminStranka } from "@/lib/admin/stranky";
import { ulozStranku, type StavStranky } from "../actions";
import { odkazNaVideo } from "@/lib/youtube";

/*
  Formulár textov stránky.

  Odrážkové zoznamy sa píšu ako obyčajný text — jeden riadok, jedna
  odrážka. Je to pre klienta zrozumiteľnejšie než tlačidlá na pridávanie
  položiek a pri siedmich bodoch aj rýchlejšie.
*/
export function StrankaForm({ stranka }: { stranka: AdminStranka }) {
  const [stav, formAction, pending] = useActionState<StavStranky, FormData>(
    ulozStranku,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="slug" value={stranka.slug} />

      {stranka.sekcie.map((sekcia) => (
        <section
          key={sekcia.nadpis}
          className="rounded-[16px] border-[1.5px] border-foreground/12 bg-white"
        >
          <header className="border-b-[1.5px] border-foreground/10 px-5 py-3.5">
            <h2 className="font-display text-[15.5px] font-semibold text-foreground">
              {sekcia.nadpis}
            </h2>
            {sekcia.popis && (
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                {sekcia.popis}
              </p>
            )}
          </header>

          <div className="space-y-5 p-5">
            {sekcia.sloty.map((slot) => {
              const hodnota = stranka.hodnoty[slot.name];
              const chyba = stav.chyby?.[slot.name];

              if (slot.typ === "zoznam") {
                const riadky = Array.isArray(hodnota) ? hodnota.join("\n") : "";
                return (
                  <Field
                    key={slot.name}
                    label={slot.label}
                    htmlFor={slot.name}
                    error={chyba}
                    hint={slot.hint ?? "Každý bod napište na vlastní řádek."}
                  >
                    <Textarea
                      id={slot.name}
                      name={slot.name}
                      defaultValue={riadky}
                      invalid={Boolean(chyba)}
                      rows={Math.max(4, riadky.split("\n").length + 1)}
                    />
                  </Field>
                );
              }

              const text = typeof hodnota === "string" ? hodnota : "";

              if (slot.typ === "video") {
                return (
                  <Field
                    key={slot.name}
                    label={slot.label}
                    htmlFor={slot.name}
                    error={chyba}
                    hint={slot.hint}
                  >
                    <Input
                      id={slot.name}
                      name={slot.name}
                      type="url"
                      defaultValue={odkazNaVideo(text)}
                      invalid={Boolean(chyba)}
                      placeholder="https://www.youtube.com/watch?v=…"
                    />
                  </Field>
                );
              }

              return (
                <Field
                  key={slot.name}
                  label={slot.label}
                  htmlFor={slot.name}
                  error={chyba}
                  hint={slot.hint}
                >
                  {slot.typ === "odstavec" ? (
                    <Textarea
                      id={slot.name}
                      name={slot.name}
                      defaultValue={text}
                      invalid={Boolean(chyba)}
                      maxLength={slot.maxDlzka}
                      rows={4}
                    />
                  ) : (
                    <Input
                      id={slot.name}
                      name={slot.name}
                      defaultValue={text}
                      invalid={Boolean(chyba)}
                      maxLength={slot.maxDlzka}
                    />
                  )}
                </Field>
              );
            })}
          </div>
        </section>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" disabled={pending}>
          <Save className="size-4" />
          {pending ? "Ukládám…" : "Uložit koncept"}
        </Button>
        <p className="text-[13px] text-muted-foreground">
          Uložením se web nezmění — změny se projeví až po publikování.
        </p>
      </div>
    </form>
  );
}
