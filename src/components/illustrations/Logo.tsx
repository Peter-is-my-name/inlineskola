import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "header" | "footer";
  className?: string;
  href?: string | null;
}

/*
  Inlineškola.cz logo lockup — matches Figma frame 1-6780 (header) and 1-7049 (footer).

  • Header: orange skater mark + orange "Inlineškola" wordmark (Poppins SemiBold)
    with a tilted yellow ".CZ" pill superscripted to the right.
  • Footer: chunky white "INLINE" wordmark + tilted yellow "ŠKOLA.CZ" pill below.
*/
export function Logo({ variant = "header", className, href = "/" }: LogoProps) {
  const inner =
    variant === "footer" ? <FooterLockup /> : <HeaderLockup />;

  const wrapper = (
    <span
      className={cn(
        "inline-flex items-end gap-2 group/logo",
        variant === "footer" && "items-start",
        className,
      )}
      aria-label="Inlineškola.cz – domů"
    >
      {inner}
    </span>
  );

  if (href === null) return wrapper;
  return (
    <Link href={href} className="inline-flex">
      {wrapper}
    </Link>
  );
}

function HeaderLockup() {
  return (
    <span className="inline-flex items-end gap-2 leading-none">
      <SkateMark className="w-9 h-10 text-brand-orange transition-transform duration-300 group-hover/logo:-rotate-6" />
      <span className="relative">
        <span
          className="font-display font-semibold text-[clamp(22px,2.4vw,28px)] tracking-tight text-brand-orange"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          Inlineškola
        </span>
        <span
          className="absolute -top-2 -right-7 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-foreground bg-brand-yellow-chip rounded-md -rotate-12"
          aria-hidden="true"
        >
          ·CZ
        </span>
      </span>
    </span>
  );
}

function FooterLockup() {
  return (
    <span className="inline-flex items-start gap-3 leading-none">
      <SkateMark className="w-14 h-16 text-white" />
      <span className="relative">
        <span
          className="font-display font-extrabold text-white tracking-[-0.08em] text-[clamp(56px,7vw,88px)] leading-none"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          INLINE
        </span>
        <span
          className="absolute right-0 -bottom-2 translate-y-full inline-flex items-center justify-center bg-brand-yellow text-foreground font-display font-bold rounded-full border border-foreground/80 px-3 py-1 text-base sm:text-lg -rotate-[8.8deg]"
          aria-hidden="true"
        >
          ŠKOLA.CZ
        </span>
      </span>
    </span>
  );
}

/*
  Stylised inline-skater mark — a single skate boot with three wheels.
  Currently set in the brand-orange via `currentColor` for header use, white for footer.
*/
function SkateMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 72"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* boot upper */}
      <path d="M14 10 C 22 6 34 6 42 12 L 50 28 C 52 30 52 36 50 38 L 12 42 C 8 42 6 38 6 34 L 8 18 C 8 14 10 12 14 10 Z" />
      {/* lacing slot */}
      <path d="M22 18 L 38 22 L 36 28 L 24 24 Z" fill="rgba(255,255,255,0.55)" />
      {/* boot sole */}
      <path d="M6 38 L 56 36 L 56 46 L 6 46 Z" />
      {/* skate frame */}
      <path d="M8 46 L 56 46 L 52 56 L 12 56 Z" />
      {/* three wheels */}
      <circle cx="16" cy="62" r="6" />
      <circle cx="32" cy="62" r="6" />
      <circle cx="48" cy="62" r="6" />
      {/* wheel hubs */}
      <circle cx="16" cy="62" r="2" fill="#FFFCEF" />
      <circle cx="32" cy="62" r="2" fill="#FFFCEF" />
      <circle cx="48" cy="62" r="2" fill="#FFFCEF" />
    </svg>
  );
}
