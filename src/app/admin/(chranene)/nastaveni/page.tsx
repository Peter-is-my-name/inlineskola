import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getAdminOverview } from "@/lib/content/admin-stats";
import { createClient } from "@/lib/supabase/server";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { Panel, PanelHeader } from "@/components/admin/ui/Panel";
import { ButtonLink } from "@/components/admin/ui/Button";
import { FormularKontaktu, FormularSieti } from "./Formulare";

export const metadata: Metadata = {
  title: "Nastavení | Správa webu",
  robots: { index: false, follow: false },
};

/*
  Nastavenia sa čítajú priamo, nie cez cachovanú verejnú vrstvu — admin
  musí vidieť aktuálny stav hneď po uložení.
*/
async function getNastavenia() {
  const db = await createClient();
  const { data } = await db.from("settings").select("key, value");

  const mapa = new Map(
    ((data ?? []) as { key: string; value: unknown }[]).map((r) => [
      r.key,
      r.value,
    ]),
  );

  const kontakt = (mapa.get("contact") ?? {}) as {
    email?: string;
    phones?: string[];
  };
  const siete = (mapa.get("socials") ?? {}) as Record<string, string>;

  return {
    email: kontakt.email ?? "",
    telefony: kontakt.phones ?? [],
    siete,
  };
}

export default async function NastaveniPage() {
  const [user, overview, nastavenia] = await Promise.all([
    requireUser(),
    getAdminOverview(),
    getNastavenia(),
  ]);

  return (
    <>
      <AdminTopBar
        title="Nastavení"
        user={user}
        unpublished={overview.unpublished}
      />

      <div className="mx-auto max-w-[900px] px-6 py-8">
        <PageHeader
          breadcrumbs={[
            { label: "Přehled", href: "/admin" },
            { label: "Nastavení" },
          ]}
          title="Nastavení"
          description="Kontaktní údaje a odkazy na sociální sítě. Používají se v patičce, na stránce Kontakt a ve vyhledávačích."
        />

        <div className="space-y-6">
          <Panel>
            <PanelHeader
              title="Kontakt"
              description="Kam se vám mají rodiče ozvat."
            />
            <FormularKontaktu
              email={nastavenia.email}
              telefony={nastavenia.telefony}
            />
          </Panel>

          <Panel>
            <PanelHeader
              title="Sociální sítě"
              description="Ikony v patičce webu."
            />
            <FormularSieti odkazy={nastavenia.siete} />
          </Panel>

          <Panel>
            <PanelHeader title="Přístup do správy" />
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-[14px] text-foreground">
                  Přihlášen jako <strong>{user.email}</strong>
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  Heslo si můžete kdykoli změnit.
                </p>
              </div>
              <ButtonLink
                href="/admin/nastaveni/heslo"
                variant="secondary"
                size="sm"
              >
                <KeyRound className="size-3.5" />
                Změnit heslo
              </ButtonLink>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
