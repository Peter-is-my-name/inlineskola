import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionLeadProps {
  children: ReactNode;
  /** Layout: "center" (default, used under centered headings) or "left". */
  align?: "center" | "left";
  /** Override max width when the default is too wide/narrow. */
  maxWidth?: "2xl" | "3xl" | "4xl";
  className?: string;
}

const MAX_W = {
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
};

/*
  Locked-in secondary / lead paragraph style for section intros.
  Reference: GalleryStrip + ActivitiesBento ("Pro děti pořádáme…").

  Use under a HighlightedHeading or PageHero title to give the muted
  intro paragraph a consistent rhythm across the whole site.
*/
export function SectionLead({
  children,
  align = "center",
  maxWidth = "3xl",
  className,
}: SectionLeadProps) {
  return (
    <p
      className={cn(
        "text-base sm:text-lg text-muted-foreground leading-relaxed",
        MAX_W[maxWidth],
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {children}
    </p>
  );
}
