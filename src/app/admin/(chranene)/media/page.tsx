import type { Metadata } from "next";
import { requireUser } from "@/lib/auth/dal";
import { getMedia } from "@/lib/admin/media";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { MediaStranka } from "@/components/admin/media/MediaStranka";

export const metadata: Metadata = {
  title: "Média | Správa webu",
  robots: { index: false, follow: false },
};

export default async function MediaPage() {
  const [user, media, overview] = await Promise.all([
    requireUser(),
    getMedia(),
    getAdminOverview(),
  ]);

  const bezPopisu = media.filter((m) => !m.alt).length;

  return (
    <>
      <AdminTopBar title="Média" user={user} unpublished={overview.unpublished} />

      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <PageHeader
          breadcrumbs={[{ label: "Přehled", href: "/admin" }, { label: "Média" }]}
          title="Média"
          description={
            bezPopisu > 0
              ? `${media.length} obrázků. U ${bezPopisu} chybí popis — doplňte ho, pomůže to lidem se čtečkou i vyhledávání.`
              : `${media.length} obrázků. Všechny mají popis, výborně.`
          }
        />

        <MediaStranka media={media} />
      </div>
    </>
  );
}
