"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { MediaPicker } from "@/components/admin/media/MediaPicker";
import type { Medium } from "@/lib/admin/media-typy";
import type { AdminSportDetail } from "@/lib/admin/sports";
import {
  ulozDetailSportu,
  nastavPosterSportu,
  type StavFormulara,
} from "../actions";
import { PoleSPocitadlom } from "@/components/admin/ui/PoleSPocitadlom";

/*
  Úvodný blok stránky športu — štítok, nadpis, popis, obrázok a video.

  Video sa zadáva ako odkaz z YouTube, nie ako „ID". Klient odkaz len
  skopíruje z prehliadača; identifikátor si vytiahne server.
*/
export function UvodnyBlok({
  sport,
  media,
}: {
  sport: AdminSportDetail;
  media: Medium[];
}) {
  const detail = sport.detail;
  const [stav, formAction, pending] = useActionState<StavFormulara, FormData>(
    ulozDetailSportu,
    {},
  );
  const { show } = useToast();

  useEffect(() => {
    if (stav.ok) show("Uloženo jako koncept");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  if (!detail) {
    return (
      <p className="p-5 text-[14px] text-muted-foreground">
        Tento sport zatím nemá úvodní blok.
      </p>
    );
  }

  return (
    <div className="grid gap-6 p-5 lg:grid-cols-[220px_1fr]">
      <div>
        <p className="mb-3 text-[13px] font-semibold text-foreground">
          Obrázek u videa
        </p>
        <PosterSportu
          detailId={detail.id}
          aktualny={
            detail.posterMediaId && detail.posterUrl
              ? {
                  id: detail.posterMediaId,
                  url: detail.posterUrl,
                  alt: detail.zobrazene.title,
                }
              : null
          }
          media={media}
        />
      </div>

      <form action={formAction} className="space-y-5">
        <input type="hidden" name="id" value={detail.id} />
        <input type="hidden" name="slug" value={sport.slug} />

        <Field
          label="Štítek nad nadpisem"
          htmlFor="pill_label"
          required
          error={stav.chyby?.pill_label}
          hint="Krátké slovo v barevném štítku nad nadpisem, např. „Kroužky“."
        >
          <PoleSPocitadlom
            id="pill_label"
            name="pill_label"
            defaultValue={detail.zobrazene.pillLabel}
            invalid={Boolean(stav.chyby?.pill_label)}
            max={150}
            required
          />
        </Field>

        <Field
          label="Nadpis"
          htmlFor="title"
          required
          error={stav.chyby?.title}
          hint="Velký nadpis, který návštěvník uvidí jako první."
        >
          <PoleSPocitadlom
            id="title"
            name="title"
            defaultValue={detail.zobrazene.title}
            invalid={Boolean(stav.chyby?.title)}
            max={300}
            required
          />
        </Field>

        <Field
          label="Popis"
          htmlFor="description"
          required
          error={stav.chyby?.description}
          hint="Pár vět o tom, co se děti naučí a pro koho je kurz vhodný."
        >
          <PoleSPocitadlom
            id="description"
            name="description"
            defaultValue={detail.zobrazene.description}
            invalid={Boolean(stav.chyby?.description)}
            max={12000}
            rows={5}
            required
            viacriadkove
          />
        </Field>

        <Field
          label="Video z YouTube"
          htmlFor="video_youtube_id"
          error={stav.chyby?.video_youtube_id}
          hint="Vložte odkaz na video. Nechte prázdné, pokud video nechcete."
        >
          <Input
            id="video_youtube_id"
            name="video_youtube_id"
            defaultValue={
              detail.zobrazene.videoYoutubeId
                ? `https://www.youtube.com/watch?v=${detail.zobrazene.videoYoutubeId}`
                : ""
            }
            invalid={Boolean(stav.chyby?.video_youtube_id)}
            placeholder="https://www.youtube.com/watch?v=…"
          />
        </Field>

        <div className="border-t-[1.5px] border-foreground/10 pt-5">
          <Button type="submit" variant="primary" size="sm" disabled={pending}>
            <Save className="size-3.5" />
            {pending ? "Ukládám…" : "Uložit koncept"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function PosterSportu({
  detailId,
  aktualny,
  media,
}: {
  detailId: string;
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
      const r = await nastavPosterSportu(detailId, mediaId);
      if (!r.ok) {
        setZobrazeny(aktualny);
        show(r.error, "error");
        return;
      }
      show(mediaId ? "Obrázek změněn a zveřejněn" : "Obrázek odebrán");
      router.refresh();
    });
  }

  return (
    <MediaPicker
      aktualny={zobrazeny}
      media={media}
      priecinok="sports"
      naZmenu={zmen}
      uklada={uklada}
      popisTlacidla="Změnit obrázek"
    />
  );
}
