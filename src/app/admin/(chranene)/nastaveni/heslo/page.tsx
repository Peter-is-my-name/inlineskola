import type { Metadata } from "next";
import { requireUser } from "@/lib/auth/dal";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { HesloForm } from "./HesloForm";

export const metadata: Metadata = {
  title: "Změna hesla | Správa webu",
  robots: { index: false, follow: false },
};

export default async function HesloPage() {
  const [user, overview] = await Promise.all([
    requireUser(),
    getAdminOverview(),
  ]);

  return (
    <>
      <AdminTopBar
        title="Změna hesla"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[560px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Nastavení", href: "/admin/nastaveni" },
            { label: "Změna hesla" },
          ]}
          title="Změna hesla"
          description="Po změně zůstanete přihlášeni. Na ostatních zařízeních se budete muset přihlásit znovu."
        />

        <Panel>
          <PanelHeader title="Nové heslo" />
          <HesloForm />
        </Panel>
      </div>
    </>
  );
}
