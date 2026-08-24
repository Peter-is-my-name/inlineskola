"use client";

import { useActionState, useEffect, useState } from "react";
import { Plus, Check, X, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { useToast } from "@/components/admin/ui/Toast";
import { StatusBadge } from "@/components/admin/ui/Panel";
import type { AdminCiel } from "@/lib/admin/sports";
import { ulozCiel, pridajCiel, zmazZaznam, type StavFormulara } from "../actions";
import { PoleSPocitadlom } from "@/components/admin/ui/PoleSPocitadlom";

/*
  Cíle kurzu sú na webe farebné štítky. V editore vyzerajú rovnako, aby
  klient videl výsledok bez prepínania na web.

  Editácia je na mieste: klik na štítok ho zmení na políčko. Otvárať kvôli
  dvom slovám samostatnú stránku by bolo zbytočné.
*/
const TONY: Record<string, string> = {
  yellow: "bg-brand-yellow",
  mint: "bg-cat-mint",
  blue: "bg-cat-blue",
  lilac: "bg-cat-lilac",
  pink: "bg-cat-pink",
};

export function Ciele({
  ciele,
  sportId,
  slug,
}: {
  ciele: AdminCiel[];
  sportId: string;
  slug: string;
}) {
  const [upravovany, setUpravovany] = useState<string | null>(null);

  return (
    <div className="p-5">
      {ciele.length === 0 ? (
        <p className="mb-4 text-[14px] text-muted-foreground">
          Zatím tu nejsou žádné cíle. Přidejte, co se děti na kurzu naučí.
        </p>
      ) : (
        <ul className="mb-4 flex flex-wrap gap-2">
          {ciele.map((c) =>
            upravovany === c.id ? (
              <li key={c.id} className="w-full max-w-[380px]">
                <FormaCiela
                  ciel={c}
                  slug={slug}
                  naKoniec={() => setUpravovany(null)}
                />
              </li>
            ) : (
              <li key={c.id}>
                <span
                  className={[
                    "group inline-flex items-center gap-2 rounded-[999px] border-[1.5px] border-foreground px-3 py-1.5 text-[13.5px] font-semibold text-foreground",
                    TONY[c.tone] ?? TONY.yellow,
                  ].join(" ")}
                >
                  {c.zobrazenyLabel}
                  {c.maKoncept && <StatusBadge status="draft" />}
                  <button
                    type="button"
                    onClick={() => setUpravovany(c.id)}
                    aria-label={`Upravit cíl ${c.zobrazenyLabel}`}
                    className="rounded-full p-0.5 text-foreground/50 transition-colors hover:bg-white/60 hover:text-foreground"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <form action={zmazZaznam} className="contents">
                    <input type="hidden" name="tabulka" value="sport_topics" />
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="slug" value={slug} />
                    <ConfirmSubmit
                      nadpis={`Smazat cíl „${c.zobrazenyLabel}“?`}
                      popis="Ze stránky sportu zmizí hned po smazání."
                      potvrdit="Smazat"
                      variant="ghost"
                      tonNebezpecny
                      className="rounded-full px-0.5 py-0.5 text-foreground/50 hover:bg-white/60 hover:text-foreground"
                    >
                      <Trash2 className="size-3.5" />
                      <span className="sr-only">
                        Smazat cíl {c.zobrazenyLabel}
                      </span>
                    </ConfirmSubmit>
                  </form>
                </span>
              </li>
            ),
          )}
        </ul>
      )}

      <form action={pridajCiel}>
        <input type="hidden" name="sportId" value={sportId} />
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="poradie" value={ciele.length} />
        <Button type="submit" variant="secondary" size="sm">
          <Plus className="size-3.5" />
          Přidat cíl
        </Button>
      </form>
    </div>
  );
}

function FormaCiela({
  ciel,
  slug,
  naKoniec,
}: {
  ciel: AdminCiel;
  slug: string;
  naKoniec: () => void;
}) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozCiel,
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
    <form action={formAction}>
      <input type="hidden" name="id" value={ciel.id} />
      <input type="hidden" name="slug" value={slug} />
      <div className="flex items-center gap-1.5">
        <PoleSPocitadlom
          name="label"
          defaultValue={ciel.zobrazenyLabel}
          invalid={Boolean(stav.chyby?.label)}
          max={250}
          autoFocus
          aria-label="Text cíle"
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
      </div>
      {stav.chyby?.label && (
        <p className="mt-1 text-[12.5px] text-cat-pink">{stav.chyby.label}</p>
      )}
    </form>
  );
}
