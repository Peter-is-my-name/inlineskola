"use client";

import { useActionState, useEffect } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { ulozKontakt, ulozSiete, type StavNastaveni } from "./actions";

export function FormularKontaktu({
  email,
  telefony,
}: {
  email: string;
  telefony: string[];
}) {
  const [stav, formAction, pending] = useActionState<StavNastaveni, FormData>(
    ulozKontakt,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Kontakt uložen a zveřejněn");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form action={formAction} className="space-y-5 p-5">
      <Field
        label="E-mail"
        htmlFor="email"
        required
        error={stav.chyby?.email}
        hint="Zobrazuje se v patičce a na stránce Kontakt."
      >
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={email}
          invalid={Boolean(stav.chyby?.email)}
          required
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Telefon"
          htmlFor="telefon1"
          error={stav.chyby?.telefon1}
        >
          <Input
            id="telefon1"
            name="telefon1"
            type="tel"
            defaultValue={telefony[0] ?? ""}
            invalid={Boolean(stav.chyby?.telefon1)}
            placeholder="+420 123 456 789"
          />
        </Field>

        <Field
          label="Druhý telefon"
          htmlFor="telefon2"
          error={stav.chyby?.telefon2}
          hint="Nepovinné. Necháte-li prázdné, zobrazí se jen první číslo."
        >
          <Input
            id="telefon2"
            name="telefon2"
            type="tel"
            defaultValue={telefony[1] ?? ""}
            invalid={Boolean(stav.chyby?.telefon2)}
            placeholder="+420 123 456 789"
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-[1.5px] border-foreground/10 pt-5">
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <Save className="size-3.5" />
          {pending ? "Ukládám…" : "Uložit kontakt"}
        </Button>
        <p className="text-[13px] text-muted-foreground">
          Změna se na webu projeví hned.
        </p>
      </div>
    </form>
  );
}

const SIETE = [
  { name: "facebook", label: "Facebook" },
  { name: "instagram", label: "Instagram" },
  { name: "youtube", label: "YouTube" },
  { name: "rajce", label: "Rajče" },
] as const;

export function FormularSieti({
  odkazy,
}: {
  odkazy: Record<string, string | undefined>;
}) {
  const [stav, formAction, pending] = useActionState<StavNastaveni, FormData>(
    ulozSiete,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Odkazy uloženy a zveřejněny");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  return (
    <form action={formAction} className="space-y-5 p-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {SIETE.map((s) => (
          <Field
            key={s.name}
            label={s.label}
            htmlFor={s.name}
            error={stav.chyby?.[s.name]}
          >
            <Input
              id={s.name}
              name={s.name}
              type="url"
              defaultValue={odkazy[s.name] ?? ""}
              invalid={Boolean(stav.chyby?.[s.name])}
              placeholder="https://…"
            />
          </Field>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-[1.5px] border-foreground/10 pt-5">
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <Save className="size-3.5" />
          {pending ? "Ukládám…" : "Uložit odkazy"}
        </Button>
        <p className="text-[13px] text-muted-foreground">
          Prázdné pole ikonu z webu odebere.
        </p>
      </div>
    </form>
  );
}
