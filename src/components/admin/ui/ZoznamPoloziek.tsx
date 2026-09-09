"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, Trash2, ChevronDown, Save } from "lucide-react";
import { usePretahovanie, Rukovat } from "./pretahovanie";
import { Button } from "./Button";
import { Field, Input } from "./Field";
import { ConfirmSubmit } from "./ConfirmSubmit";
import { StatusBadge } from "./Panel";
import { useToast } from "./Toast";
import {
  SPECIFIKACIE,
  type EditovatelnyZoznam,
} from "@/lib/admin/specifikacie";
import { cn } from "@/lib/utils";
import { PoleSPocitadlom } from "./PoleSPocitadlom";

/*
  Editovateľný zoznam.

  Jeden komponent obsluhuje program tábora, ceny, reference, alba aj
  lokality. Čo sa dá vyplniť, hovorí `SPECIFIKACIE` — vďaka tomu vyzerajú
  všetky zoznamy rovnako a nová sekcia je otázka pár riadkov.

  Riadky sú zbalené: klient vidí prehľad a rozbalí len to, čo mení.
*/
export type PolozkaZoznamu = {
  id: string;
  hodnoty: Record<string, string | null>;
  maKoncept: boolean;
  isPublished: boolean;
};

export type StavPolozky = {
  ok?: boolean;
  error?: string;
  chyby?: Record<string, string>;
};

type Props = {
  zoznam: EditovatelnyZoznam;
  polozky: PolozkaZoznamu[];
  /** Uloží zmeny položky do konceptu. */
  ulozAkcia: (prev: StavPolozky, formData: FormData) => Promise<StavPolozky>;
  /** Pridá novú položku. */
  pridajAkcia: (formData: FormData) => Promise<void>;
  /** Zmaže položku. */
  zmazAkcia: (formData: FormData) => Promise<void>;
  /** Skryté polia, ktoré potrebujú akcie (napr. rodičovské id). */
  skryte?: Record<string, string>;
  /*
    Jak se položce říká v tlačítku „Přidat …". Karty a kroky sdílejí
    jeden seznam, ale v panelu kroků má stát „Přidat krok", ne „kartu".
  */
  jednotne?: string;
  prazdneHlasenie?: string;
  /*
    Doplnok nad polia rozbalenej položky, podľa jej id — napríklad výber
    obrázka. Je mimo formulára, pretože obrázok sa ukladá samostatne a
    nemá čakať na tlačidlo „Uložit koncept“.

    Je to mapa hotových prvkov, nie funkcia: serverový komponent nesmie
    odovzdať klientskému funkciu, ale prvky odovzdať vie.
  */
  doplnky?: Record<string, React.ReactNode>;
  /** Uloží nové pořadí. Bez toho se položky přetahovat nedají. */
  poradieAkcia?: (zoznam: string, poradie: string[]) => Promise<unknown>;
};

export function ZoznamPoloziek({
  zoznam,
  polozky,
  ulozAkcia,
  pridajAkcia,
  zmazAkcia,
  skryte = {},
  jednotne,
  prazdneHlasenie,
  doplnky,
  poradieAkcia,
}: Props) {
  const spec = SPECIFIKACIE[zoznam];
  const podlaId = new Map(polozky.map((p) => [p.id, p]));

  const { poradie, tahane, kontajner, rukovat, handlery } = usePretahovanie(
    polozky.map((p) => p.id),
    (nove) => void poradieAkcia?.(zoznam, nove),
  );

  const zoradene = poradieAkcia
    ? poradie.map((id) => podlaId.get(id)).filter((p) => p !== undefined)
    : polozky;

  return (
    <div
      className="space-y-2"
      ref={kontajner}
      {...(poradieAkcia ? handlery : {})}
    >
      {polozky.length === 0 && (
        <p className="rounded-[12px] border-[1.5px] border-dashed border-foreground/20 px-4 py-6 text-center text-[13.5px] text-muted-foreground">
          {prazdneHlasenie ??
            `Zatím tu nic není. Přidejte ${jednotne ?? spec.jednotne}.`}
        </p>
      )}

      {zoradene.map((p) => (
        <Riadok
          key={p.id}
          zoznam={zoznam}
          polozka={p}
          ulozAkcia={ulozAkcia}
          zmazAkcia={zmazAkcia}
          skryte={skryte}
          doplnok={doplnky?.[p.id]}
          rukovat={poradieAkcia ? rukovat : undefined}
          tahane={tahane === p.id}
        />
      ))}

      <form action={pridajAkcia} className="pt-1">
        {Object.entries(skryte).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        <input type="hidden" name="zoznam" value={zoznam} />
        <Button type="submit" variant="secondary" size="sm">
          <Plus className="size-3.5" />
          Přidat {jednotne ?? spec.jednotne}
        </Button>
      </form>
    </div>
  );
}

function Riadok({
  zoznam,
  polozka,
  ulozAkcia,
  zmazAkcia,
  skryte,
  doplnok,
  rukovat,
  tahane = false,
}: {
  zoznam: EditovatelnyZoznam;
  polozka: PolozkaZoznamu;
  ulozAkcia: Props["ulozAkcia"];
  zmazAkcia: Props["zmazAkcia"];
  skryte: Record<string, string>;
  doplnok?: React.ReactNode;
  rukovat?: ReturnType<typeof usePretahovanie>["rukovat"];
  tahane?: boolean;
}) {
  const [otvorene, setOtvorene] = useState(false);
  const spec = SPECIFIKACIE[zoznam];
  const nadpis = polozka.hodnoty[spec.nadpis] || "(bez názvu)";
  const podnadpis = spec.podnadpis ? polozka.hodnoty[spec.podnadpis] : null;

  return (
    <div
      data-polozka={polozka.id}
      className={cn(
        "overflow-hidden rounded-[12px] border-[1.5px] transition-shadow",
        tahane
          ? "border-foreground shadow-[0_14px_28px_-14px_rgba(0,0,0,0.45)]"
          : "border-foreground/12",
      )}
    >
      <div className="flex items-center gap-1.5 bg-background pl-2.5 transition-colors hover:bg-nav-hover-pill/50">
        {rukovat && (
          <Rukovat nazov={nadpis} aktivne={tahane} {...rukovat(polozka.id)} />
        )}
        <button
          type="button"
          onClick={() => setOtvorene((o) => !o)}
          aria-expanded={otvorene}
          /*
            min-w-0 je nutné: bez něj se položka flexboxu nezmenší pod
            šířku svého textu, dlouhý popis vyteče z panelu a vytlačí
            šipku na rozbalení mimo řádek.
          */
          className="flex min-w-0 flex-1 items-center gap-3 py-3 pr-3.5 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-[14px] font-semibold text-foreground">
                {nadpis}
              </span>
              {polozka.maKoncept && <StatusBadge status="draft" />}
              {!polozka.isPublished && (
                <span className="rounded-[8px] border-[1.5px] border-foreground/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  Nezveřejněno
                </span>
              )}
            </span>
            {podnadpis && (
              <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">
                {podnadpis}
              </span>
            )}
          </span>
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-foreground/40 transition-transform",
              otvorene && "rotate-180",
            )}
          />
        </button>
      </div>

      {otvorene && (
        <div className="border-t-[1.5px] border-foreground/10 bg-white p-4">
          {doplnok}
          <FormaPolozky
            zoznam={zoznam}
            polozka={polozka}
            ulozAkcia={ulozAkcia}
            zmazAkcia={zmazAkcia}
            skryte={skryte}
            nadpis={nadpis}
          />
        </div>
      )}
    </div>
  );
}

function FormaPolozky({
  zoznam,
  polozka,
  ulozAkcia,
  zmazAkcia,
  skryte,
  nadpis,
}: {
  zoznam: EditovatelnyZoznam;
  polozka: PolozkaZoznamu;
  ulozAkcia: Props["ulozAkcia"];
  zmazAkcia: Props["zmazAkcia"];
  skryte: Record<string, string>;
  nadpis: string;
}) {
  const [stav, formAction, pending] = useActionState<StavPolozky, FormData>(
    ulozAkcia,
    {},
  );
  const { show } = useToast();
  const spec = SPECIFIKACIE[zoznam];

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  const formId = `forma-${polozka.id}`;

  return (
    <>
      <form action={formAction} id={formId} className="space-y-4">
        <input type="hidden" name="id" value={polozka.id} />
        <input type="hidden" name="zoznam" value={zoznam} />
        {Object.entries(skryte).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        <div className="grid gap-4 sm:grid-cols-2">
          {spec.polia.map((pole) => {
            const id = `${pole.name}-${polozka.id}`;
            const hodnota = polozka.hodnoty[pole.name] ?? "";
            const chyba = stav.chyby?.[pole.name];

            return (
              <Field
                key={pole.name}
                label={pole.label}
                htmlFor={id}
                required={pole.povinne}
                error={chyba}
                hint={pole.hint}
                className={pole.cezCeluSirku ? "sm:col-span-2" : undefined}
              >
                {pole.typ === "textarea" ? (
                  <PoleSPocitadlom
                    id={id}
                    name={pole.name}
                    defaultValue={hodnota}
                    invalid={Boolean(chyba)}
                    max={pole.maxDlzka}
                    placeholder={pole.placeholder}
                    rows={6}
                    viacriadkove
                  />
                ) : pole.typ === "slug" ? (
                  /*
                    U adresy ukazujeme i začátek, který se nepíše. Bez něj
                    není z pole poznat, že jde o adresu na webu.
                  */
                  <div className="flex items-stretch rounded-[10px] border-[1.5px] border-foreground/20 bg-white focus-within:border-foreground">
                    <span className="flex items-center border-r-[1.5px] border-foreground/12 px-3 text-[13px] text-muted-foreground">
                      inlineskola.cz/
                    </span>
                    <Input
                      id={id}
                      name={pole.name}
                      defaultValue={hodnota}
                      invalid={Boolean(chyba)}
                      maxLength={pole.maxDlzka}
                      placeholder={pole.placeholder}
                      spellCheck={false}
                      className="border-0 bg-transparent focus:border-0"
                    />
                  </div>
                ) : (
                  <PoleSPocitadlom
                    id={id}
                    name={pole.name}
                    type={pole.typ === "url" ? "url" : "text"}
                    defaultValue={hodnota}
                    invalid={Boolean(chyba)}
                    max={pole.maxDlzka}
                    placeholder={pole.placeholder}
                    className={
                      pole.typ === "emoji" ? "max-w-[110px]" : undefined
                    }
                  />
                )}
              </Field>
            );
          })}
        </div>
      </form>

      {/*
        Ukladanie a mazanie sú dva samostatné formuláře — vnorený <form>
        HTML nedovoluje. Tlačítko uložení proto míří do formuláře přes
        atribut `form`.
      */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t-[1.5px] border-foreground/10 pt-4">
        <Button
          type="submit"
          form={formId}
          variant="primary"
          size="sm"
          disabled={pending}
        >
          <Save className="size-3.5" />
          {pending ? "Ukládám…" : "Uložit koncept"}
        </Button>

        <span className="ml-auto">
          <ZmazatPolozku
            polozkaId={polozka.id}
            zoznam={zoznam}
            nadpis={nadpis}
            zmazAkcia={zmazAkcia}
            skryte={skryte}
          />
        </span>
      </div>
    </>
  );
}

function ZmazatPolozku({
  polozkaId,
  zoznam,
  nadpis,
  zmazAkcia,
  skryte,
}: {
  polozkaId: string;
  zoznam: EditovatelnyZoznam;
  nadpis: string;
  zmazAkcia: Props["zmazAkcia"];
  skryte: Record<string, string>;
}) {
  return (
    <form action={zmazAkcia}>
      <input type="hidden" name="id" value={polozkaId} />
      <input type="hidden" name="zoznam" value={zoznam} />
      {Object.entries(skryte).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <ConfirmSubmit
        nadpis={`Smazat „${nadpis}“?`}
        popis="Z webu to zmizí hned po smazání."
        potvrdit="Smazat"
        variant="danger"
        tonNebezpecny
      >
        <Trash2 className="size-3.5" />
        Smazat
      </ConfirmSubmit>
    </form>
  );
}
