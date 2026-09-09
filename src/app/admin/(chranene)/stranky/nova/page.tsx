import type { Metadata } from "next";
import { requireUser } from "@/lib/auth/dal";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { SABLONY } from "@/lib/admin/stranky-spec";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { NovaStrankaForm } from "./NovaStrankaForm";

export const metadata: Metadata = {
  title: "Nová stránka | Správa webu",
  robots: { index: false, follow: false },
};

/*
  Nová stránka podle šablony.

  Statická cesta /admin/stranky/nova má přednost před [...slug], takže
  se nesplete se stránkou, která by se náhodou jmenovala „nova".
*/
export default async function NovaStrankaPage() {
  const [user, overview] = await Promise.all([requireUser(), getAdminOverview()]);

  const sablony = Object.entries(SABLONY).map(([kluc, s]) => ({
    kluc,
    nazov: s.nazov,
    popis: s.popis,
    prefix: s.prefix,
  }));

  return (
    <>
      <AdminTopBar title="Nová stránka" user={user} unpublished={overview.unpublished} />

      <div className="mx-auto max-w-[800px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Stránky", href: "/admin/stranky" },
            { label: "Nová stránka" },
          ]}
          title="Nová stránka"
          description="Vyberte šablonu a pojmenujte stránku. Texty, karty a odrážky doplníte hned potom."
        />

        <NovaStrankaForm sablony={sablony} />
      </div>
    </>
  );
}
