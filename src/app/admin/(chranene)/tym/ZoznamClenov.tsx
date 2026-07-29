"use client";

import Image from "next/image";
import Link from "next/link";
import { Pencil, UserRound } from "lucide-react";
import { StatusBadge } from "@/components/admin/ui/Panel";
import { usePretahovanie, Rukovat } from "@/components/admin/ui/pretahovanie";
import type { AdminTeamMember } from "@/lib/admin/team";
import { zmenPoradieClenov } from "./actions";

/*
  Seznam členů týmu.

  Pořadí tady odpovídá pořadí na stránce O nás, takže se dá přetahováním
  určit, kdo je nahoře. Vedení a instruktoři se řadí odděleně — jsou to na
  webu dvě samostatné sekce.
*/
export function ZoznamClenov({
  clenovia,
  sPopisom = false,
}: {
  clenovia: AdminTeamMember[];
  sPopisom?: boolean;
}) {
  const podlaId = new Map(clenovia.map((c) => [c.id, c]));
  const { poradie, tahane, kontajner, rukovat, handlery } =
    usePretahovanie<HTMLUListElement>(
      clenovia.map((c) => c.id),
      (nove) => void zmenPoradieClenov(nove),
    );

  const zoradeni = poradie
    .map((id) => podlaId.get(id))
    .filter((c) => c !== undefined);

  return (
    <ul
      className="divide-y-[1.5px] divide-foreground/10"
      ref={kontajner}
      {...handlery}
    >
      {zoradeni.map((clen) => (
        <li
          key={clen.id}
          data-polozka={clen.id}
          className={
            tahane === clen.id
              ? "bg-white shadow-[0_14px_28px_-14px_rgba(0,0,0,0.45)]"
              : undefined
          }
        >
          <div className="group flex items-center gap-2 pl-3 transition-colors hover:bg-nav-hover-pill/60">
            <Rukovat
              nazov={clen.zobrazene.name}
              aktivne={tahane === clen.id}
              {...rukovat(clen.id)}
            />

            <Link
              href={`/admin/tym/${clen.id}`}
              className="flex min-w-0 flex-1 items-center gap-4 py-3.5 pr-5"
            >
              <span className="relative size-11 shrink-0 overflow-hidden rounded-full border-[1.5px] border-foreground/80 bg-muted">
                {clen.photoUrl ? (
                  <Image
                    src={clen.photoUrl}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex size-full items-center justify-center text-muted-foreground">
                    <UserRound className="size-5" />
                  </span>
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[15px] font-semibold text-foreground">
                    {clen.zobrazene.name}
                  </span>
                  {clen.maKoncept && <StatusBadge status="draft" />}
                  {!clen.isPublished && (
                    <span className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-foreground/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      Nezveřejněno
                    </span>
                  )}
                </span>
                {sPopisom && clen.zobrazene.bio && (
                  <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">
                    {clen.zobrazene.bio}
                  </span>
                )}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-transparent px-3 py-1.5 text-[13px] font-semibold text-foreground/60 transition-colors group-hover:border-foreground/20 group-hover:bg-white group-hover:text-foreground">
                <Pencil className="size-3.5" />
                Upravit
              </span>
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
