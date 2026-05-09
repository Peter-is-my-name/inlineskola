import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HighlightedHeadingProps {
  /** The headline text. Use `<HL>highlight</HL>` for the yellow underline word. */
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  id?: string;
}

const SIZE = {
  hero: "text-[clamp(40px,7vw,90px)] leading-[1.04] tracking-[-0.02em] font-semibold",
  section: "text-[clamp(32px,4.4vw,52px)] leading-[1.16] tracking-[-0.005em] font-medium",
  h2: "text-[clamp(26px,3.4vw,40px)] leading-[1.18] font-semibold",
  h3: "text-[clamp(20px,2.4vw,26px)] leading-[1.25] font-semibold",
};

/*
  Centred Figma-style heading (e.g. "Co je [Inlineškola] a co nabízíme? Objevte naše aktivity.")
  Wrap the highlighted word in <HL>...</HL> to add the yellow brushstroke underline.
*/
export function HighlightedHeading({
  children,
  as: Tag = "h2",
  size = "section",
  align = "center",
  className,
  id,
}: HighlightedHeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-display text-foreground",
        SIZE[size],
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function HL({ children }: { children: ReactNode }) {
  return <span className="hl">{children}</span>;
}
