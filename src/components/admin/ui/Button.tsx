import Link from "next/link";
import { cn } from "@/lib/utils";

/*
  Tlačidlá admina.

  Tvar 10px a hover s nadvihnutím sú prevzaté z verejného webu, aby bol
  panel rozpoznateľne z tej istej rodiny. Farby majú význam:
    primary   — hlavná akcia (uložit, publikovat) — zelená ako CTA na webe
    secondary — bežná akcia   — biela s obrysom
    danger    — nezvratná akcia (smazat)
    ghost     — potlačená akcia v riadkoch tabuliek
*/
type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md";

const VARIANTY: Record<Variant, string> = {
  primary:
    "border-2 border-foreground bg-cta-green text-foreground hover:brightness-105 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45)]",
  secondary:
    "border-[1.5px] border-foreground/20 bg-white text-foreground hover:border-foreground",
  danger:
    "border-[1.5px] border-cat-pink/50 bg-white text-cat-pink hover:border-cat-pink hover:bg-cat-pink/5",
  ghost:
    "border-[1.5px] border-transparent bg-transparent text-foreground/70 hover:bg-nav-hover-pill hover:text-foreground",
};

const VELKOSTI: Record<Size, string> = {
  sm: "px-3 py-1.5 text-[13px] gap-1.5",
  md: "px-4 py-2.5 text-[14px] gap-2",
};

function styl(variant: Variant, size: Size, className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-[10px] font-semibold transition-all duration-200",
    "hover:-translate-y-0.5 active:translate-y-0",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-55 disabled:translate-y-0 disabled:shadow-none",
    VARIANTY[variant],
    VELKOSTI[size],
    className,
  );
}

// React 19 posiela `ref` ako bežnú prop, takže netreba forwardRef.
export type ButtonProps = React.ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "secondary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return <button className={styl(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = "secondary",
  size = "md",
  className,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={styl(variant, size, className)} {...props} />;
}
