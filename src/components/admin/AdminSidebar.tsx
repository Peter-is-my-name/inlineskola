"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/illustrations/Logo";
import { NAV_GROUPS, jeAktivna } from "./nav-items";

/*
  Bočná navigácia (desktop).

  Aktívna položka dostane rovnaké ošetrenie ako zvýraznené slovo v nadpisoch
  na webe (trieda `.hl` v globals.css) — žltá výplň s tenkým čiernym obrysom.
  Je to priama väzba na značku, nie vymyslený ornament.

  Ikony sú čisté a čitateľné pri 18px. Ručne kreslené doodly sa používajú
  tam, kde majú priestor vyniknúť (dlaždice sekcií, prázdne stavy, pätka
  menu) — pri 18px by z nich bola šmuha.
*/
export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Hlavní navigace správy"
      className="flex h-full w-[248px] shrink-0 flex-col border-r-[1.5px] border-foreground/15 bg-white"
    >
      <div className="px-5 py-5">
        <Logo />
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {NAV_GROUPS.map((skupina, i) => (
          <div key={skupina.titulok ?? i}>
            {skupina.titulok && (
              <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                {skupina.titulok}
              </p>
            )}
            <ul className="space-y-1">
              {skupina.polozky.map(({ href, label, icon: Ikona }) => {
                const aktivna = jeAktivna(href, pathname);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={aktivna ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[14px] font-semibold transition-colors",
                        aktivna
                          ? "border-[1.5px] border-foreground bg-brand-yellow text-foreground"
                          : "border-[1.5px] border-transparent text-foreground/75 hover:bg-nav-hover-pill hover:text-foreground",
                      )}
                    >
                      <Ikona className="size-[18px] shrink-0" strokeWidth={2} />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Maskot — rovnaký rukopis ako doodly na webe */}
      <div className="pointer-events-none px-5 pb-3">
        <Image
          src="/illustrations/hero-yellow-cyclist.svg"
          alt=""
          aria-hidden
          width={120}
          height={90}
          className="h-auto w-[110px] opacity-80"
        />
      </div>
    </nav>
  );
}
