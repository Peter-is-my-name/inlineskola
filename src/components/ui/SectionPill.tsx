import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionPillProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?:
    | "orange"
    | "yellow"
    | "blue"
    | "pink"
    | "mint"
    | "lilac"
    | "neutral"
    | "green";
  className?: string;
}

const TONE = {
  orange: "bg-brand-orange text-white",
  yellow: "bg-brand-yellow text-foreground",
  blue: "bg-cat-blue text-white",
  pink: "bg-cat-pink text-white",
  mint: "bg-cat-mint text-white",
  lilac: "bg-cat-lilac text-foreground",
  neutral: "bg-foreground/10 text-foreground", // soft grey, dark text
  green: "bg-cta-green text-cta-green-ink",     // matches "Kontaktujte nás" CTA
};

/*
  Small section badge — Figma style: light lilac/yellow pill with
  thin dark border, small dark text and a tiny icon on the left
  (e.g. "○ O nás", "○ Fotografie", "○ Kontaktní formulář").
*/
export function SectionPill({
  children,
  icon,
  tone = "lilac",
  className,
}: SectionPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-foreground/90 font-sans font-semibold text-[15px] leading-none py-2.5 px-5",
        TONE[tone],
        className,
      )}
    >
      {icon ? <span className="shrink-0 [&>svg]:size-3.5">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
