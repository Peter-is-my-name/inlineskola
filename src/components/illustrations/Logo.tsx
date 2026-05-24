import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "header" | "footer" | "footer-header";
  className?: string;
  href?: string | null;
}

/*
  Inlineškola.cz logo lockup.
  • Header: official `brand/logo.svg` (orange skate + "Inlineškola·cz" wordmark).
  • Footer: large white "INLINE" wordmark with tilted yellow "ŠKOLA.CZ" pill.
*/
export function Logo({ variant = "header", className, href = "/" }: LogoProps) {
  const inner = variant === "footer" ? <FooterLockup /> : variant === "footer-header" ? <HeaderLockupFooter /> : <HeaderLockup />;

  if (href === null) {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        aria-label="Inlineškola.cz – domů"
      >
        {inner}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Inlineškola.cz – domů"
      className={cn("inline-flex items-center", className)}
    >
      {inner}
    </Link>
  );
}

function HeaderLockup() {
  return (
    <Image
      src="/brand/logo.svg"
      alt="Inlineškola.cz"
      width={185}
      height={39}
      priority
      className="h-9 w-auto sm:h-10 transition-transform duration-300 hover:scale-[1.02]"
    />
  );
}

function HeaderLockupFooter() {
  return (
    <Image
      src="/brand/logo-footer.svg"
      alt="Inlineškola.cz"
      width={185}
      height={39}
      priority
      className="h-14 w-auto"
    />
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

function SkateMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 72"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 10 C 22 6 34 6 42 12 L 50 28 C 52 30 52 36 50 38 L 12 42 C 8 42 6 38 6 34 L 8 18 C 8 14 10 12 14 10 Z" />
      <path d="M22 18 L 38 22 L 36 28 L 24 24 Z" fill="rgba(255,255,255,0.55)" />
      <path d="M6 38 L 56 36 L 56 46 L 6 46 Z" />
      <path d="M8 46 L 56 46 L 52 56 L 12 56 Z" />
      <circle cx="16" cy="62" r="6" />
      <circle cx="32" cy="62" r="6" />
      <circle cx="48" cy="62" r="6" />
      <circle cx="16" cy="62" r="2" fill="#FFFCEF" />
      <circle cx="32" cy="62" r="2" fill="#FFFCEF" />
      <circle cx="48" cy="62" r="2" fill="#FFFCEF" />
    </svg>
  );
}
