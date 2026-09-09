"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, LayoutTemplate } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { naSlug } from "@/lib/slug";
import { vytvorStranku, type StavNovejStranky } from "../actions";

/*
  Formulář nové stránky.

  Adresa se skládá z názvu sama, jak klient píše — „Noční jízdy Praha"
  → nocni-jizdy-praha. Kdo do adresy sáhne ručně, tomu ji už nepřepisujeme;
  jinak by mu psaní názvu mazalo jeho vlastní úpravu.
*/
export function NovaStrankaForm({
  sablony,
}: {
  sablony: { kluc: string; nazov: string; popis: string; prefix: string }[];
}) {
  const [stav, formAction, pending] = useActionState<StavNovejStranky, FormData>(
    vytvorStranku,
    {},
  );
  const { show } = useToast();

  const [nazov, setNazov] = useState("");
  const [adresa, setAdresa] = useState("");
  const [adresaRucne, setAdresaRucne] = useState(false);
  const [sablona, setSablona] = useState(sablony[0]?.kluc ?? "");

  useEffect(() => {
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  const prefix = sablony.find((s) => s.kluc === sablona)?.prefix ?? "";

  return (
    <form action={formAction} className="space-y-6">
      <section className="rounded-[16px] border-[1.5px] border-foreground/12 bg-white">
        <header className="border-b-[1.5px] border-foreground/10 px-5 py-3.5">
          <h2 className="font-display text-[15.5px] font-semibold text-foreground">
            Šablona
          </h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Podle šablony se stránka vykreslí. Texty a karty vyplníte v dalším kroku.
          </p>
        </header>
        <div className="grid gap-3 p-5 sm:grid-cols-2">
          {sablony.map((s) => {
            const vybrana = s.kluc === sablona;
            return (
              <label
                key={s.kluc}
                className={`flex cursor-pointer gap-3 rounded-[14px] border-[1.5px] p-4 transition-all ${
                  vybrana
                    ? "border-foreground bg-brand-yellow/30"
                    : "border-foreground/15 hover:border-foreground/50"
                }`}
              >
                <input
                  type="radio"
                  name="sablona"
                  value={s.kluc}
                  checked={vybrana}
                  onChange={() => setSablona(s.kluc)}
                  className="sr-only"
                />
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-foreground bg-white">
                  <LayoutTemplate className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-[15px] font-semibold text-foreground">
                    {s.nazov}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">
                    {s.popis}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        {stav.chyby?.sablona && (
          <p className="px-5 pb-4 text-[12px] font-medium text-cat-pink">
            {stav.chyby.sablona}
          </p>
        )}
      </section>

      <section className="rounded-[16px] border-[1.5px] border-foreground/12 bg-white">
        <header className="border-b-[1.5px] border-foreground/10 px-5 py-3.5">
          <h2 className="font-display text-[15.5px] font-semibold text-foreground">
            Název a adresa
          </h2>
        </header>
        <div className="space-y-5 p-5">
          <Field
            label="Název stránky"
            htmlFor="nazov"
            required
            error={stav.chyby?.nazov}
            hint="Objeví se v nadpisu, v nabídce v hlavičce a na rozcestníku. Později jde změnit."
          >
            <Input
              id="nazov"
              name="nazov"
              value={nazov}
              autoFocus
              invalid={Boolean(stav.chyby?.nazov)}
              placeholder="Např. Noční jízdy Praha"
              onChange={(e) => {
                setNazov(e.target.value);
                if (!adresaRucne) setAdresa(naSlug(e.target.value));
              }}
            />
          </Field>

          <Field
            label="Adresa stránky"
            htmlFor="adresa"
            required
            error={stav.chyby?.adresa}
            hint="Skládá se z názvu sama. Po zveřejnění ji raději neměňte — přestaly by fungovat odkazy, které už někdo má."
          >
            <div className="flex items-stretch rounded-[10px] border-[1.5px] border-foreground/20 bg-white focus-within:border-foreground">
              <span className="flex items-center whitespace-nowrap border-r-[1.5px] border-foreground/12 px-3 text-[13px] text-muted-foreground">
                inlineskola.cz/{prefix}
              </span>
              <Input
                id="adresa"
                name="adresa"
                value={adresa}
                invalid={Boolean(stav.chyby?.adresa)}
                spellCheck={false}
                placeholder="nocni-jizdy-praha"
                className="border-0 bg-transparent focus:border-0"
                onChange={(e) => {
                  setAdresaRucne(true);
                  setAdresa(e.target.value);
                }}
              />
            </div>
          </Field>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" disabled={pending}>
          <Plus className="size-4" />
          {pending ? "Vytvářím…" : "Vytvořit stránku"}
        </Button>
        <p className="text-[13px] text-muted-foreground">
          Stránka vznikne skrytá. Na web se dostane, až ji publikujete.
        </p>
      </div>
    </form>
  );
}
