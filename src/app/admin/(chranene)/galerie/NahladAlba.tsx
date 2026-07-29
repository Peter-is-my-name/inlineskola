"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MediaPicker } from "@/components/admin/media/MediaPicker";
import { useToast } from "@/components/admin/ui/Toast";
import type { Medium } from "@/lib/admin/media-typy";
import { nastavNahladAlba } from "./actions";

/*
  Náhled alba.

  Je užší než ostatní pole ve formuláři — je to obrázek, ne text, a v
  seznamu má fungovat spíš jako doplněk než jako hlavní obsah.
*/
export function NahladAlba({
  albumId,
  aktualny,
  media,
}: {
  albumId: string;
  aktualny: { id: string; url: string; alt: string } | null;
  media: Medium[];
}) {
  const [uklada, startUkladanie] = useTransition();
  const [zobrazeny, setZobrazeny] = useState(aktualny);
  const { show } = useToast();
  const router = useRouter();

  function zmen(mediaId: string | null) {
    const novy = mediaId ? media.find((m) => m.id === mediaId) : null;
    setZobrazeny(novy ? { id: novy.id, url: novy.url, alt: novy.alt } : null);

    startUkladanie(async () => {
      const r = await nastavNahladAlba(albumId, mediaId);
      if (!r.ok) {
        setZobrazeny(aktualny);
        show(r.error, "error");
        return;
      }
      show(mediaId ? "Náhled změněn a zveřejněn" : "Náhled odebrán");
      router.refresh();
    });
  }

  return (
    <div className="mb-4 max-w-[220px]">
      <p className="mb-2 text-[13px] font-semibold text-foreground">
        Náhledová fotka
      </p>
      <MediaPicker
        aktualny={zobrazeny}
        media={media}
        priecinok="gallery"
        naZmenu={zmen}
        uklada={uklada}
        popisTlacidla="Změnit náhled"
      />
    </div>
  );
}
