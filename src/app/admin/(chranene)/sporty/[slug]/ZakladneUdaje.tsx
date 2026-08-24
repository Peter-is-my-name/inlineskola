"use client";

import { useActionState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { ulozSport, type StavFormulara } from "../actions";
import type { AdminSportDetail } from "@/lib/admin/sports";
import { PoleSPocitadlom } from "@/components/admin/ui/PoleSPocitadlom";

export function ZakladneUdaje({ sport }: { sport: AdminSportDetail }) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozSport,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form action={formAction} className="space-y-5 p-5">
      <input type="hidden" name="id" value={sport.id} />
      <input type="hidden" name="slug" value={sport.slug} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Název sportu"
          htmlFor="label"
          required
          error={stav.chyby?.label}
          hint="Celý název. Použije se v patičce webu a v seznamech sportů."
        >
          <PoleSPocitadlom
            id="label"
            name="label"
            defaultValue={sport.zobrazene.label}
            invalid={Boolean(stav.chyby?.label)}
            max={250}
            required
          />
        </Field>

        <Field
          label="Krátký název"
          htmlFor="strip_label"
          error={stav.chyby?.strip_label}
          hint="Tohle je to, co uvidíte na dlaždicích nahoře a v menu. Když ho smažete, použije se celý název."
        >
          <PoleSPocitadlom
            id="strip_label"
            name="strip_label"
            defaultValue={sport.zobrazene.stripLabel ?? ""}
            invalid={Boolean(stav.chyby?.strip_label)}
            max={150}
            placeholder={sport.zobrazene.label}
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-[1.5px] border-foreground/10 pt-5">
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <Save className="size-3.5" />
          {pending ? "Ukládám…" : "Uložit koncept"}
        </Button>
        <p className="text-[13px] text-muted-foreground">
          Adresa stránky <code className="font-mono">/sporty/{sport.slug}</code>{" "}
          se nemění — odkazy zůstanou funkční.
        </p>
      </div>
    </form>
  );
}
