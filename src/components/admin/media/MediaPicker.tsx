"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ImagePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { MediaKniznica } from "./MediaKniznica";
import type { Medium, Priecinok } from "@/lib/admin/media-typy";

/*
  Výber obrázka pre editory.

  Namiesto samostatnej nahrávacej logiky v každom editore sa otvorí celá
  knižnica — klient tak vidí, čo už má, a neduplikuje tie isté fotky.
  Priečinok je predvolený podľa miesta, odkiaľ sa výber otvoril.
*/
type Props = {
  /** Aktuálne priradený obrázok. */
  aktualny: { id: string; url: string; alt: string } | null;
  /** Všetky obrázky knižnice. */
  media: Medium[];
  priecinok: Priecinok;
  /** Uloží výber. `null` znamená odobrať obrázok. */
  naZmenu: (mediaId: string | null) => void;
  /** Prebieha ukladanie. */
  uklada?: boolean;
  /** Kruhový náhľad pre portréty. */
  kruhovy?: boolean;
  popisTlacidla?: string;
};

export function MediaPicker({
  aktualny,
  media,
  priecinok,
  naZmenu,
  uklada = false,
  kruhovy = false,
  popisTlacidla = "Změnit fotku",
}: Props) {
  const [otvorene, setOtvorene] = useState(false);
  const [vybrane, setVybrane] = useState<string | null>(aktualny?.id ?? null);

  useEffect(() => {
    if (!otvorene) return;
    const naKlaves = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOtvorene(false);
    };
    document.addEventListener("keydown", naKlaves);
    // Zamknúť rolovanie stránky pod oknom — inak sa pozadie hýbe
    const povodne = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", naKlaves);
      document.body.style.overflow = povodne;
    };
  }, [otvorene]);

  function otvorVyber() {
    setVybrane(aktualny?.id ?? null);
    setOtvorene(true);
  }

  function potvrd() {
    setOtvorene(false);
    if (vybrane !== (aktualny?.id ?? null)) naZmenu(vybrane);
  }

  return (
    <>
      <div
        className={[
          "relative mx-auto w-full overflow-hidden border-foreground bg-muted",
          kruhovy
            ? "aspect-square max-w-[190px] rounded-full border-[3px]"
            : "aspect-[4/3] rounded-[12px] border-[1.5px]",
        ].join(" ")}
      >
        {aktualny ? (
          <Image
            src={aktualny.url}
            alt={aktualny.alt}
            fill
            sizes="240px"
            className="object-cover"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-muted-foreground">
            <ImagePlus className="size-8" />
          </span>
        )}
      </div>

      <div className="mt-4 space-y-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={otvorVyber}
          disabled={uklada}
        >
          <ImagePlus className="size-3.5" />
          {uklada ? "Ukládám…" : popisTlacidla}
        </Button>
        {aktualny && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={() => naZmenu(null)}
            disabled={uklada}
          >
            <Trash2 className="size-3.5" />
            Odebrat fotku
          </Button>
        )}
      </div>

      {otvorene &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Zavřít výběr"
              onClick={() => setOtvorene(false)}
              className="absolute inset-0 bg-foreground/45 backdrop-blur-[2px]"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Výběr obrázku"
              className="relative flex max-h-[88vh] w-full max-w-[880px] flex-col overflow-hidden rounded-[18px] border-[1.5px] border-foreground bg-background shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between border-b-[1.5px] border-foreground/12 bg-white px-5 py-3.5">
                <h2 className="font-display text-[17px] font-semibold text-foreground">
                  Vyberte obrázek
                </h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="px-1.5"
                  onClick={() => setOtvorene(false)}
                  aria-label="Zavřít"
                >
                  <X className="size-4" />
                </Button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4">
                <MediaKniznica
                  media={media}
                  vychodziPriecinok={priecinok}
                  vybraneId={vybrane}
                  naVyber={(m) => setVybrane(m.id)}
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t-[1.5px] border-foreground/12 bg-white px-5 py-3.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setOtvorene(false)}
                >
                  Zpět
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={potvrd}
                  disabled={!vybrane}
                >
                  Použít obrázek
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
