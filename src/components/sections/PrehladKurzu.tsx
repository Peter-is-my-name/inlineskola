import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import type { PrehladPolozka } from "@/lib/content/prehlady";

/*
  Přehled kurzů podle typu.

  Data jsou stejná jako na stránkách sportů — místa i termíny sem tečou
  z jednoho zdroje, takže se nemůže stát, že by tu svítil starý rozvrh.

  Ceny tu záměrně nejsou. Liší se lokalitu od lokality a jsou napsané
  přímo u termínu; opakovat je tady zkráceně by znamenalo je dřív nebo
  později mít na dvou místech jinak.
*/
export function PrehladKurzu({
  polozky,
  prazdneHlasenie,
}: {
  polozky: PrehladPolozka[];
  prazdneHlasenie: string;
}) {
  if (polozky.length === 0) {
    return (
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
          <p className="text-base text-gray-600">{prazdneHlasenie}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {polozky.map((p) => (
            <article
              key={p.sportSlug}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] border-[1.5px] border-foreground/15 bg-brand-yellow/45">
                  <Image
                    src={p.ikona}
                    alt=""
                    width={30}
                    height={30}
                    className="size-[30px] object-contain"
                  />
                </span>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {p.sportLabel}
                </h2>
              </div>

              <ul className="mb-5 flex-1 space-y-3">
                {p.lokality.map((l) => (
                  <li key={`${l.location}-${l.schedule}`} className="flex gap-2.5">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-foreground/40" />
                    <span className="text-[15px] leading-relaxed">
                      <span className="font-semibold text-foreground">
                        {l.location}
                      </span>
                      {l.schedule && (
                        <span className="block text-gray-600">{l.schedule}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/sporty/${p.sportSlug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border-2 border-foreground bg-cta-green px-6 py-3 font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Termíny a přihlášky
                <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
