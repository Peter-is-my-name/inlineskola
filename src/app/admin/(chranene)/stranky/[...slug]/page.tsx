import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rocket, Undo2, ExternalLink, Eye, EyeOff, Trash2 } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminStranku } from "@/lib/admin/stranky";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Button } from "@/components/admin/ui/Button";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { ZoznamPoloziek } from "@/components/admin/ui/ZoznamPoloziek";
import { getKartyStranky } from "@/lib/admin/karty";
import { StrankaForm } from "./StrankaForm";
import {
  publikujStranku,
  zahodStranku,
  ulozKartu,
  pridajKartu,
  zmazKartu,
  zmenPoradieKariet,
  prepniViditelnostStranky,
  zmazStranku,
} from "../actions";

export const metadata: Metadata = {
  title: "Úprava stránky | Správa webu",
  robots: { index: false, follow: false },
};

/*
  Adresa stránky může mít víc částí — podstránky „Dále nabízíme" mají slug
  ve tvaru `dale-nabizime/bruslirna`. Proto zachytáváme celou cestu.
*/
export default async function StrankaPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const slug = (await params).slug.join("/");
  const [user, stranka, overview] = await Promise.all([
    requireUser(),
    getAdminStranku(slug),
    getAdminOverview(),
  ]);

  if (!stranka) notFound();

  // Karty načítáme jen tam, kde je stránka má.
  const karty = stranka.karty ? await getKartyStranky(slug) : null;

  /*
    Čekající změny jsou i na kartách, nejen v textech. Bez tohohle by
    klient upravil kartu, žádný pruh s tlačítkem Publikovat by se
    neobjevil a karta by se na web nikdy nedostala.
  */
  const kartyCekaji = [...(karty?.karty ?? []), ...(karty?.kroky ?? [])].some(
    (k) => k.maKoncept || !k.isPublished,
  );
  const cekaZmena = stranka.maKoncept || kartyCekaji;

  return (
    <>
      <AdminTopBar
        title={stranka.nazov}
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[900px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Stránky", href: "/admin/stranky" },
            { label: stranka.nazov },
          ]}
          title={stranka.nazov}
          description={stranka.popis}
          actions={
            stranka.isPublished ? (
            <a
              href={stranka.cesta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3 py-1.5 text-[13px] font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground"
            >
              <ExternalLink className="size-3.5" />
              Zobrazit stránku
            </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-dashed border-foreground/25 px-3 py-1.5 text-[13px] font-semibold text-muted-foreground">
                <EyeOff className="size-3.5" />
                Není na webu
              </span>
            )
          }
        />

        {/*
          Stránka, která ještě nikdy nebyla zveřejněná (nová) nebo je
          schovaná. Publikování ji zveřejní i s rozpracovanými změnami.
        */}
        {!stranka.isPublished && (
          <div className="mb-6 rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  Stránka zatím není na webu
                </p>
                <p className="mt-0.5 text-[13px] text-foreground/70">
                  Doplňte texty a karty níž. Až budete hotovi, klikněte na Publikovat — stránka se objeví i v nabídce v hlavičce.
                </p>
              </div>
              <form action={publikujStranku}>
                <input type="hidden" name="slug" value={stranka.slug} />
                <Button type="submit" variant="primary" size="sm">
                  <Rocket className="size-3.5" />
                  Publikovat
                </Button>
              </form>
            </div>
          </div>
        )}

        {stranka.isPublished && cekaZmena && (
          <div className="mb-6 rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  Máte tu rozpracované změny
                </p>
                <p className="mt-0.5 text-[13px] text-foreground/70">
                  {stranka.maKoncept && kartyCekaji
                    ? "Čekají texty i karty. Na webu je zatím původní verze."
                    : kartyCekaji
                      ? "Čekají karty. Na webu je zatím původní verze."
                      : "Na webu je zatím původní text."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {stranka.maKoncept && (
                <form action={zahodStranku}>
                  <input type="hidden" name="slug" value={stranka.slug} />
                  <ConfirmSubmit
                    nadpis="Zahodit rozpracované změny?"
                    popis="Vrátíte se k textu, který je právě na webu. Rozpracované úpravy se nedají obnovit."
                    potvrdit="Zahodit změny"
                    tonNebezpecny
                  >
                    <Undo2 className="size-3.5" />
                    Zahodit změny
                  </ConfirmSubmit>
                </form>
                )}
                <form action={publikujStranku}>
                  <input type="hidden" name="slug" value={stranka.slug} />
                  <Button type="submit" variant="primary" size="sm">
                    <Rocket className="size-3.5" />
                    Publikovat
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}

        <StrankaForm stranka={stranka} />

        {stranka.karty && karty && (
          <div className="mt-6 space-y-6">
            {stranka.karty.karta && (
              <Panel>
                <PanelHeader
                  title={stranka.karty.karta}
                  description="Karty s emoji, nadpisem a textem. Pořadí změníte přetažením."
                />
                <div className="p-5">
                  <ZoznamPoloziek
                    zoznam="page_cards"
                    polozky={karty.karty}
                    ulozAkcia={ulozKartu}
                    pridajAkcia={pridajKartu}
                    zmazAkcia={zmazKartu}
                    poradieAkcia={zmenPoradieKariet}
                    skryte={{ stranka: slug, druh: "karta" }}
                    jednotne="kartu"
                    prazdneHlasenie="Na téhle stránce zatím není žádná karta."
                  />
                </div>
              </Panel>
            )}

            {stranka.karty.krok && (
              <Panel>
                <PanelHeader
                  title={stranka.karty.krok}
                  description="Očíslované kroky. Bez vlastního čísla se očíslují podle pořadí."
                />
                <div className="p-5">
                  <ZoznamPoloziek
                    zoznam="page_cards"
                    polozky={karty.kroky}
                    ulozAkcia={ulozKartu}
                    pridajAkcia={pridajKartu}
                    zmazAkcia={zmazKartu}
                    poradieAkcia={zmenPoradieKariet}
                    skryte={{ stranka: slug, druh: "krok" }}
                    jednotne="krok"
                    prazdneHlasenie="Na téhle stránce zatím není žádný krok."
                  />
                </div>
              </Panel>
            )}
          </div>
        )}

        {/* Ovládání stránky podle šablony — skrýt, zobrazit, smazat */}
        {stranka.sablona && stranka.id && (
          <Panel className="mt-6">
            <PanelHeader
              title="Stránka"
              description={`Adresa: inlineskola.cz${stranka.cesta}`}
            />
            <div className="flex flex-wrap items-center gap-3 p-5">
              <form action={prepniViditelnostStranky}>
                <input type="hidden" name="id" value={stranka.id} />
                <input type="hidden" name="slug" value={stranka.slug} />
                <input type="hidden" name="viditelne" value={stranka.isPublished ? "0" : "1"} />
                <Button type="submit" variant="secondary" size="sm">
                  {stranka.isPublished ? (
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

              {stranka.jeSystemova ? (
                <p className="text-[13px] text-muted-foreground">
                  Tahle stránka je součástí webu od začátku — jde skrýt, ale ne smazat.
                </p>
              ) : (
                <form action={zmazStranku}>
                  <input type="hidden" name="id" value={stranka.id} />
                  <input type="hidden" name="slug" value={stranka.slug} />
                  <ConfirmSubmit
                    nadpis={`Smazat stránku „${stranka.nazov}“?`}
                    popis="Stránka i s kartami zmizí z webu, z nabídky i z administrace. Zpátky ji dostaneme jen zásahem do databáze — pokud si nejste jistí, raději ji jen skryjte."
                    potvrdit="Smazat stránku"
                    variant="ghost"
                    size="sm"
                    tonNebezpecny
                  >
                    <Trash2 className="size-3.5" />
                    Smazat stránku
                  </ConfirmSubmit>
                </form>
              )}
            </div>
          </Panel>
        )}
      </div>
    </>
  );
}
