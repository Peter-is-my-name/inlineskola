import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionPillProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "orange" | "yellow" | "blue" | "pink" | "mint" | "lilac";
  className?: string;
}

const TONE = {
  orange: "bg-brand-orange text-white",
  yellow: "bg-brand-yellow text-brand-yellow-ink",
  blue: "bg-cat-blue text-white",
  pink: "bg-cat-pink text-white",
  mint: "bg-cat-mint text-white",
  lilac: "bg-cat-lilac text-white",
};

/*
  Small chip that precedes every Figma section heading
  ("O nás", "Fotogalerie", "Kontaktní formulář", "Tábory", …).
  Carries optional doodle-icon on the left.
*/
export function SectionPill({
  children,
  icon,
  tone = "orange",
  className,
}: SectionPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-sans font-semibold uppercase tracking-[0.04em] text-[13px] leading-none py-2 pl-2.5 pr-4",
        TONE[tone],
        className,
      )}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
