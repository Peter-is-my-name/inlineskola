"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { NAV_GROUPS, jeAktivna } from "./nav-items";

/*
  Mobilná navigácia.

  Dohoda je „desktop naplno, mobil na rýchle opravy" — klient si má vedieť
  z telefónu opraviť cenu alebo termín. Preto je menu úplné, len podané
  ako výsuvný panel.

  Rovnaké správanie ako mobilné menu na webe: zamkne rolovanie pozadia
  a zatvorí sa Escapom.
*/
export function AdminMobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="flex items-center justify-between border-b-[1.5px] border-foreground/15 bg-white px-4 py-3 lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Otevřít menu"
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center rounded-[10px] border-[1.5px] border-foreground/20 bg-white text-foreground transition-colors hover:border-foreground"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigace správy"
          className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden"
        >
          <div className="flex items-center justify-between border-b-[1.5px] border-foreground/15 bg-white px-4 py-3">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zavřít menu"
              className="inline-flex size-10 items-center justify-center rounded-[10px] border-[1.5px] border-foreground/20 bg-white text-foreground"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto p-4">
            {NAV_GROUPS.map((skupina, i) => (
              <div key={skupina.titulok ?? i}>
                {skupina.titulok && (
                  <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                    {skupina.titulok}
                  </p>
                )}
                <ul className="space-y-1.5">
                  {skupina.polozky.map(({ href, label, icon: Ikona }) => {
                    const aktivna = jeAktivna(href, pathname);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          aria-current={aktivna ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-[10px] px-4 py-3.5 text-[15px] font-semibold transition-colors",
                            aktivna
                              ? "border-[1.5px] border-foreground bg-brand-yellow text-foreground"
                              : "border-[1.5px] border-foreground/10 bg-white text-foreground",
                          )}
                        >
                          <Ikona className="size-5 shrink-0" strokeWidth={2} />
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
