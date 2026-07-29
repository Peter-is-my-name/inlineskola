import { Suspense } from "react";
import { requireUser } from "@/lib/auth/dal";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";
import { ToastProvider } from "@/components/admin/ui/Toast";

/*
  Layout pre chránenú časť admina.

  Je v route group `(chranene)`, aby sa NEvzťahoval na /admin/prihlaseni —
  inak by prihlasovacia stránka vyžadovala prihlásenie a vzniklo by
  nekonečné presmerovanie.

  Overenie beží v <Suspense>, lebo číta cookies (runtime dáta). Pri
  zapnutých Cache Components Next.js takéto čítanie mimo Suspense odmieta.

  Toto je skutočná autorizačná brána. Proxy robí len optimistickú kontrolu
  (Next.js docs varujú, že sa na ňu nemá spoliehať) — tu sa token overuje
  proti Supabase serveru.
*/
async function AuthGate({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <ToastProvider>
      <div className="flex min-h-dvh">
        <div className="hidden lg:block">
          <AdminSidebar />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminMobileNav />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </ToastProvider>
  );
}

function AdminLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center" aria-busy>
      <div className="h-2 w-32 animate-pulse rounded-full bg-foreground/10" />
      <span className="sr-only">Načítání…</span>
    </div>
  );
}

export default function ChraneneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}
