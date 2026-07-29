import Link from "next/link";
import { ExternalLink, LogOut, PencilLine, Check } from "lucide-react";
import { signOut } from "@/app/admin/prihlaseni/actions";
import type { AdminUser } from "@/lib/auth/dal";

/*
  Horná lišta.

  Ukazovateľ rozpracovaných zmien je tu zámerne trvalo — draft → publikovať
  je jadro celého panelu a klient musí kedykoľvek vidieť, či mu niečo visí
  nepublikované. Žltá znamená „rozpracované", zelená „všetko je vonku".
*/
export function AdminTopBar({
  title,
  user,
  unpublished,
}: {
  title: string;
  user: AdminUser;
  unpublished: number;
}) {
  const maRozpracovane = unpublished > 0;

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-foreground/15 bg-background/90 px-6 py-3.5 backdrop-blur">
      <h1 className="font-display text-[19px] font-semibold text-foreground">
        {title}
      </h1>

      <div className="flex items-center gap-2.5">
        <span
          className={
            maRozpracovane
              ? "inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground bg-brand-yellow px-3 py-1.5 text-[13px] font-semibold text-foreground"
              : "inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground/15 px-3 py-1.5 text-[13px] font-semibold text-muted-foreground"
          }
        >
          {maRozpracovane ? (
            <>
              <PencilLine className="size-3.5" />
              {unpublished}{" "}
              {unpublished === 1
                ? "nepublikovaná změna"
                : unpublished < 5
                  ? "nepublikované změny"
                  : "nepublikovaných změn"}
            </>
          ) : (
            <>
              <Check className="size-3.5" />
              Vše publikováno
            </>
          )}
        </span>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-3 py-1.5 text-[13px] font-semibold text-foreground transition-colors hover:border-foreground"
        >
          Zobrazit web <ExternalLink className="size-3.5" />
        </Link>

        <div className="ml-1 hidden items-center gap-2.5 border-l-[1.5px] border-foreground/15 pl-3 sm:flex">
          <div className="text-right leading-tight">
            <p className="text-[13px] font-semibold text-foreground">
              {user.fullName ?? user.email}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {user.role === "admin" ? "Správce" : "Editor"}
            </p>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              aria-label="Odhlásit se"
              title="Odhlásit se"
              className="inline-flex size-9 items-center justify-center rounded-[10px] border-[1.5px] border-foreground/20 bg-white text-foreground transition-colors hover:border-foreground"
            >
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
