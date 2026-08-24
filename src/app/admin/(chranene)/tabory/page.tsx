import type { Metadata } from "next";
import { Rocket, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getZoznam, getZameraniaTaborov } from "@/lib/admin/tabory";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { ZoznamPoloziek } from "@/components/admin/ui/ZoznamPoloziek";
import {
  ulozPolozku,
  pridajPolozku,
  zmazPolozku,
  zmenPoradiePolozky,
  publikujTabory,
} from "./actions";

export const metadata: Metadata = {
  title: "Příměstské tábory | Správa webu",
  robots: { index: false, follow: false },
};

export default async function TaboryPage() {
  const [user, overview, zamerania, program, ceny, karty, reference] =
    await Promise.all([
      requireUser(),
      getAdminOverview(),
      getZameraniaTaborov(),
      getZoznam("camp_schedule_items"),
      getZoznam("camp_price_items"),
      getZoznam("camp_why_cards"),
      getZoznam("testimonials"),
    ]);

  const vsetky = [
    ...zamerania.flatMap((z) => z.lokality),
    ...program,
    ...ceny,
    ...karty,
    ...reference,
  ];
  const cakajuce = vsetky.filter((p) => p.maKoncept || !p.isPublished).length;

  return (
    <>
      <AdminTopBar
        title="Příměstské tábory"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[1000px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Příměstské tábory" },
          ]}
          title="Příměstské tábory"
          description="Termíny, program dne, ceny a reference rodičů. Každý tábor tu má i vlastní stránku — rozbalte lokalitu a najdete texty, které se na ní zobrazí. Před každou sezónou tu budete měnit hlavně termíny a odkazy na přihlášky."
          actions={
            <a
              href="/primestske-tabory"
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
              <form action={publikujTabory}>
                <Button type="submit" variant="primary" size="sm">
                  <Rocket className="size-3.5" />
                  Publikovat vše
                </Button>
              </form>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {zamerania.map((z) => (
            <Panel key={z.id}>
              <PanelHeader
                title={z.label}
                description="Termíny a místa pro toto zaměření. Rozbalením lokality se dostanete i k textům její vlastní stránky."
              />
              <div className="p-5">
                <ZoznamPoloziek
                  zoznam="camp_locations"
                  polozky={z.lokality}
                  ulozAkcia={ulozPolozku}
                  pridajAkcia={pridajPolozku}
                  zmazAkcia={zmazPolozku}
                  poradieAkcia={zmenPoradiePolozky}
                  skryte={{ rodicId: z.id, rodicStlpec: "category_id" }}
                  prazdneHlasenie="Pro tohle zaměření zatím není vypsaný žádný termín."
                />
              </div>
            </Panel>
          ))}

          <Panel>
            <PanelHeader
              title="Program dne"
              description="Časový harmonogram, který se zobrazuje na časové ose."
            />
            <div className="p-5">
              <ZoznamPoloziek
                zoznam="camp_schedule_items"
                polozky={program}
                ulozAkcia={ulozPolozku}
                pridajAkcia={pridajPolozku}
                zmazAkcia={zmazPolozku}
                poradieAkcia={zmenPoradiePolozky}
              />
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Co cena zahrnuje"
              description="Odrážky u ceny tábora."
            />
            <div className="p-5">
              <ZoznamPoloziek
                zoznam="camp_price_items"
                polozky={ceny}
                ulozAkcia={ulozPolozku}
                pridajAkcia={pridajPolozku}
                zmazAkcia={zmazPolozku}
                poradieAkcia={zmenPoradiePolozky}
              />
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Proč k nám"
              description="Karty s důvody, proč tábor u vás a ne jinde."
            />
            <div className="p-5">
              <ZoznamPoloziek
                zoznam="camp_why_cards"
                polozky={karty}
                ulozAkcia={ulozPolozku}
                pridajAkcia={pridajPolozku}
                zmazAkcia={zmazPolozku}
                poradieAkcia={zmenPoradiePolozky}
              />
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Reference rodičů"
              description="Citace, které se střídají v sekci s ohlasy."
            />
            <div className="p-5">
              <ZoznamPoloziek
                zoznam="testimonials"
                polozky={reference}
                ulozAkcia={ulozPolozku}
                pridajAkcia={pridajPolozku}
                zmazAkcia={zmazPolozku}
                poradieAkcia={zmenPoradiePolozky}
              />
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
