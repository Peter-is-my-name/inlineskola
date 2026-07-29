"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

/*
  Změna pořadí tažením.

  Dvě věci, které dělají rozdíl mezi „funguje to“ a „dá se to používat“:

  1. Používají se Pointer Events, ne HTML5 drag & drop. Nativní drag na
     dotykových displejích nefunguje vůbec — a klient bude tábory
     přerovnávat i z telefonu.

  2. Úchyt je tlačítko, ne jen ikona. Šipkami nahoru a dolů se položka
     posune i bez myši. Kdo nemůže táhnout, není odříznutý od funkce.

  Pořadí se během tažení mění rovnou v seznamu (řádky se prohazují), takže
  klient vidí výsledek okamžitě. Na server se pošle až po puštění — jinak
  by jedno přetažení znamenalo desítky zápisů.
*/
export type StavPretahovania<E extends HTMLElement = HTMLDivElement> = {
  /** Pořadí, v jakém se mají položky vykreslit. */
  poradie: string[];
  /** Právě tažená položka. */
  tahane: string | null;
  /** Patří na obalový prvek seznamu. */
  kontajner: React.RefObject<E | null>;
  /** Props pro úchyt konkrétní položky. */
  rukovat: (id: string) => {
    onPointerDown: (e: React.PointerEvent) => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
  };
  handlery: {
    onPointerMove: (e: React.PointerEvent) => void;
    onPointerUp: () => void;
    onPointerCancel: () => void;
  };
};

export function usePretahovanie<E extends HTMLElement = HTMLDivElement>(
  ids: string[],
  naUlozenie: (novePoradie: string[]) => void,
): StavPretahovania<E> {
  const [vlastne, setVlastne] = useState<string[] | null>(null);
  const [tahane, setTahane] = useState<string | null>(null);
  const kontajner = useRef<E>(null);

  /*
    Vlastní pořadí se drží i po uložení, dokud nedorazí čerstvá data.
    Kdyby mezitím položka přibyla nebo zmizela, srovná se to tady —
    jinak by nová položka po přetažení ze seznamu vypadla.
  */
  const poradie = useMemo(() => {
    if (!vlastne) return ids;
    const existujuce = new Set(ids);
    const zachovane = vlastne.filter((id) => existujuce.has(id));
    const pribudle = ids.filter((id) => !vlastne.includes(id));
    return [...zachovane, ...pribudle];
  }, [vlastne, ids]);

  const presun = useCallback(
    (id: string, kam: number) => {
      setVlastne((predch) => {
        const zoznam = (predch ?? ids).slice();
        const odkial = zoznam.indexOf(id);
        if (odkial === -1) return predch;
        const ciel = Math.max(0, Math.min(zoznam.length - 1, kam));
        if (odkial === ciel) return predch;
        zoznam.splice(ciel, 0, ...zoznam.splice(odkial, 1));
        return zoznam;
      });
    },
    [ids],
  );

  const uloz = useCallback(() => {
    setVlastne((aktualne) => {
      if (aktualne && aktualne.join() !== ids.join()) naUlozenie(aktualne);
      return aktualne;
    });
  }, [ids, naUlozenie]);

  const rukovat = useCallback(
    (id: string) => ({
      onPointerDown: (e: React.PointerEvent) => {
        const uchyt = e.currentTarget as HTMLElement;
        // Bez toho by prohlížeč místo tažení vybíral text.
        e.preventDefault();
        /*
          preventDefault ale zároveň zruší i zaostření, takže by úchyt
          nikdy nedostal klávesnici a šipky by nefungovaly. Zaostříme
          proto ručně.
        */
        uchyt.focus();
        uchyt.setPointerCapture?.(e.pointerId);
        setTahane(id);
        setVlastne((p) => p ?? ids.slice());
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const teraz = (vlastne ?? ids).indexOf(id);
        if (teraz === -1) return;
        presun(id, teraz + (e.key === "ArrowUp" ? -1 : 1));
        uloz();
      },
    }),
    [ids, vlastne, presun, uloz],
  );

  const naPohyb = useCallback(
    (e: React.PointerEvent) => {
      if (!tahane || !kontajner.current) return;

      const riadky = Array.from(
        kontajner.current.querySelectorAll<HTMLElement>("[data-polozka]"),
      );
      if (riadky.length === 0) return;

      // Prohodit až za polovinou sousedního řádku — jinak by seznam
      // poskakoval při každém pixelu pohybu.
      const y = e.clientY;
      let ciel = riadky.length - 1;
      for (let i = 0; i < riadky.length; i += 1) {
        const r = riadky[i].getBoundingClientRect();
        if (y < r.top + r.height / 2) {
          ciel = i;
          break;
        }
      }

      presun(tahane, ciel);
    },
    [tahane, presun],
  );

  const naKoniec = useCallback(() => {
    if (!tahane) return;
    setTahane(null);
    uloz();
  }, [tahane, uloz]);

  return {
    poradie,
    tahane,
    kontajner,
    rukovat,
    handlery: {
      onPointerMove: naPohyb,
      onPointerUp: naKoniec,
      onPointerCancel: naKoniec,
    },
  };
}

export function Rukovat({
  nazov,
  aktivne,
  ...props
}: {
  /** Co se přesouvá — čtečka řekne „Přesunout: Braník“. */
  nazov: string;
  aktivne: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Přesunout: ${nazov}. Šipkami nahoru a dolů změníte pořadí.`}
      className={cn(
        "shrink-0 touch-none rounded-[6px] p-1 transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40",
        aktivne
          ? "cursor-grabbing bg-brand-yellow text-foreground"
          : "cursor-grab text-foreground/25 hover:bg-foreground/5 hover:text-foreground/60",
      )}
      {...props}
    >
      <GripVertical className="size-4" />
    </button>
  );
}
