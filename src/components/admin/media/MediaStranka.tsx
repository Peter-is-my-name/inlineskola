"use client";

import { useActionState, useEffect, useState } from "react";
import Image from "next/image";
import { X, Trash2, Link2, Check } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Field, Input } from "@/components/admin/ui/Field";
import { ConfirmSubmit } from "@/components/admin/ui/ConfirmSubmit";
import { useToast } from "@/components/admin/ui/Toast";
import { PRIECINKY, type Medium } from "@/lib/admin/media-typy";
import { MediaKniznica, formatVelkost } from "./MediaKniznica";
import {
  ulozPopisMedia,
  zmazMedium,
  zistiPouzitie,
  type StavPopisu,
} from "@/app/admin/(chranene)/media/actions";

/*
  Stránka Média = knižnica + bočný panel s detailom.

  Detail je panel, nie modálne okno: klient si tak môže prechádzať obrázky
  a upravovať popisy bez toho, aby po každom kroku zatváral dialóg.
*/
export function MediaStranka({ media }: { media: Medium[] }) {
  // V stave je len identifikátor. Samotný obrázok sa dohľadá pri renderi,
  // takže po nahraní alebo úprave nikdy neukazuje zastaraný údaj a ak
  // obrázok zmizne, panel sa zavrie sám.
  const [otvoreneId, setOtvoreneId] = useState<string | null>(null);
  const otvorene = otvoreneId
    ? (media.find((m) => m.id === otvoreneId) ?? null)
    : null;

  return (
    <div className="flex gap-6">
      <div className="min-w-0 flex-1">
        <MediaKniznica media={media} naOtvorenie={(m) => setOtvoreneId(m.id)} />
      </div>

      {otvorene && (
        <DetailPanel
          key={otvorene.id}
          medium={otvorene}
          naZavretie={() => setOtvoreneId(null)}
        />
      )}
    </div>
  );
}

function DetailPanel({
  medium,
  naZavretie,
}: {
  medium: Medium;
  naZavretie: () => void;
}) {
  const [stav, formAction, pending] = useActionState<StavPopisu, FormData>(
    ulozPopisMedia,
    {},
  );
  const [pouzitie, setPouzitie] = useState<string[] | null>(null);
  const [skopirovane, setSkopirovane] = useState(false);
  const { show } = useToast();

  useEffect(() => {
    let platne = true;
    zistiPouzitie(medium.id).then((v) => {
      if (platne) setPouzitie(v);
    });
    return () => {
      platne = false;
    };
  }, [medium.id]);

  useEffect(() => {
    if (stav.ok) show("Popis uložen");
    if (stav.error) show(stav.error, "error");
  }, [stav, show]);

  const pouziva = pouzitie !== null && pouzitie.length > 0;

  return (
    <>
      {/* Na mobile je detail výsuvný panel, preto potrebuje aj podklad */}
      <button
        type="button"
        aria-label="Zavřít detail"
        onClick={naZavretie}
        className="fixed inset-0 z-40 bg-foreground/40 lg:hidden"
      />
      <aside
        className={[
          "z-50 bg-white",
          // mobil — výsuvný panel zdola
          "fixed inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-[20px] border-t-[1.5px] border-foreground/15",
          // desktop — pripnutý bočný stĺpec
          "lg:static lg:z-auto lg:sticky lg:top-6 lg:h-fit lg:max-h-none lg:w-[320px] lg:shrink-0 lg:overflow-visible lg:rounded-[16px] lg:border-[1.5px] lg:border-foreground/12",
        ].join(" ")}
      >
      <div className="flex items-center justify-between border-b-[1.5px] border-foreground/10 px-4 py-3">
        <h2 className="font-display text-[15px] font-semibold text-foreground">
          Detail obrázku
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={naZavretie}
          aria-label="Zavřít detail"
          className="px-1.5"
        >
          <X className="size-4" />
        </Button>
      </div>

      <div className="p-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] border-[1.5px] border-foreground/15 bg-muted">
          <Image
            src={medium.url}
            alt={medium.alt}
            fill
            sizes="320px"
            className="object-contain"
          />
        </div>

        <dl className="mt-3 space-y-1 text-[12.5px]">
          <Radok popis="Složka" hodnota={PRIECINKY[medium.folder]} />
          <Radok
            popis="Rozměry"
            hodnota={`${medium.width}×${medium.height} px`}
          />
          <Radok popis="Velikost" hodnota={formatVelkost(medium.sizeBytes)} />
        </dl>

        <form action={formAction} className="mt-4 space-y-3">
          <input type="hidden" name="id" value={medium.id} />
          <Field
            label="Popis obrázku"
            htmlFor={`alt-${medium.id}`}
            hint="Přečtou ho hlasové čtečky a Google. Napište, co je na fotce."
          >
            <Input
              id={`alt-${medium.id}`}
              name="alt"
              defaultValue={medium.alt}
              maxLength={200}
              placeholder="Např. Děti na inline bruslích v parku"
            />
          </Field>
          <Button type="submit" variant="primary" size="sm" disabled={pending}>
            {pending ? "Ukládám…" : "Uložit popis"}
          </Button>
        </form>

        <div className="mt-4 border-t-[1.5px] border-foreground/10 pt-4">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="w-full"
            onClick={async () => {
              await navigator.clipboard.writeText(medium.url);
              setSkopirovane(true);
              setTimeout(() => setSkopirovane(false), 1800);
            }}
          >
            {skopirovane ? (
              <>
                <Check className="size-3.5" />
                Zkopírováno
              </>
            ) : (
              <>
                <Link2 className="size-3.5" />
                Kopírovat odkaz
              </>
            )}
          </Button>
        </div>

        <div className="mt-4 border-t-[1.5px] border-foreground/10 pt-4">
          {pouzitie === null ? (
            <p className="text-[12.5px] text-muted-foreground">
              Zjišťuji, kde se obrázek používá…
            </p>
          ) : pouziva ? (
            <>
              <p className="text-[12.5px] text-foreground">
                Používá se zde: {pouzitie.join(", ")}
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                Dokud je obrázek použitý, nejde smazat — jinak by na webu
                zůstalo prázdné místo.
              </p>
            </>
          ) : (
            <form action={zmazMedium}>
              <input type="hidden" name="id" value={medium.id} />
              <ConfirmSubmit
                nadpis="Smazat obrázek?"
                popis="Nikde se nepoužívá, takže se na webu nic nezmění. Ze knihovny ale zmizí."
                potvrdit="Smazat"
                variant="danger"
                tonNebezpecny
                className="w-full"
              >
                <Trash2 className="size-3.5" />
                Smazat obrázek
              </ConfirmSubmit>
            </form>
          )}
        </div>
      </div>
      </aside>
    </>
  );
}

function Radok({ popis, hodnota }: { popis: string; hodnota: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{popis}</dt>
      <dd className="font-semibold text-foreground">{hodnota}</dd>
    </div>
  );
}
