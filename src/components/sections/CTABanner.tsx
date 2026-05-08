import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  InlineSkaterDoodle,
  CyclistDoodle,
} from "@/components/illustrations/sports";

/*
  Yellow CTA banner pointing to the legal/T&C page (Figma frame 1-6735).
  Two stick-figure athletes lean into the banner from the corners.
*/
export default function CTABanner() {
  return (
    <section aria-labelledby="cta-banner-heading" className="px-4 sm:px-6 lg:px-10 pb-20">
      <div className="mx-auto max-w-[1320px] relative overflow-hidden rounded-banner bg-brand-yellow px-6 py-12 sm:py-16 lg:py-20 text-center">
        <InlineSkaterDoodle
          aria-hidden
          className="hidden sm:block absolute -left-4 sm:left-4 bottom-2 h-44 w-44 lg:h-56 lg:w-56 [&>g>circle]:fill-white animate-float-slow"
        />
        <CyclistDoodle
          aria-hidden
          className="hidden sm:block absolute -right-4 sm:right-4 bottom-2 h-44 w-44 lg:h-56 lg:w-56 [&>g>circle]:fill-white animate-float"
        />

        <h2
          id="cta-banner-heading"
          className="font-display font-semibold text-brand-yellow-ink text-[clamp(28px,3.4vw,44px)] tracking-tight leading-[1.18] max-w-3xl mx-auto"
        >
          Jak je to s všeobecnými podmínkami?
          <br />
          Na odkazu níže vám vše vysvětlíme.
        </h2>
        <Link
          href="/vseobecne-podminky"
          className="inline-flex items-center gap-2 mt-8 rounded-pill bg-foreground text-background font-semibold px-7 py-3.5 text-base hover:scale-[1.04] hover:brightness-110 transition-all duration-200"
        >
          Více info <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
