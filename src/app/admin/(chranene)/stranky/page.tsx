import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminStranky } from "@/lib/admin/stranky";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { StatusBadge } from "@/components/admin/ui/Panel";

export const metadata: Metadata = {
  title: "Stránky | Správa webu",
  robots: { index: false, follow: false },
};

export default async function StrankyPage() {
  const [user, stranky, overview] = await Promise.all([
    requireUser(),
    getAdminStranky(),
    getAdminOverview(),
  ]);

  return (
    <>
      <AdminTopBar
        title="Stránky"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1000px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Stránky" },
          ]}
          title="Stránky"
          description="Texty na jednotlivých podstránkách. Vzhled, barvy a ilustrace zůstávají — měníte jen to, co je napsané."
        />

        <ul className="grid gap-3 sm:grid-cols-2">
          {stranky.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/admin/stranky/${s.slug}`}
                className="group flex h-full items-center gap-4 rounded-[14px] border-[1.5px] border-foreground/12 bg-white px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.4)]"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-foreground/15 bg-cat-lilac/50">
                  <FileText className="size-5 text-foreground" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15.5px] font-semibold text-foreground">
                      {s.nazov}
                    </span>
                    {s.maKoncept && <StatusBadge status="draft" />}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-muted-foreground">
                    {s.popis}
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
