import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rocket, Undo2, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminStranku } from "@/lib/admin/stranky";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Button } from "@/components/admin/ui/Button";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { StrankaForm } from "./StrankaForm";
import { publikujStranku, zahodStranku } from "../actions";

export const metadata: Metadata = {
  title: "Úprava stránky | Správa webu",
  robots: { index: false, follow: false },
};

export default async function StrankaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [user, stranka, overview] = await Promise.all([
    requireUser(),
    getAdminStranku(slug),
    getAdminOverview(),
  ]);

  if (!stranka) notFound();

  return (
    <>
      <AdminTopBar
        title={stranka.nazov}
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[800px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Stránky", href: "/admin/stranky" },
            { label: stranka.nazov },
          ]}
          title={stranka.nazov}
          description={stranka.popis}
          actions={
            <a
              href={stranka.cesta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3 py-1.5 text-[13px] font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground"
            >
              <ExternalLink className="size-3.5" />
              Zobrazit stránku
            </a>
          }
        />

        {stranka.maKoncept && (
          <div className="mb-6 rounded-[14px] border-[1.5px] border-foreground bg-brand-yellow px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-foreground">
                  Máte tu rozpracované změny
                </p>
                <p className="mt-0.5 text-[13px] text-foreground/70">
                  Na webu je zatím původní text.
                </p>
              </div>
              <div className="flex items-center gap-2">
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
      </div>
    </>
  );
}
