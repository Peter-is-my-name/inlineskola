import Link from "next/link";
import { ArrowRight } from "lucide-react";

/*
  Yellow CTA banner pointing to the legal/T&C page (Figma frame 1-6735).
*/
export default function CTABanner() {
  return (
    <section aria-labelledby="cta-banner-heading" className="pt-16 pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-[28px] bg-brand-yellow px-6 py-12 sm:py-16 lg:py-20 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustrations/characters-footer.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-0 w-[160%] h-[120%] -bottom-10 top-auto object-contain object-right opacity-40"
        />

        <h2
          id="cta-banner-heading"
          className="font-display font-semibold text-foreground text-[clamp(28px,3.4vw,44px)] tracking-tight leading-[1.18] max-w-3xl mx-auto"
        >
          Jak je to s všeobecnými podmínkami? Na odkazu níže vám vše vysvětlíme.
        </h2>
        <Link
          href="/vseobecne-podminky"
          className="inline-flex items-center gap-2 mt-8 rounded-[10px] bg-foreground text-background font-semibold px-7 py-3.5 text-base hover:scale-[1.04] hover:brightness-110 transition-all duration-200"
        >
          Více info <ArrowRight className="size-4" />
        </Link>
      </div>
      </div>
    </section>
  );
}
