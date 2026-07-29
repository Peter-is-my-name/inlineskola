"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ImagePlus, Search, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Input } from "@/components/admin/ui/Field";
import { useToast } from "@/components/admin/ui/Toast";
import { zmensiObrazok } from "@/lib/admin/zmensi-obrazok";
import { PRIECINKY, type Medium, type Priecinok } from "@/lib/admin/media-typy";
import { cn } from "@/lib/utils";
import {
  pripravNahranie,
  dokonciNahranie,
} from "@/app/admin/(chranene)/media/actions";
import { createClient } from "@/lib/supabase/client";

/*
  Knižnica obrázkov.

  Ten istý komponent obsluhuje samostatnú stránku Média aj výberové okno
  v editoroch — inak by vznikli dve mriežky, ktoré sa časom rozídu.
  Rozdiel je len v tom, čo sa stane po kliknutí na dlaždicu:
    stránka  → otvorí detail
    výber    → vráti vybraný obrázok
*/
type Props = {
  media: Medium[];
  /** Predvolený priečinok — vo výbere zúži ponuku na relevantné obrázky. */
  vychodziPriecinok?: Priecinok;
  /** Ak je zadané, dlaždice fungujú ako výber. */
  naVyber?: (m: Medium) => void;
  /** Aktuálne vybraný obrázok vo výbere. */
  vybraneId?: string | null;
  /** Detail obrázka na samostatnej stránke. */
  naOtvorenie?: (m: Medium) => void;
  /** Skryje prepínač priečinkov, keď je výber viazaný na jeden. */
  zamknutyPriecinok?: boolean;
};

type Nahravanie = { id: string; nazov: string; hotovo: boolean };

export function MediaKniznica({
  media,
  vychodziPriecinok,
  naVyber,
  vybraneId,
  naOtvorenie,
  zamknutyPriecinok = false,
}: Props) {
  const [priecinok, setPriecinok] = useState<Priecinok | "vse">(
    vychodziPriecinok ?? "vse",
  );
  const [hladat, setHladat] = useState("");
  const [nahravane, setNahravane] = useState<Nahravanie[]>([]);
  const [pretahovanie, setPretahovanie] = useState(false);
  /*
    Kam sa nahráva. Sleduje zvolený filter, ale keď je zapnuté „Vše",
    musí si klient priečinok vybrať — inak by fotky ticho padali niekam,
    kde ich potom nenájde.
  */
  const [rucnyPriecinok, setRucnyPriecinok] = useState<Priecinok | null>(null);
  const cielovyPriecinok: Priecinok =
    priecinok !== "vse"
      ? priecinok
      : (rucnyPriecinok ?? vychodziPriecinok ?? "gallery");
  const router = useRouter();
  const vstupSuboru = useRef<HTMLInputElement>(null);
  const { show } = useToast();

  const zobrazene = useMemo(() => {
    const dotaz = hladat.trim().toLowerCase();
    return media.filter((m) => {
      if (priecinok !== "vse" && m.folder !== priecinok) return false;
      if (!dotaz) return true;
      return (
        m.alt.toLowerCase().includes(dotaz) ||
        (m.title ?? "").toLowerCase().includes(dotaz) ||
        m.storagePath.toLowerCase().includes(dotaz)
      );
    });
  }, [media, priecinok, hladat]);

  const pocty = useMemo(() => {
    const p: Record<string, number> = {};
    for (const m of media) p[m.folder] = (p[m.folder] ?? 0) + 1;
    return p;
  }, [media]);

  const nahraj = useCallback(
    async (subory: FileList | File[]) => {
      const cielovy = cielovyPriecinok;

      for (const subor of Array.from(subory)) {
        const stopka = crypto.randomUUID();
        setNahravane((n) => [
          ...n,
          { id: stopka, nazov: subor.name, hotovo: false },
        ]);

        try {
          const zmensene = await zmensiObrazok(subor);

          const priprava = await pripravNahranie({
            folder: cielovy,
            nazovSuboru: subor.name,
            typ: zmensene.typ,
            velkost: zmensene.blob.size,
          });
          if (!priprava.ok) throw new Error(priprava.error);

          const db = createClient();
          const { error } = await db.storage
            .from(priprava.bucket)
            .uploadToSignedUrl(priprava.cesta, priprava.token, zmensene.blob, {
              contentType: zmensene.typ,
            });
          if (error) throw new Error("Nahrání do úložiště selhalo.");

          const zapis = await dokonciNahranie({
            cesta: priprava.cesta,
            folder: cielovy,
            sirka: zmensene.sirka,
            vyska: zmensene.vyska,
            velkost: zmensene.blob.size,
            typ: zmensene.typ,
            alt: "",
          });
          if (!zapis.ok) throw new Error(zapis.error);

          setNahravane((n) =>
            n.map((x) => (x.id === stopka ? { ...x, hotovo: true } : x)),
          );
          // Po chvíli riadok zmizne — obrázok už je v mriežke
          setTimeout(
            () => setNahravane((n) => n.filter((x) => x.id !== stopka)),
            1500,
          );
        } catch (e) {
          setNahravane((n) => n.filter((x) => x.id !== stopka));
          show(
            e instanceof Error ? e.message : "Nahrání se nezdařilo.",
            "error",
          );
        }
      }

      // Server akcia zneplatnila cestu — načíta sa aktuálny zoznam z databázy
      router.refresh();
    },
    [cielovyPriecinok, show, router],
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Filtre */}
      <div className="flex flex-wrap items-center gap-2 pb-4">
        {!zamknutyPriecinok && (
          <div className="flex flex-wrap items-center gap-1.5">
            <Chip
              aktivny={priecinok === "vse"}
              onClick={() => setPriecinok("vse")}
            >
              Vše
              <Pocet>{media.length}</Pocet>
            </Chip>
            {(Object.keys(PRIECINKY) as Priecinok[]).map((p) => (
              <Chip
                key={p}
                aktivny={priecinok === p}
                onClick={() => setPriecinok(p)}
              >
                {PRIECINKY[p]}
                <Pocet>{pocty[p] ?? 0}</Pocet>
              </Chip>
            ))}
          </div>
        )}

        <div className="relative ml-auto w-full sm:w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={hladat}
            onChange={(e) => setHladat(e.target.value)}
            placeholder="Hledat podle popisu"
            className="pl-9"
            aria-label="Hledat v obrázcích"
          />
        </div>
      </div>

      {/* Nahrávanie */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setPretahovanie(true);
        }}
        onDragLeave={() => setPretahovanie(false)}
        onDrop={(e) => {
          e.preventDefault();
          setPretahovanie(false);
          if (e.dataTransfer.files.length) void nahraj(e.dataTransfer.files);
        }}
        className={cn(
          "mb-5 rounded-[14px] border-[1.5px] border-dashed px-5 py-6 text-center transition-colors",
          pretahovanie
            ? "border-foreground bg-brand-yellow/40"
            : "border-foreground/25 bg-white/60",
        )}
      >
        <ImagePlus className="mx-auto mb-2 size-6 text-foreground/50" />
        <p className="text-[14px] font-semibold text-foreground">
          Přetáhněte fotky sem
        </p>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          nebo je vyberte v počítači. Zmenšíme je za vás.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <label className="flex items-center gap-2 text-[13px] text-muted-foreground">
            Uložit do složky
            <select
              value={cielovyPriecinok}
              onChange={(e) => {
                const p = e.target.value as Priecinok;
                setRucnyPriecinok(p);
                if (priecinok !== "vse") setPriecinok(p);
              }}
              className="rounded-[10px] border-[1.5px] border-foreground/20 bg-white px-2.5 py-1.5 text-[13px] font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
            >
              {(Object.keys(PRIECINKY) as Priecinok[]).map((p) => (
                <option key={p} value={p}>
                  {PRIECINKY[p]}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => vstupSuboru.current?.click()}
          >
            Vybrat fotky
          </Button>
        </div>
        <input
          ref={vstupSuboru}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) void nahraj(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {nahravane.length > 0 && (
        <ul className="mb-4 space-y-1.5" aria-live="polite">
          {nahravane.map((n) => (
            <li
              key={n.id}
              className="flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-foreground/15 bg-white px-3 py-2 text-[13px]"
            >
              {n.hotovo ? (
                <Check className="size-4 shrink-0 text-cta-green-dark" />
              ) : (
                <Loader2 className="size-4 shrink-0 animate-spin text-foreground/50" />
              )}
              <span className="truncate text-foreground">{n.nazov}</span>
              <span className="ml-auto shrink-0 text-muted-foreground">
                {n.hotovo ? "Hotovo" : "Zpracovávám…"}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Mriežka */}
      {zobrazene.length === 0 ? (
        <p className="rounded-[14px] border-[1.5px] border-foreground/12 bg-white px-5 py-10 text-center text-[14px] text-muted-foreground">
          {hladat
            ? "Nic neodpovídá hledání."
            : "V této složce zatím žádné obrázky nejsou."}
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {zobrazene.map((m) => {
            const vybrany = vybraneId === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => (naVyber ? naVyber(m) : naOtvorenie?.(m))}
                  className={cn(
                    "group block w-full overflow-hidden rounded-[12px] border-[1.5px] bg-white text-left transition-all",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2",
                    vybrany
                      ? "border-foreground shadow-[0_0_0_3px_var(--color-brand-yellow)]"
                      : "border-foreground/15 hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_12px_24px_-14px_rgba(0,0,0,0.4)]",
                  )}
                >
                  <span className="relative block aspect-[4/3] bg-muted">
                    <Image
                      src={m.url}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 240px"
                      className="object-cover"
                    />
                    {vybrany && (
                      <span className="absolute right-2 top-2 inline-flex size-6 items-center justify-center rounded-full border-[1.5px] border-foreground bg-brand-yellow">
                        <Check className="size-3.5 text-foreground" />
                      </span>
                    )}
                    {!m.alt && (
                      <span className="absolute bottom-2 left-2 rounded-[6px] border-[1.5px] border-foreground/25 bg-white/95 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground/70">
                        Bez popisu
                      </span>
                    )}
                  </span>
                  <span className="block px-2.5 py-2">
                    <span className="block truncate text-[12.5px] font-semibold text-foreground">
                      {m.alt || m.storagePath.split("/").pop()}
                    </span>
                    <span className="block text-[11.5px] text-muted-foreground">
                      {m.width}×{m.height} · {formatVelkost(m.sizeBytes)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chip({
  aktivny,
  children,
  onClick,
}: {
  aktivny: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={aktivny}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] px-2.5 py-1.5 text-[13px] font-semibold transition-colors",
        aktivny
          ? "border-foreground bg-brand-yellow text-foreground"
          : "border-foreground/15 bg-white text-foreground/70 hover:border-foreground/40 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Pocet({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-bold text-foreground/45">{children}</span>
  );
}

export function formatVelkost(bajty: number | null) {
  if (!bajty) return "—";
  if (bajty < 1024) return `${bajty} B`;
  if (bajty < 1024 * 1024) return `${Math.round(bajty / 1024)} kB`;
  return `${(bajty / 1024 / 1024).toFixed(1)} MB`;
}
