import { cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";

/*
  Formulárové polia.

  Popisky sú vždy nad poľom (nie placeholder namiesto popisku) — placeholder
  po vyplnení zmizne a používateľ potom nevie, čo do poľa patrí. Nápoveda
  je pod poľom, chyba nahradí nápovedu.

  Nápoveda aj chyba sa poľu priradia cez `aria-describedby`. Bez toho by
  ich čítačka obrazovky preskočila a nevidiaci používateľ by sa nedozvedel,
  prečo formulár neprešiel.
*/
const ZAKLAD =
  "w-full rounded-[10px] border-[1.5px] bg-white px-3.5 py-2.5 text-[14px] text-foreground outline-none transition-colors " +
  "placeholder:text-foreground/30 focus:border-foreground disabled:opacity-60 disabled:bg-foreground/[0.03]";

export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const idPopisu = htmlFor ? `${htmlFor}-popis` : undefined;
  const maPopis = Boolean(error || hint);

  // Pole dostane odkaz na text pod sebou. Ak si volajúci nastavil vlastný
  // aria-describedby, zachováme ho a náš len pridáme.
  const pole =
    isValidElement<{ "aria-describedby"?: string }>(children) &&
    idPopisu &&
    maPopis
      ? cloneElement(children, {
          "aria-describedby": [children.props["aria-describedby"], idPopisu]
            .filter(Boolean)
            .join(" "),
        })
      : children;

  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[13px] font-semibold text-foreground"
      >
        {label}
        {required && (
          <span className="ml-1 text-cat-pink" aria-hidden>
            *
          </span>
        )}
      </label>
      {pole}
      {error ? (
        <p
          id={idPopisu}
          className="mt-1.5 text-[12px] font-medium text-cat-pink"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={idPopisu} className="mt-1.5 text-[12px] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  invalid,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        ZAKLAD,
        invalid ? "border-cat-pink" : "border-foreground/20",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  invalid,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(
        ZAKLAD,
        "min-h-[110px] resize-y leading-relaxed",
        invalid ? "border-cat-pink" : "border-foreground/20",
        className,
      )}
      {...props}
    />
  );
}
