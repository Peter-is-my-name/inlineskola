import Link from "next/link";
import {
  Sun,
  MapPin,
  CalendarDays,
  Clock,
  Check,
  X,
  CreditCard,
  Sparkles,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SectionLead } from "@/components/ui/SectionLead";
import type { CampMeta, CampPage } from "@/lib/content/types";

/*
  Stránka jednoho tábora.

  Osnovu drží podle starého webu — aktivity, kde to je, denní program,
  cena, popis lokality, termíny, proč se zúčastnit. Rodiče ji znají a
  hledají na ní přesně tyhle věci; přeskládat ji jen kvůli novému vzhledu
  by jim jen ztížilo hledání.

  Prázdné části se nezobrazují. U 48 z 51 táborů je obsah převzatý ze
  starého webu, u zbývajících se stránka poskládá z toho, co v databázi
  je — nikdy nezůstane poloprázdná se samými nadpisy bez obsahu.

  Denní program a cena mají zálohu ve společných údajích, aby tábor bez
  vlastního rozpisu neukazoval nic.
*/
export function TaborStranka({
  tabor,
  meta,
}: {
  tabor: CampPage;
  meta: CampMeta;
}) {
  const program =
    tabor.dayProgram.length > 0
      ? tabor.dayProgram
      : meta.dailySchedule.map((s) => `${s.time} ${s.activity}`);

  /*
    Tři tábory nemají vlastní text — na starém webu stránku neměly.
    Než je klient dopíše, zastoupí je popis zaměření, aby stránka
    nezačínala rovnou rozpisem dne.
  */
  const uvod = [tabor.intro, tabor.description]
    .map((t) => t.trim())
    .filter(Boolean)
    .concat(
      tabor.intro.trim() || tabor.description.trim()
        ? []
        : [tabor.categorySummary.trim()],
    )
    .filter(Boolean)
    .join("\n\n")
    .split(/\n\s*\n/)
    .map((o) => o.trim())
    .filter(Boolean);

  /*
    Cena tohohle tábora má přednost před orientační cenou zaměření —
    jinak by v hlavičce svítilo „od 4 400" u tábora za 4 300.
  */
  const cena = tabor.priceNote.split("\n")[0]?.trim() || tabor.priceFrom;

  const terminy = tabor.schedule
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean);

  return (
    <>
      {/* Nadpis a cesta zpět */}
      <section className="relative pt-8 sm:pt-12 pb-6">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/primestske-tabory"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Zpět na příměstské tábory
          </Link>

          <div className="mt-6 text-center">
            <SectionPill tone="lilac" icon={<Sun className="h-3.5 w-3.5" />}>
              {tabor.categoryLabel}
            </SectionPill>
            <HighlightedHeading as="h1" size="section" className="mt-5">
              {tabor.location}
            </HighlightedHeading>

            {/* Rychlé údaje — to, na co se rodiče ptají nejdřív */}
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {tabor.venueShort && (
                <Udaj ikona={<MapPin className="size-4" />}>
                  {tabor.venueShort}
                </Udaj>
              )}
              {tabor.ageRange && (
                <Udaj ikona={<Sparkles className="size-4" />}>
                  {tabor.ageRange}
                </Udaj>
              )}
              {cena && (
                <Udaj ikona={<CreditCard className="size-4" />}>{cena}</Udaj>
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Úvod */}
      {uvod.length > 0 && (
        <section className="pb-10">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-10">
            {uvod.map((odstavec) => (
              <SectionLead key={odstavec} className="mt-0 mb-4 last:mb-0">
                {odstavec}
              </SectionLead>
            ))}
          </div>
        </section>
      )}

      {/* Přihlášení — nahoře i dole, ať se za ním nemusí rolovat */}
      <Prihlaska tabor={tabor} />

      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
          {tabor.activities.length > 0 && (
            <Blok nadpis="Co se na táboře dělá">
              <ul className="space-y-2.5">
                {tabor.activities.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-2 text-[15px] leading-relaxed text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-cta-green" />
                    {a}
                  </li>
                ))}
              </ul>
            </Blok>
          )}

          {program.length > 0 && (
            <Blok nadpis="Jak vypadá den" ikona={<Clock className="size-4" />}>
              <ol className="divide-y divide-foreground/10">
                {program.map((r) => (
                  <li
                    key={r}
                    className="py-2 text-[15px] leading-relaxed text-muted-foreground"
                  >
                    {r}
                  </li>
                ))}
              </ol>
              {tabor.dayProgram.length === 0 && (
                <p className="mt-4 text-[13px] italic text-muted-foreground">
                  Orientační program, přesný rozpis dostanete e-mailem po
                  registraci.
                </p>
              )}
            </Blok>
          )}

          {tabor.venueDescription && (
            <Blok nadpis="Popis lokality" ikona={<MapPin className="size-4" />}>
              {tabor.venueDescription
                .split(/\n\s*\n/)
                .map((o) => o.trim())
                .filter(Boolean)
                .map((o) => (
                  <p
                    key={o}
                    className="mt-3 text-[15px] leading-relaxed text-muted-foreground first:mt-0"
                  >
                    {o}
                  </p>
                ))}
            </Blok>
          )}

          {terminy.length > 0 && (
            <Blok
              nadpis="Termíny"
              ikona={<CalendarDays className="size-4" />}
            >
              <ul className="flex flex-wrap gap-2">
                {terminy.map((t) => (
                  <li
                    key={t}
                    className="rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3.5 py-2 text-[14.5px] font-semibold tabular-nums text-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Blok>
          )}

          {tabor.reasons.length > 0 && (
            <Blok nadpis="Proč se zúčastnit" className="lg:col-span-2">
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {tabor.reasons.map((r) => (
                  <li
                    key={r}
                    className="flex items-start gap-2 text-[15px] leading-relaxed text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-cta-green" />
                    {r}
                  </li>
                ))}
              </ul>
            </Blok>
          )}
        </div>

        {/* Cena — společná pravidla plus to, co má tábor navíc */}
        <section className="pb-12 sm:pb-16">
          <HighlightedHeading as="h2" size="h2" className="mb-8">
            Co je v ceně
          </HighlightedHeading>
          <div className="rounded-[28px] border-[1.5px] border-foreground/90 bg-white p-7 sm:p-10">
            {cena && (
              <div className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <CreditCard className="size-6" />
                <span className="font-display text-2xl font-semibold sm:text-3xl">
                  {cena}
                </span>
                {tabor.priceNote.split("\n").slice(1).map((r) => (
                  <span key={r} className="text-[14px] text-muted-foreground">
                    {r}
                  </span>
                ))}
              </div>
            )}
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mb-3 font-semibold text-foreground">
                  Cena zahrnuje
                </p>
                <ul className="space-y-2.5">
                  {meta.priceIncludes.map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[15px] text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-cta-green" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 font-semibold text-foreground">
                  Cena nezahrnuje
                </p>
                <ul className="space-y-2.5">
                  {meta.priceExcludes.map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[15px] text-muted-foreground"
                    >
                      <X className="mt-0.5 size-4 shrink-0 text-cat-pink" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {meta.priceNotes.length > 0 && (
              <ul className="mt-8 space-y-1.5 border-t-[1.5px] border-foreground/10 pt-6">
                {meta.priceNotes.map((n) => (
                  <li key={n} className="text-[14px] text-muted-foreground">
                    {n}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {tabor.supportNote && (
            <p className="mt-5 text-center text-[14px] text-muted-foreground">
              {tabor.supportNote}
            </p>
          )}
        </section>
      </div>

      <Prihlaska tabor={tabor} />
    </>
  );
}

function Udaj({
  ikona,
  children,
}: {
  ikona: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3.5 py-2 text-[14.5px] font-semibold text-foreground">
      <span className="text-muted-foreground">{ikona}</span>
      {children}
    </li>
  );
}

function Blok({
  nadpis,
  ikona,
  className,
  children,
}: {
  nadpis: string;
  ikona?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={className}>
      <h2 className="mb-4 flex items-center gap-2 font-display text-[19px] font-semibold text-foreground">
        {ikona && <span className="text-muted-foreground">{ikona}</span>}
        {nadpis}
      </h2>
      {children}
    </section>
  );
}

/*
  Přihlašovací pruh. Bez odkazu na přihlášku se místo tlačítka ukáže
  kontakt — prázdné tlačítko, které nikam nevede, je horší než žádné.
*/
function Prihlaska({ tabor }: { tabor: CampPage }) {
  return (
    <section className="bg-brand-yellow/25 py-9">
      <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-center gap-4 px-4 text-center sm:px-6 lg:px-10">
        {tabor.registrationLink ? (
          <a
            href={tabor.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-brand-yellow px-7 py-3.5 text-[15.5px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-brand-yellow"
          >
            Přihlásit na tábor
            <ArrowRight className="size-4" />
          </a>
        ) : (
          <p className="text-[15px] text-muted-foreground">
            Přihlášky na tento tábor teprve otevíráme — napište nám na{" "}
            <a
              href="mailto:tabor@inlineskola.cz"
              className="font-semibold text-foreground underline underline-offset-2"
            >
              tabor@inlineskola.cz
            </a>
            .
          </p>
        )}
        <Link
          href="/primestske-tabory"
          className="inline-flex items-center gap-2 rounded-[10px] border-2 border-foreground bg-white px-7 py-3.5 text-[15.5px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-white"
        >
          Další tábory
        </Link>
      </div>
    </section>
  );
}
