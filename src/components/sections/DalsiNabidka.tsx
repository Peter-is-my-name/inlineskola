import Link from "next/link";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import type { KartaStranky } from "@/lib/content/karty";

/*
  Společná podoba stránek v „Dále nabízíme".

  Všech šest stránek (bruslírna, poukázky, firemní akce, oslavy, noční
  jízdy, školy) mělo dřív vlastní kopii téhož rozvržení a texty napevno
  v kódu. Klient je chtěl měnit sám, takže texty jdou z databáze a
  rozvržení je tady jedno pro všechny — jinak by se stejná úprava musela
  dělat šestkrát a stránky by se rozešly.

  Prázdné části se nezobrazují: stránka bez kroků nebo bez odrážek
  neukáže prázdný nadpis.
*/
export type DalsiNabidkaProps = {
  pill: string;
  nadpis: string;
  lead: string;
  ikona: React.ReactNode;
  kartyNadpis: string;
  karty: KartaStranky[];
  krokyNadpis: string;
  kroky: KartaStranky[];
  odrazkyNadpis: string;
  odrazky: string[];
  infoNadpis: string;
  info: string[];
  ctaText: string;
  ctaOdkaz?: string;
  /** Doplněk pod obsahem — používají ho noční jízdy pro odkazy na sítě. */
  patka?: React.ReactNode;
};

export function DalsiNabidka({
  pill,
  nadpis,
  lead,
  ikona,
  kartyNadpis,
  karty,
  krokyNadpis,
  kroky,
  odrazkyNadpis,
  odrazky,
  infoNadpis,
  info,
  ctaText,
  ctaOdkaz = "/kontakt",
  patka,
}: DalsiNabidkaProps) {
  return (
    <>
      <section className="relative pt-10 pb-8 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-10">
          <SectionPill tone="lilac" icon={ikona}>
            {pill}
          </SectionPill>
          <HighlightedHeading as="h1" size="section" className="mt-5">
            {nadpis}
          </HighlightedHeading>
          {lead && <SectionLead className="mt-6">{lead}</SectionLead>}
        </div>
      </section>

      {karty.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <NadpisSekce>{kartyNadpis}</NadpisSekce>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {karty.map((k) => (
                <div
                  key={k.id}
                  className="rounded-2xl border-[1.5px] border-foreground/12 bg-white p-6"
                >
                  {k.badge && <div className="mb-3 text-3xl">{k.badge}</div>}
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {k.title}
                  </h3>
                  {k.text && (
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {k.text}
                    </p>
                  )}
                  {k.detail && (
                    <p className="mt-3 text-[13px] font-semibold text-muted-foreground">
                      {k.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {kroky.length > 0 && (
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <NadpisSekce>{krokyNadpis}</NadpisSekce>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {kroky.map((k, i) => (
                <div key={k.id} className="text-left">
                  <div className="mb-3 text-6xl font-bold leading-none text-foreground opacity-20">
                    {/* Bez vlastní značky očíslujeme krok podle pořadí. */}
                    {k.badge || String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    {k.title}
                  </h3>
                  {k.text && (
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {k.text}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {odrazky.length > 0 && (
        <section className="py-4 pb-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <NadpisSekce>{odrazkyNadpis}</NadpisSekce>
            <div className="rounded-2xl border-[1.5px] border-foreground/12 bg-white p-6">
              <ul className="space-y-2">
                {odrazky.map((o) => (
                  <li
                    key={o}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    • {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {info.length > 0 && (
        <section className="py-4 pb-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            {infoNadpis && <NadpisSekce>{infoNadpis}</NadpisSekce>}
            <div className="rounded-2xl bg-brand-yellow p-6">
              <ul className="space-y-2 font-medium text-black">
                {info.map((r) => (
                  <li key={r}>• {zvyrazniPopisek(r)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {patka}

      {ctaText && (
        <section className="py-12 text-center">
          <Link
            href={ctaOdkaz}
            className="inline-flex items-center rounded-[10px] border-2 border-foreground bg-brand-yellow px-8 py-3 font-medium text-foreground transition-colors duration-200 hover:bg-foreground hover:text-brand-yellow"
          >
            {ctaText}
          </Link>
        </section>
      )}
    </>
  );
}

function NadpisSekce({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-10 text-center font-display text-2xl font-semibold text-foreground sm:text-3xl">
      {children}
    </h2>
  );
}

/*
  Řádky v žlutém rámečku mají tvar „Platnost: 12 měsíců". Část před
  dvojtečkou zvýrazníme — klient tak píše obyčejný text a formátování se
  postará samo. Bez dvojtečky se řádek nechá být.
*/
function zvyrazniPopisek(riadok: string) {
  const i = riadok.indexOf(":");
  if (i <= 0 || i > 40) return riadok;
  return (
    <>
      <strong>{riadok.slice(0, i + 1)}</strong>
      {riadok.slice(i + 1)}
    </>
  );
}
