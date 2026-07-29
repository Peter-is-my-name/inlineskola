import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rocket, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminSport } from "@/lib/admin/sports";
import { getMedia } from "@/lib/admin/media";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { ZakladneUdaje } from "./ZakladneUdaje";
import { UvodnyBlok } from "./UvodnyBlok";
import { Ciele } from "./Ciele";
import { TypyKurzov } from "./TypyKurzov";
import { publikujCelySport } from "../actions";

export const metadata: Metadata = {
  title: "Úprava sportu | Správa webu",
  robots: { index: false, follow: false },
};

export default async function SportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [user, sport, media, overview] = await Promise.all([
    requireUser(),
    getAdminSport(slug),
    getMedia(),
    getAdminOverview(),
  ]);

  if (!sport) notFound();

  // Kolik věcí čeká na zveřejnění — hlavní údaj pro publikační pruh
  const cakajuce =
    (sport.maKoncept ? 1 : 0) +
    (sport.detail?.maKoncept ? 1 : 0) +
    sport.ciele.filter((c) => c.maKoncept).length +
    sport.typy.filter((t) => t.maKoncept || !t.isPublished).length +
    sport.typy.flatMap((t) => t.lokality).filter((l) => l.maKoncept || !l.isPublished)
      .length;

  return (
    <>
      <AdminTopBar
        title={sport.zobrazene.label}
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1000px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Sporty a kurzy", href: "/admin/sporty" },
            { label: sport.zobrazene.label },
          ]}
          title={sport.zobrazene.label}
          description="Vše, co se zobrazuje na stránce tohoto sportu."
          actions={
            <a
              href={`/sporty/${sport.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3 py-1.5 text-[13px] font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground"
            >
              <ExternalLink className="size-3.5" />
              Zobrazit stránku
            </a>
          }
        />

        {cakajuce > 0 && (
          <div className="mb-6 rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  {cakajuce}{" "}
                  {cakajuce === 1
                    ? "změna čeká"
                    : cakajuce <= 4
                      ? "změny čekají"
                      : "změn čeká"}{" "}
                  na zveřejnění
                </p>
                <p className="mt-0.5 text-[13px] text-foreground/70">
                  Na webu je zatím původní verze. Zveřejněte je najednou, až
                  bude sezóna hotová.
                </p>
              </div>
              <form action={publikujCelySport}>
                <input type="hidden" name="sportId" value={sport.id} />
                <input type="hidden" name="slug" value={sport.slug} />
                <Button type="submit" variant="primary" size="sm">
                  <Rocket className="size-3.5" />
                  Publikovat vše
                </Button>
              </form>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <Panel>
            <PanelHeader title="Základní údaje" />
            <ZakladneUdaje sport={sport} />
          </Panel>

          <Panel>
            <PanelHeader
              title="Úvodní blok"
              description="Nadpis, popis, obrázek a video v horní části stránky."
            />
            <UvodnyBlok sport={sport} media={media} />
          </Panel>

          <Panel>
            <PanelHeader
              title="Cíle kurzu"
              description="Barevné štítky s tím, co se děti naučí."
            />
            <Ciele ciele={sport.ciele} sportId={sport.id} slug={sport.slug} />
          </Panel>

          <Panel>
            <PanelHeader
              title="Typy kurzů a lokality"
              description="Termíny, ceny a odkazy na přihlášky. Tuhle část budete měnit nejčastěji."
            />
            <TypyKurzov typy={sport.typy} sportId={sport.id} slug={sport.slug} />
          </Panel>
        </div>
      </div>
    </>
  );
}
