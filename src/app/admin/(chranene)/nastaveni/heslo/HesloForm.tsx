"use client";

import { useActionState, useEffect, useRef } from "react";
import { KeyRound, Check } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { zmenHeslo, type StavHesla } from "./actions";

export function HesloForm() {
  const [stav, formAction, pending] = useActionState<StavHesla, FormData>(
    zmenHeslo,
    {},
  );
  const { show } = useToast();
  const formular = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (stav.ok) {
      show("Heslo změněno");
      // Vyprázdniť polia — heslo nemá zostať v prehliadači po zmene
      formular.current?.reset();
    }
  }, [stav.ok, show]);

  return (
    <form ref={formular} action={formAction} className="space-y-5 p-5">
      <Field
        label="Současné heslo"
        htmlFor="stare"
        required
        hint="Ověřujeme, že jste to opravdu vy."
      >
        <Input
          id="stare"
          name="stare"
          type="password"
          autoComplete="current-password"
          required
        />
      </Field>

      <Field
        label="Nové heslo"
        htmlFor="nove"
        required
        hint="Alespoň 10 znaků. Nejbezpečnější je delší věta, kterou si zapamatujete."
      >
        <Input
          id="nove"
          name="nove"
          type="password"
          autoComplete="new-password"
          minLength={10}
          required
        />
      </Field>

      <Field label="Nové heslo znovu" htmlFor="znovu" required>
        <Input
          id="znovu"
          name="znovu"
          type="password"
          autoComplete="new-password"
          minLength={10}
          required
        />
      </Field>

      {stav.error && (
        <p
          role="alert"
          className="rounded-[10px] border-[1.5px] border-cat-pink/50 bg-cat-pink/10 px-3.5 py-2.5 text-[13px] font-medium text-cat-pink"
        >
          {stav.error}
        </p>
      )}

      {stav.ok && (
        <p
          role="status"
          className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-foreground/20 bg-cta-green/25 px-3.5 py-2.5 text-[13px] font-semibold text-foreground"
        >
          <Check className="size-4" />
          Heslo bylo změněno. Příště se přihlaste novým.
        </p>
      )}

      <div className="border-t-[1.5px] border-foreground/10 pt-5">
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <KeyRound className="size-3.5" />
          {pending ? "Měním…" : "Změnit heslo"}
        </Button>
      </div>
    </form>
  );
}
