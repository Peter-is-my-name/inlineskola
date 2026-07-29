import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin, Layers } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminSports } from "@/lib/admin/sports";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { StatusBadge } from "@/components/admin/ui/Panel";

export const metadata: Metadata = {
  title: "Sporty a kurzy | Správa webu",
  robots: { index: false, follow: false },
};

export default async function SportyPage() {
  const [user, sporty, overview] = await Promise.all([
    requireUser(),
    getAdminSports(),
    getAdminOverview(),
  ]);

  return (
    <>
      <AdminTopBar
        title="Sporty a kurzy"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1100px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Sporty a kurzy" },
          ]}
          title="Sporty a kurzy"
          description="Každý sport má svou stránku s cíli, typy kurzů a lokalitami. Nejčastěji tu budete měnit termíny a odkazy na přihlášky."
        />

        <ul className="grid gap-3 sm:grid-cols-2">
          {sporty.map((s) => (
            <li key={s.id}>
              <Link
                href={`/admin/sporty/${s.slug}`}
                className="group flex h-full items-center gap-4 rounded-[14px] border-[1.5px] border-foreground/12 bg-white px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.4)]"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-foreground/15 bg-brand-yellow/45">
                  <Image
                    src={s.iconPath}
                    alt=""
                    width={30}
                    height={30}
                    className="size-[30px] object-contain"
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[16px] font-semibold text-foreground">
                      {s.zobrazene.label}
                    </span>
                    {s.rozpracovane > 0 && <StatusBadge status="draft" />}
                    {!s.isActive && (
                      <span className="rounded-[8px] border-[1.5px] border-foreground/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                        Skrytý
                      </span>
                    )}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="size-3.5" />
                      {s.pocetTypov} {sklonuj(s.pocetTypov, "typ", "typy", "typů")}{" "}
                      kurzu
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" />
                      {s.pocetLokalit}{" "}
                      {sklonuj(s.pocetLokalit, "lokalita", "lokality", "lokalit")}
                    </span>
                  </span>
                </span>

                <ChevronRight className="size-5 shrink-0 text-foreground/30 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** České skloňování po číslovce — 1 lokalita, 2 lokality, 5 lokalit. */
function sklonuj(n: number, jedna: string, dve: string, viac: string) {
  if (n === 1) return jedna;
  if (n >= 2 && n <= 4) return dve;
  return viac;
}
