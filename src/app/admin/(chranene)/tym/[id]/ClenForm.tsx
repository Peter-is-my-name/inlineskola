"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { ulozClena, type StavFormulara } from "../actions";
import type { AdminTeamMember } from "@/lib/admin/team";
import { PoleSPocitadlom } from "@/components/admin/ui/PoleSPocitadlom";

/*
  Formulár člena tímu.

  Dve veci, ktoré nie sú samozrejmé, ale robia rozdiel v praxi:

  1. Ochrana pred stratou práce — ak sú neuložené zmeny, prehliadač sa pri
     zatvorení karty spýta. Neodborný používateľ inak ľahko príde o text.

  2. Uloženie NEmení web. Píše sa do konceptu a publikuje sa zvlášť.
     Formulár to hovorí nahlas, aby klient nečakal okamžitú zmenu.
*/
export function ClenForm({ clen }: { clen: AdminTeamMember }) {
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozClena,
    {},
  );
  const { show } = useToast();
  const [spinave, setSpinave] = useState(false);
  const oznameneUlozenie = useRef(false);

  useEffect(() => {
    if (stav.ok && !oznameneUlozenie.current) {
      oznameneUlozenie.current = true;
      setSpinave(false);
      show("Uloženo jako koncept");
    }
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  // Varovanie pred zatvorením karty s neuloženými zmenami
  useEffect(() => {
    if (!spinave) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [spinave]);

  function oznacZmenu() {
    oznameneUlozenie.current = false;
    setSpinave(true);
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={clen.id} />

      <Field
        label="Jméno"
        htmlFor="name"
        required
        error={stav.chyby?.name}
        hint="Zobrazuje se pod fotkou na stránce O nás."
      >
        <PoleSPocitadlom
          id="name"
          name="name"
          defaultValue={clen.zobrazene.name}
          onChange={oznacZmenu}
          invalid={Boolean(stav.chyby?.name)}
          max={300}
          required
        />
      </Field>

      <Field
        label="Popis"
        htmlFor="bio"
        error={stav.chyby?.bio}
        hint={
          clen.memberType === "leadership"
            ? "Krátké představení — vzdělání, zkušenosti, záliby."
            : "U instruktorů se popis na webu nezobrazuje, ale můžete si ho tu vést."
        }
      >
        <PoleSPocitadlom
          id="bio"
          name="bio"
          defaultValue={clen.zobrazene.bio ?? ""}
          onChange={oznacZmenu}
          invalid={Boolean(stav.chyby?.bio)}
          max={12000}
          rows={6}
            viacriadkove
          />
      </Field>

      <div className="flex flex-wrap items-center gap-3 border-t-[1.5px] border-foreground/10 pt-5">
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
