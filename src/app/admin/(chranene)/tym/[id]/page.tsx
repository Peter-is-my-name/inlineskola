import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Undo2, Rocket, Trash2, Eye, EyeOff } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminTeamMember } from "@/lib/admin/team";
import { getMedia } from "@/lib/admin/media";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { ClenForm } from "./ClenForm";
import { FotkaClena } from "./FotkaClena";
import {
  publikujClena,
  zahodZmenyClena,
  zmazClena,
  prepniViditelnostClena,
} from "../actions";

export const metadata: Metadata = {
  title: "Úprava člena týmu | Správa webu",
  robots: { index: false, follow: false },
};

export default async function ClenPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [user, clen, overview, media] = await Promise.all([
    requireUser(),
    getAdminTeamMember(id),
    getAdminOverview(),
    getMedia(),
  ]);

  if (!clen) notFound();

  const jeVedenie = clen.memberType === "leadership";

  return (
    <>
      <AdminTopBar
        title="Úprava člena"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[900px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Náš tým", href: "/admin/tym" },
            { label: clen.zobrazene.name },
          ]}
          title={clen.zobrazene.name}
          description={jeVedenie ? "Vedení školy" : "Instruktor"}
        />

        {/* Pruh publikovania — objaví sa len keď je čo publikovať */}
        {clen.maKoncept && (
          <div className="mb-6 rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  Máte tu rozpracované změny
                </p>
                <p className="mt-0.5 text-[13px] text-foreground/70">
                  Na webu je zatím původní verze. Publikováním se změny
                  projeví návštěvníkům.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <form action={zahodZmenyClena}>
                  <input type="hidden" name="id" value={clen.id} />
                  <ConfirmSubmit
                    nadpis="Zahodit rozpracované změny?"
                    popis="Vrátíte se k verzi, která je právě na webu. Rozpracované úpravy se nedají obnovit."
                    potvrdit="Zahodit změny"
                    tonNebezpecny
                  >
                    <Undo2 className="size-3.5" />
                    Zahodit změny
                  </ConfirmSubmit>
                </form>
                <form action={publikujClena}>
                  <input type="hidden" name="id" value={clen.id} />
                  <Button type="submit" variant="primary" size="sm">
                    <Rocket className="size-3.5" />
                    Publikovat
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Fotka */}
          <Panel className="h-fit">
            <PanelHeader title="Fotka" />
            <div className="p-5">
              <FotkaClena
                clenId={clen.id}
                aktualna={
                  clen.photoMediaId && clen.photoUrl
                    ? {
                        id: clen.photoMediaId,
                        url: clen.photoUrl,
                        alt: clen.zobrazene.name,
                      }
                    : null
                }
                media={media}
              />
              <p className="mt-3 text-center text-[12px] text-muted-foreground">
                Nejlépe vypadá čtvercová fotka obličeje.
              </p>
            </div>
          </Panel>

          {/* Údaje */}
          <div className="space-y-6">
            <Panel>
              <PanelHeader title="Údaje" />
              <div className="p-5">
                <ClenForm clen={clen} />
              </div>
            </Panel>

            <Panel>
              <PanelHeader
                title="Zobrazení na webu"
                description="Skrytí je vratné — text i fotka zůstanou uložené."
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <p className="text-[14px] text-foreground">
                  {clen.isPublished ? (
                    <>
                      Momentálně je <strong>vidět</strong> na stránce O nás.
                    </>
                  ) : (
                    <>
                      Momentálně je <strong>skrytý</strong> — návštěvníci ho
                      nevidí.
                    </>
                  )}
                </p>
                <form action={prepniViditelnostClena}>
                  <input type="hidden" name="id" value={clen.id} />
                  <input
                    type="hidden"
                    name="zobrazit"
                    value={clen.isPublished ? "0" : "1"}
                  />
                  <Button type="submit" variant="secondary" size="sm">
                    {clen.isPublished ? (
                      <>
                        <EyeOff className="size-3.5" />
                        Skrýt z webu
                      </>
                    ) : (
                      <>
                        <Eye className="size-3.5" />
                        Zobrazit na webu
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Odebrat ze seznamu" />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <p className="max-w-[420px] text-[13px] text-muted-foreground">
                  Pokud už s vámi člověk nespolupracuje. Pokud jde jen o
                  dočasnou pauzu, použijte raději skrytí výše.
                </p>
                <form action={zmazClena}>
                  <input type="hidden" name="id" value={clen.id} />
                  <ConfirmSubmit
                    nadpis={`Odebrat ${clen.zobrazene.name}?`}
                    popis="Člen zmizí ze stránky O nás. Záznam se archivuje, ale z panelu už ho neuvidíte."
                    potvrdit="Odebrat"
                    variant="danger"
                    tonNebezpecny
                  >
                    <Trash2 className="size-3.5" />
                    Odebrat člena
                  </ConfirmSubmit>
                </form>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </>
  );
}
