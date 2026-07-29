import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Clock, PencilLine } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminOverview, getRecentChanges } from "@/lib/content/admin-stats";
import { NAZVY_ENTIT, NAZVY_AKCII } from "@/lib/admin/historia";
import { AdminTopBar } from "@/components/admin/AdminTopBar";

export const metadata: Metadata = {
  title: "Přehled | Správa webu",
  robots: { index: false, follow: false },
};

/*
  Prehľad.

  Zámerne BEZ štatistických kariet a grafov — nie je čo merať a boli by to
  len dekoratívne výplne. Namiesto toho odpovedá na tri otázky, ktoré
  klient reálne má: Čo mám rozpracované? Kam idem? Čo sa naposledy zmenilo?
*/
export default async function PrehladPage() {
  const [user, overview, recent] = await Promise.all([
    requireUser(),
    getAdminOverview(),
    getRecentChanges(),
  ]);

  const krstneMeno = user.fullName?.split(" ")[0] ?? "";
  const maRozpracovane = overview.unpublished > 0;

  return (
    <>
      <AdminTopBar
        title="Přehled"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1100px] px-6 py-8">
        <div>
          <h2 className="font-display text-[28px] font-semibold leading-tight text-foreground">
            Vítejte{krstneMeno ? `, ${krstneMeno}` : ""}
          </h2>
          <p className="mt-1.5 text-[15px] text-muted-foreground">
            Odsud spravujete obsah webu — kurzy, termíny, ceny, fotky i texty.
          </p>
        </div>

        {/* Stav publikování */}
        <section className="mt-7">
          {maRozpracovane ? (
            <div className="rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <PencilLine className="mt-0.5 size-5 shrink-0" />
                  <div>
                    <p className="text-[15px] font-semibold text-foreground">
                      Máte {overview.unpublished} nepublikovaných změn
                    </p>
                    <p className="mt-0.5 text-[13px] text-foreground/70">
                      Úpravy jsou uložené, ale na webu je zatím původní verze.
                    </p>
                  </div>
                </div>
                <Link
                  href="/admin/zmeny"
                  className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-foreground bg-white px-4 py-2 text-[14px] font-semibold text-foreground transition-all hover:-translate-y-0.5"
                >
                  Zkontrolovat a publikovat <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-foreground/15 bg-white px-5 py-4">
              <span className="inline-flex size-8 items-center justify-center rounded-full border-[1.5px] border-foreground bg-cta-green">
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  Vše je publikováno
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  Web ukazuje aktuální obsah. Žádné rozpracované úpravy.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Sekcie obsahu */}
        <section className="mt-9">
          <h3 className="font-display text-[17px] font-semibold text-foreground">
            Obsah webu
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {overview.sections.map((s) => (
              <Link
                key={s.key}
                href={s.href}
                className="group flex items-center gap-4 rounded-[14px] border-[1.5px] border-foreground/15 bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_14px_28px_-18px_rgba(0,0,0,0.35)]"
              >
                <span className={`flex size-16 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-foreground/80 ${s.tint}`}>
                  <Image
                    src={s.icon}
                    alt=""
                    aria-hidden
                    width={56}
                    height={56}
                    className="h-11 w-auto"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold text-foreground">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {s.count} {popisPoctu(s.key, s.count)}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-foreground/30 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </section>

        {/* Posledné zmeny */}
        <section className="mt-9 pb-10">
          <h3 className="font-display text-[17px] font-semibold text-foreground">
            Poslední změny
          </h3>
          <div className="mt-4 rounded-[14px] border-[1.5px] border-foreground/15 bg-white">
            {recent.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-10 text-center">
                <Image
                  src="/illustrations/hero-purple-skater.svg"
                  alt=""
                  aria-hidden
                  width={110}
                  height={90}
                  className="h-auto w-[92px] opacity-70"
                />
                <p className="mt-4 text-[15px] font-semibold text-foreground">
                  Zatím žádné úpravy
                </p>
                <p className="mt-1 max-w-[42ch] text-[13px] text-muted-foreground">
                  Jakmile začnete web upravovat, uvidíte tu přehled toho, co
                  se změnilo a kdy.
                </p>
              </div>
            ) : (
              <ul className="divide-y-[1.5px] divide-foreground/10">
                {recent.map((z) => (
                  <li
                    key={z.id}
                    className="flex items-center gap-3 px-5 py-3.5 text-[14px]"
                  >
                    <Clock className="size-4 shrink-0 text-muted-foreground" />
                    <span className="font-medium text-foreground">
                      {NAZVY_ENTIT[z.entity] ?? z.entity}
                    </span>
                    <span className="text-muted-foreground">
                      {NAZVY_AKCII[z.action] ?? z.action}
                    </span>
                    <span className="ml-auto text-[13px] text-muted-foreground">
                      {z.author ?? "—"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

/** České skloňování podle počtu. */
function popisPoctu(key: string, n: number): string {
  const tvary: Record<string, [string, string, string]> = {
    sporty: ["lokalita kurzů", "lokality kurzů", "lokalit kurzů"],
    tabory: ["lokalita", "lokality", "lokalit"],
    galerie: ["album", "alba", "alb"],
    tym: ["člen", "členové", "členů"],
  };
  const [jeden, malo, vela] = tvary[key] ?? ["položka", "položky", "položek"];
  if (n === 1) return jeden;
  if (n >= 2 && n <= 4) return malo;
  return vela;
}
