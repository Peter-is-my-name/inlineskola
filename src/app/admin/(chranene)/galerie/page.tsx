import type { Metadata } from "next";
import { Rocket, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminGalerie } from "@/lib/admin/galerie";
import { getMedia } from "@/lib/admin/media";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { ZoznamPoloziek } from "@/components/admin/ui/ZoznamPoloziek";
import { NahladAlba } from "./NahladAlba";
import {
  ulozAlbum,
  pridajAlbum,
  zmazAlbum,
  zmenPoradieAlb,
  publikujGalerii,
} from "./actions";

export const metadata: Metadata = {
  title: "Fotogalerie | Správa webu",
  robots: { index: false, follow: false },
};

export default async function GaleriePage() {
  const [user, kategorie, media, overview] = await Promise.all([
    requireUser(),
    getAdminGalerie(),
    getMedia(),
    getAdminOverview(),
  ]);

  const vsetkyAlba = kategorie.flatMap((k) => k.alba);
  const cakajuce = vsetkyAlba.filter(
    (a) => a.maKoncept || !a.isPublished,
  ).length;
  const bezNahladu = vsetkyAlba.filter((a) => !a.nahlad).length;

  return (
    <>
      <AdminTopBar
        title="Fotogalerie"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1000px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Fotogalerie" },
          ]}
          title="Fotogalerie"
          description={
            bezNahladu > 0
              ? `Alba odkazují na Rajče. U ${bezNahladu} alb chybí náhledová fotka — bez ní je dlaždice prázdná.`
              : "Alba odkazují na Rajče. Náhledová fotka určuje, jak dlaždice vypadá."
          }
          actions={
            <a
              href="/galerie"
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
                  Na webu je zatím původní verze.
                </p>
              </div>
              <form action={publikujGalerii}>
                <Button type="submit" variant="primary" size="sm">
                  <Rocket className="size-3.5" />
                  Publikovat vše
                </Button>
              </form>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {kategorie.map((k) => (
            <Panel key={k.id}>
              <PanelHeader
                title={k.label}
                description={`${k.alba.length} ${k.alba.length === 1 ? "album" : k.alba.length <= 4 ? "alba" : "alb"}`}
              />
              <div className="p-5">
                <ZoznamPoloziek
                  zoznam="gallery_albums"
                  polozky={k.alba}
                  ulozAkcia={ulozAlbum}
                  pridajAkcia={pridajAlbum}
                  zmazAkcia={zmazAlbum}
                  poradieAkcia={zmenPoradieAlb}
                  skryte={{ rodicId: k.id }}
                  prazdneHlasenie="V téhle kategorii zatím není žádné album."
                  doplnky={Object.fromEntries(
                    k.alba.map((a) => [
                      a.id,
                      <NahladAlba
                        key={a.id}
                        albumId={a.id}
                        aktualny={a.nahlad}
                        media={media}
                      />,
                    ]),
                  )}
                />
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </>
  );
}
