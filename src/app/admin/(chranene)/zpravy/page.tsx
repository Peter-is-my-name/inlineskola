import type { Metadata } from "next";
import { Mail, Phone, Check, RotateCcw, TriangleAlert } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader, EmptyState } from "@/components/admin/ui/Panel";
import { Button } from "@/components/admin/ui/Button";
import { oznacVyrizene } from "./actions";

export const metadata: Metadata = {
  title: "Zprávy z webu | Správa webu",
  robots: { index: false, follow: false },
};

type Zprava = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  body: string;
  source: string | null;
  emailed_at: string | null;
  email_error: string | null;
  handled_at: string | null;
  created_at: string;
};

async function getZpravy(): Promise<Zprava[]> {
  const db = await createClient();
  const { data } = await db
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  return (data ?? []) as unknown as Zprava[];
}

export default async function ZpravyPage() {
  const [user, overview, zpravy] = await Promise.all([
    requireUser(),
    getAdminOverview(),
    getZpravy(),
  ]);

  const nevyrizene = zpravy.filter((z) => !z.handled_at);
  const vyrizene = zpravy.filter((z) => z.handled_at);
  const bezEmailu = zpravy.filter((z) => !z.emailed_at).length;

  return (
    <>
      <AdminTopBar
        title="Zprávy z webu"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[900px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Zprávy z webu" },
          ]}
          title="Zprávy z webu"
          description="Co vám lidé poslali přes kontaktní formulář. Ukládá se sem každá zpráva, i kdyby výpadek e-mailu zabránil upozornění."
        />

        {bezEmailu > 0 && (
          <div className="mb-6 flex items-start gap-3 rounded-[14px] border-[1.5px] border-foreground/20 bg-brand-yellow/50 px-5 py-4">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-foreground" />
            <div>
              <p className="text-[14px] font-semibold text-foreground">
                U {bezEmailu}{" "}
                {bezEmailu === 1 ? "zprávy" : bezEmailu <= 4 ? "zpráv" : "zpráv"}{" "}
                se nepodařilo odeslat e-mailové upozornění
              </p>
              <p className="mt-0.5 text-[13px] text-foreground/70">
                Zprávy jsou v pořádku uložené tady. Chodit e-mailem začnou,
                jakmile bude odesílání nastavené.
              </p>
            </div>
          </div>
        )}

        <Panel className="mb-6">
          <PanelHeader
            title="Nevyřízené"
            description={`${nevyrizene.length} ${nevyrizene.length === 1 ? "zpráva čeká" : "čeká na odpověď"}`}
          />
          {nevyrizene.length === 0 ? (
            <EmptyState
              title="Nic nečeká"
              description="Všechny zprávy máte vyřízené."
            />
          ) : (
            <ul className="divide-y-[1.5px] divide-foreground/10">
              {nevyrizene.map((z) => (
                <RiadokZpravy key={z.id} zprava={z} />
              ))}
            </ul>
          )}
        </Panel>

        {vyrizene.length > 0 && (
          <Panel>
            <PanelHeader
              title="Vyřízené"
              description="Zprávy zůstávají uložené, kdybyste se k nim potřebovali vrátit."
            />
            <ul className="divide-y-[1.5px] divide-foreground/10">
              {vyrizene.map((z) => (
                <RiadokZpravy key={z.id} zprava={z} vyrizena />
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </>
  );
}

function RiadokZpravy({
  zprava: z,
  vyrizena = false,
}: {
  zprava: Zprava;
  vyrizena?: boolean;
}) {
  return (
    <li className={`px-5 py-4 ${vyrizena ? "opacity-70" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-foreground">{z.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
            <a
              href={`mailto:${z.email}`}
              className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-2 hover:text-foreground/70"
            >
              <Mail className="size-3.5" />
              {z.email}
            </a>
            {z.phone && (
              <a
                href={`tel:${z.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-2 hover:text-foreground/70"
              >
                <Phone className="size-3.5" />
                {z.phone}
              </a>
            )}
          </div>
        </div>

        <form action={oznacVyrizene}>
          <input type="hidden" name="id" value={z.id} />
          <input type="hidden" name="vyrizena" value={vyrizena ? "0" : "1"} />
          <Button type="submit" variant="secondary" size="sm">
            {vyrizena ? (
              <>
                <RotateCcw className="size-3.5" />
                Vrátit mezi nevyřízené
              </>
            ) : (
              <>
                <Check className="size-3.5" />
                Vyřízeno
              </>
            )}
          </Button>
        </form>
      </div>

      <p className="mt-3 whitespace-pre-line text-[14px] leading-relaxed text-foreground/85">
        {z.body}
      </p>

      <p className="mt-2 text-[12px] text-muted-foreground">
        {FORMAT.format(new Date(z.created_at))}
        {z.source && ` · ze stránky ${z.source}`}
        {!z.emailed_at && " · e-mail neodešel"}
      </p>
    </li>
  );
}

const FORMAT = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Prague",
});
