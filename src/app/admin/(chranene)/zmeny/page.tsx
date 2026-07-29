import type { Metadata } from "next";
import { History, Undo2 } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getHistoriu, getVerzie } from "@/lib/admin/historia";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader, EmptyState } from "@/components/admin/ui/Panel";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { obnovVerziu } from "./actions";

export const metadata: Metadata = {
  title: "Historie změn | Správa webu",
  robots: { index: false, follow: false },
};

export default async function ZmenyPage() {
  const [user, overview, historia, verzie] = await Promise.all([
    requireUser(),
    getAdminOverview(),
    getHistoriu(),
    getVerzie(),
  ]);

  return (
    <>
      <AdminTopBar
        title="Historie změn"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1000px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Historie změn" },
          ]}
          title="Historie změn"
          description="Co se kdy na webu změnilo a kdo to udělal. Když něco přepíšete omylem, můžete se vrátit ke starší verzi."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <Panel>
            <PanelHeader
              title="Co se dělo"
              description="Od nejnovější změny."
            />
            {historia.length === 0 ? (
              <EmptyState
                title="Zatím se nic nezměnilo"
                description="Jakmile začnete upravovat obsah, uvidíte tu záznam o každé změně."
              />
            ) : (
              <ol className="divide-y-[1.5px] divide-foreground/10">
                {historia.map((z) => (
                  <li key={z.id} className="flex gap-3 px-5 py-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-yellow ring-[1.5px] ring-foreground/40" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] text-foreground">
                        <strong className="font-semibold">
                          {z.autor ?? "Někdo"}
                        </strong>{" "}
                        {z.akciaNazov} —{" "}
                        <span className="text-muted-foreground">
                          {z.entitaNazov}
                        </span>
                      </p>
                      {z.popis && (
                        <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
                          {z.popis}
                        </p>
                      )}
                      <p className="mt-0.5 text-[12px] text-muted-foreground">
                        {formatujCas(z.kedy)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Panel>

          <Panel className="h-fit">
            <PanelHeader
              title="Starší verze"
              description="Stavy, které byly na webu před zveřejněním."
            />
            {verzie.length === 0 ? (
              <EmptyState
                title="Žádné starší verze"
                description="Verze vzniká při každém zveřejnění změny."
              />
            ) : (
              <ul className="divide-y-[1.5px] divide-foreground/10">
                {verzie.map((v) => (
                  <li key={v.id} className="px-4 py-3">
                    <p className="text-[13.5px] font-semibold text-foreground">
                      {v.nazov}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">
                      {v.entitaNazov} · {formatujCas(v.kedy)}
                    </p>
                    <form action={obnovVerziu} className="mt-2">
                      <input type="hidden" name="verziaId" value={v.id} />
                      <ConfirmSubmit
                        nadpis={`Vrátit „${v.nazov}“ do starší verze?`}
                        popis="Současný stav se uloží, takže se dá vrátit i tenhle krok. Na webu se změna projeví hned."
                        potvrdit="Vrátit verzi"
                        variant="secondary"
                      >
                        <Undo2 className="size-3.5" />
                        Vrátit tuhle verzi
                      </ConfirmSubmit>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <p className="mt-6 flex items-start gap-2 text-[13px] text-muted-foreground">
          <History className="mt-0.5 size-4 shrink-0" />
          Historie se ukládá automaticky. Není potřeba nic nastavovat ani
          zálohovat ručně.
        </p>
      </div>
    </>
  );
}

/*
  Čas v češtine a v pražskom pásme.

  Formátuje sa na serveri s pevným pásmom — bez toho by sa serverový a
  klientský render rozišli a React by hlásil nesúlad.
*/
const FORMAT = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Prague",
});

function formatujCas(iso: string) {
  return FORMAT.format(new Date(iso));
}
