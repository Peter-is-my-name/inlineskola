import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminTeam } from "@/lib/admin/team";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader, EmptyState } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { pridajClena } from "./actions";
import { ZoznamClenov } from "./ZoznamClenov";

export const metadata: Metadata = {
  title: "Náš tým | Správa webu",
  robots: { index: false, follow: false },
};

export default async function TymPage() {
  const [user, tim, overview] = await Promise.all([
    requireUser(),
    getAdminTeam(),
    getAdminOverview(),
  ]);

  return (
    <>
      <AdminTopBar title="Náš tým" user={user} unpublished={overview.unpublished} />

      <div className="mx-auto max-w-[1100px] px-6 py-8">
        <PageHeader
          breadcrumbs={[{ label: "Přehled", href: "/admin" }, { label: "Náš tým" }]}
          title="Náš tým"
          description="Vedení školy a instruktoři, kteří se zobrazují na stránce O nás. Pořadí odpovídá pořadí na webu."
        />

        <Panel className="mb-6">
          <PanelHeader
            title="Vedení školy"
            description={`${tim.vedenie.length} osoby — zobrazují se s fotkou i popisem`}
            actions={
              <form action={pridajClena}>
                <input type="hidden" name="typ" value="leadership" />
                <Button type="submit" variant="secondary" size="sm">
                  <Plus className="size-3.5" />
                  Přidat
                </Button>
              </form>
            }
          />
          {tim.vedenie.length === 0 ? (
            <EmptyState
              title="Zatím tu nikdo není"
              description="Přidejte členy vedení, aby se zobrazili na stránce O nás."
            />
          ) : (
            <ZoznamClenov clenovia={tim.vedenie} sPopisom />
          )}
        </Panel>

        <Panel>
          <PanelHeader
            title="Instruktoři"
            description={`${tim.instruktori.length} osob — zobrazují se s fotkou a jménem`}
            actions={
              <form action={pridajClena}>
                <input type="hidden" name="typ" value="instructor" />
                <Button type="submit" variant="secondary" size="sm">
                  <Plus className="size-3.5" />
                  Přidat
                </Button>
              </form>
            }
          />
          {tim.instruktori.length === 0 ? (
            <EmptyState
              title="Zatím tu nikdo není"
              description="Přidejte instruktory, aby se zobrazili na stránce O nás."
            />
          ) : (
            <ZoznamClenov clenovia={tim.instruktori} />
          )}
        </Panel>
      </div>
    </>
  );
}
