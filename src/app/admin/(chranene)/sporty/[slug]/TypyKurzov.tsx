"use client";

import { useActionState, useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  MapPin,
  ExternalLink,
  Save,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { StatusBadge } from "@/components/admin/ui/Panel";
import { useToast } from "@/components/admin/ui/Toast";
import { usePretahovanie, Rukovat } from "@/components/admin/ui/pretahovanie";
import type { AdminLokalita, AdminTypKurzu } from "@/lib/admin/sports";
import {
  ulozTypKurzu,
  ulozLokalitu,
  pridajTypKurzu,
  pridajLokalitu,
  zmazZaznam,
  zmenPoradieZaznamov,
  type StavFormulara,
} from "../actions";
import { PoleSPocitadlom } from "@/components/admin/ui/PoleSPocitadlom";

/*
  Typy kurzů a lokality.

  Toto je jádro editora — sem klient chodí každou sezónu měnit termíny a
  odkazy na přihlášky. Proto:
    — lokalita je sbalená na jeden řádek s tím podstatným (místo + termín),
    — rozbalí se až po kliknutí, aby stránka zůstala přehledná,
    — chybějící odkaz na přihlášku je vidět na první pohled.
*/
export function TypyKurzov({
  typy,
  sportId,
  slug,
}: {
  typy: AdminTypKurzu[];
  sportId: string;
  slug: string;
}) {
  return (
    <div className="space-y-4 p-5">
      {typy.length === 0 && (
        <p className="text-[14px] text-muted-foreground">
          Zatím tu není žádný typ kurzu. Přidejte například „Kroužky“ nebo
          „Individuální výuka“.
        </p>
      )}

      {typy.map((t) => (
        <TypKurzu key={t.id} typ={t} slug={slug} />
      ))}

      <form action={pridajTypKurzu}>
        <input type="hidden" name="sportId" value={sportId} />
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="poradie" value={typy.length} />
        <Button type="submit" variant="secondary" size="sm">
          <Plus className="size-3.5" />
          Přidat typ kurzu
        </Button>
      </form>
    </div>
  );
}

function TypKurzu({ typ, slug }: { typ: AdminTypKurzu; slug: string }) {
  const [premenovanie, setPremenovanie] = useState(false);
  const bezPrihlasky = typ.lokality.filter(
    (l) => !l.zobrazene.registrationUrl,
  ).length;

  const podlaId = new Map(typ.lokality.map((l) => [l.id, l]));
  const { poradie, tahane, kontajner, rukovat, handlery } = usePretahovanie(
    typ.lokality.map((l) => l.id),
    (nove) => void zmenPoradieZaznamov("service_entries", nove, slug),
  );
  const zoradene = poradie
    .map((id) => podlaId.get(id))
    .filter((l) => l !== undefined);

  return (
    <section className="rounded-[14px] border-[1.5px] border-foreground/15 bg-white">
      <header className="flex flex-wrap items-center gap-2 border-b-[1.5px] border-foreground/10 px-4 py-3">
        {premenovanie ? (
          <FormaTypu
            typ={typ}
            slug={slug}
            naKoniec={() => setPremenovanie(false)}
          />
        ) : (
          <>
            <h3 className="font-display text-[15.5px] font-semibold text-foreground">
              {typ.zobrazenyLabel}
            </h3>
            {typ.maKoncept && <StatusBadge status="draft" />}
            {!typ.isPublished && (
              <span className="rounded-[8px] border-[1.5px] border-foreground/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                Nezveřejněno
              </span>
            )}
            <span className="text-[13px] text-muted-foreground">
              {typ.lokality.length}{" "}
              {sklonuj(typ.lokality.length, "lokalita", "lokality", "lokalit")}
              {bezPrihlasky > 0 && ` · ${bezPrihlasky} bez přihlášky`}
            </span>

            <div className="ml-auto flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setPremenovanie(true)}
              >
                <Pencil className="size-3.5" />
                Přejmenovat
              </Button>
              <form action={zmazZaznam}>
                <input type="hidden" name="tabulka" value="sport_services" />
                <input type="hidden" name="id" value={typ.id} />
                <input type="hidden" name="slug" value={slug} />
                <ConfirmSubmit
                  nadpis={`Smazat typ kurzu „${typ.zobrazenyLabel}“?`}
                  popis={`Smaže se i všech ${typ.lokality.length} lokalit pod ním. Ze stránky sportu tato sekce zmizí.`}
                  potvrdit="Smazat"
                  variant="ghost"
                  tonNebezpecny
                >
                  <Trash2 className="size-3.5" />
                  <span className="sr-only">Smazat typ kurzu</span>
                </ConfirmSubmit>
              </form>
            </div>
          </>
        )}
      </header>

      <PopisTypu typ={typ} slug={slug} />

      <div className="space-y-2 p-4" ref={kontajner} {...handlery}>
        {zoradene.map((l) => (
          <Lokalita
            key={l.id}
            lokalita={l}
            slug={slug}
            rukovat={rukovat}
            tahane={tahane === l.id}
          />
        ))}

        <form action={pridajLokalitu} className="pt-1">
          <input type="hidden" name="serviceId" value={typ.id} />
          <input type="hidden" name="slug" value={slug} />
          <input type="hidden" name="poradie" value={typ.lokality.length} />
          <Button type="submit" variant="secondary" size="sm">
            <Plus className="size-3.5" />
            Přidat lokalitu
          </Button>
        </form>
      </div>
    </section>
  );
}

/*
  Základní popis typu kurzu.

  Na webu stojí mezi záložkami typů a výběrem lokality — klient si přál,
  aby návštěvník po kliknutí na „Jednodenní campy“ hned věděl, o co jde.
  Prázdné pole znamená, že se na webu nic nezobrazí.
*/
function PopisTypu({ typ, slug }: { typ: AdminTypKurzu; slug: string }) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozTypKurzu,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form
      action={formAction}
      className="border-b-[1.5px] border-foreground/10 bg-background/60 px-4 py-4"
    >
      <input type="hidden" name="id" value={typ.id} />
      <input type="hidden" name="slug" value={slug} />
      {/* Název se posílá s sebou, aby se uložením popisu nepřepsal. */}
      <input type="hidden" name="label" value={typ.zobrazenyLabel} />

      <Field
        label="Základní popis"
        htmlFor={`description-${typ.id}`}
        error={stav.chyby?.description}
        hint="Pár vět o tom, co tenhle typ kurzu obnáší. Na webu se ukáže hned pod záložkami, nad výběrem lokality. Prázdné pole = nic se nezobrazí."
      >
        <PoleSPocitadlom
          id={`description-${typ.id}`}
          name="description"
          defaultValue={typ.description}
          invalid={Boolean(stav.chyby?.description)}
          max={8000}
          viacriadkove
          rows={4}
          placeholder="Např. Jednodenní campy jsou intenzivní soustředění pro děti od 6 let…"
        />
      </Field>

      <Button
        type="submit"
        variant="secondary"
        size="sm"
        disabled={pending}
        className="mt-3"
      >
        <Save className="size-3.5" />
        {pending ? "Ukládám…" : "Uložit popis"}
      </Button>
    </form>
  );
}

function Lokalita({
  lokalita,
  slug,
  rukovat,
  tahane,
}: {
  lokalita: AdminLokalita;
  slug: string;
  rukovat: ReturnType<typeof usePretahovanie>["rukovat"];
  tahane: boolean;
}) {
  const [otvorene, setOtvorene] = useState(false);
  const z = lokalita.zobrazene;

  return (
    <div
      data-polozka={lokalita.id}
      className={`overflow-hidden rounded-[12px] border-[1.5px] transition-shadow ${
        tahane
          ? "border-foreground shadow-[0_14px_28px_-14px_rgba(0,0,0,0.45)]"
          : "border-foreground/12"
      }`}
    >
      <div className="flex items-center gap-1.5 bg-background pl-2.5 transition-colors hover:bg-nav-hover-pill/50">
        <Rukovat
          nazov={z.location}
          aktivne={tahane}
          {...rukovat(lokalita.id)}
        />
        <button
          type="button"
          onClick={() => setOtvorene((o) => !o)}
          aria-expanded={otvorene}
          className="flex flex-1 items-center gap-3 py-3 pr-3.5 text-left"
        >
          <MapPin className="size-4 shrink-0 text-foreground/40" />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-[14px] font-semibold text-foreground">
                {z.location}
              </span>
              {lokalita.maKoncept && <StatusBadge status="draft" />}
              {!lokalita.isPublished && (
                <span className="rounded-[8px] border-[1.5px] border-foreground/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  Nezveřejněno
                </span>
              )}
              {!z.registrationUrl && (
                <span className="rounded-[8px] border-[1.5px] border-cat-pink/50 bg-cat-pink/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-cat-pink">
                  Chybí přihláška
                </span>
              )}
            </span>
            {z.schedule && (
              <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">
                {z.schedule}
              </span>
            )}
          </span>
          <ChevronDown
            className={`size-4 shrink-0 text-foreground/40 transition-transform ${otvorene ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {otvorene && (
        <div className="border-t-[1.5px] border-foreground/10 bg-white p-4">
          <FormaLokality lokality={lokalita} slug={slug} />
        </div>
      )}
    </div>
  );
}

function FormaLokality({
  lokality: l,
  slug,
}: {
  lokality: AdminLokalita;
  slug: string;
}) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozLokalitu,
    {},
  );
  const { show } = useToast();
  const z = l.zobrazene;

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={l.id} />
      <input type="hidden" name="slug" value={slug} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Místo"
          htmlFor={`location-${l.id}`}
          required
          error={stav.chyby?.location}
        >
          <PoleSPocitadlom
            id={`location-${l.id}`}
            name="location"
            defaultValue={z.location}
            invalid={Boolean(stav.chyby?.location)}
            max={300}
            required
          />
        </Field>

        <Field
          label="Termín a cena"
          htmlFor={`schedule-${l.id}`}
          error={stav.chyby?.schedule}
          hint="Např. „Úterý 16:00–17:00 · 2 900 Kč / pololetí“."
        >
          <PoleSPocitadlom
            id={`schedule-${l.id}`}
            name="schedule"
            defaultValue={z.schedule}
            invalid={Boolean(stav.chyby?.schedule)}
            max={2000}
          />
        </Field>
      </div>

      <Field
        label="Doplňující popis"
        htmlFor={`description-${l.id}`}
        error={stav.chyby?.description}
        hint="Nepovinné. Pro koho je kurz vhodný, kde přesně se sraz koná."
      >
        <PoleSPocitadlom
          id={`description-${l.id}`}
          name="description"
          defaultValue={z.description}
          invalid={Boolean(stav.chyby?.description)}
          max={8000}
          rows={3}
            viacriadkove
          />
      </Field>

      <Field
        label="Odkaz na přihlášku"
        htmlFor={`registration_url-${l.id}`}
        error={stav.chyby?.registration_url}
        hint="Adresa Google formuláře. Bez ní se tlačítko „Registrovat se“ nezobrazí."
      >
        <Input
          id={`registration_url-${l.id}`}
          name="registration_url"
          type="url"
          defaultValue={z.registrationUrl ?? ""}
          invalid={Boolean(stav.chyby?.registration_url)}
          placeholder="https://docs.google.com/forms/…"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <Field
          label="Odkaz na více informací"
          htmlFor={`more_info_url-${l.id}`}
          error={stav.chyby?.more_info_url}
          hint="Nepovinné. Např. stránka bazénu nebo areálu."
        >
          <Input
            id={`more_info_url-${l.id}`}
            name="more_info_url"
            type="url"
            defaultValue={z.moreInfoUrl ?? ""}
            invalid={Boolean(stav.chyby?.more_info_url)}
            placeholder="https://…"
          />
        </Field>

        <Field
          label="Text odkazu"
          htmlFor={`more_info_label-${l.id}`}
          error={stav.chyby?.more_info_label}
        >
          <PoleSPocitadlom
            id={`more_info_label-${l.id}`}
            name="more_info_label"
            defaultValue={z.moreInfoLabel ?? ""}
            invalid={Boolean(stav.chyby?.more_info_label)}
            max={250}
            placeholder="Více informací"
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t-[1.5px] border-foreground/10 pt-4">
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <Save className="size-3.5" />
          {pending ? "Ukládám…" : "Uložit koncept"}
        </Button>

        {z.registrationUrl && (
          <a
            href={z.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-transparent px-3 py-1.5 text-[13px] font-semibold text-foreground/70 transition-colors hover:border-foreground/20 hover:bg-white hover:text-foreground"
          >
            <ExternalLink className="size-3.5" />
            Zkontrolovat přihlášku
          </a>
        )}

        <form action={zmazZaznam} className="ml-auto">
          <input type="hidden" name="tabulka" value="service_entries" />
          <input type="hidden" name="id" value={l.id} />
          <input type="hidden" name="slug" value={slug} />
          <ConfirmSubmit
            nadpis={`Smazat lokalitu „${z.location}“?`}
            popis="Ze stránky sportu zmizí hned po smazání."
            potvrdit="Smazat"
            variant="danger"
            tonNebezpecny
          >
            <Trash2 className="size-3.5" />
            Smazat lokalitu
          </ConfirmSubmit>
        </form>
      </div>
    </form>
  );
}

function FormaTypu({
  typ,
  slug,
  naKoniec,
}: {
  typ: AdminTypKurzu;
  slug: string;
  naKoniec: () => void;
}) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozTypKurzu,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) {
      show("Uloženo jako koncept");
      naKoniec();
    }
    if (stav.error) show(stav.error, "error");
  }, [stav, show, naKoniec]);

  return (
    <form action={formAction} className="flex w-full items-center gap-1.5">
      <input type="hidden" name="id" value={typ.id} />
      <input type="hidden" name="slug" value={slug} />
      {/*
        Ukládá se celý koncept typu kurzu naráz. Bez tohohle pole by
        přejmenování smazalo rozepsaný popis.
      */}
      <input type="hidden" name="description" value={typ.description} />
      <PoleSPocitadlom
        name="label"
        defaultValue={typ.zobrazenyLabel}
        invalid={Boolean(stav.chyby?.label)}
        max={300}
        autoFocus
        aria-label="Název typu kurzu"
        required
      />
      <Button
        type="submit"
        variant="primary"
        size="sm"
        disabled={pending}
        aria-label="Uložit"
        className="px-2"
      >
        <Check className="size-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={naKoniec}
        aria-label="Zrušit"
        className="px-2"
      >
        <X className="size-4" />
      </Button>
    </form>
  );
}

function sklonuj(n: number, jedna: string, dve: string, viac: string) {
  if (n === 1) return jedna;
  if (n >= 2 && n <= 4) return dve;
  return viac;
}
