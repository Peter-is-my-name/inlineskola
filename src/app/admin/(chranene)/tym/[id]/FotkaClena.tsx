"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MediaPicker } from "@/components/admin/media/MediaPicker";
import { useToast } from "@/components/admin/ui/Toast";
import type { Medium } from "@/lib/admin/media-typy";
import { nastavFotkuClena } from "../actions";

export function FotkaClena({
  clenId,
  aktualna,
  media,
}: {
  clenId: string;
  aktualna: { id: string; url: string; alt: string } | null;
  media: Medium[];
}) {
  const [uklada, startUkladanie] = useTransition();
  const [zobrazena, setZobrazena] = useState(aktualna);
  const { show } = useToast();
  const router = useRouter();

  function zmen(mediaId: string | null) {
    // Náhľad sa prepne hneď — čakanie na server by pôsobilo, že sa nič nedeje
    const nova = mediaId ? media.find((m) => m.id === mediaId) : null;
    setZobrazena(nova ? { id: nova.id, url: nova.url, alt: nova.alt } : null);

    startUkladanie(async () => {
      const r = await nastavFotkuClena(clenId, mediaId);
      if (!r.ok) {
        setZobrazena(aktualna);
        show(r.error, "error");
        return;
      }
      show(mediaId ? "Fotka změněna a zveřejněna" : "Fotka odebrána");
      router.refresh();
    });
  }

  return (
    <MediaPicker
      aktualny={zobrazena}
      media={media}
      priecinok="team"
      naZmenu={zmen}
      uklada={uklada}
      kruhovy
    />
  );
}
