/*
  Typy a konštanty knižnice obrázkov.

  Sú v samostatnom súbore bez `server-only`, pretože ich potrebujú aj
  klientské komponenty (mriežka, výber obrázka). Dotazy do databázy
  zostávajú v `media.ts`, ktorý sa do prehliadača nikdy nedostane.
*/
export const PRIECINKY = {
  team: "Tým",
  gallery: "Galerie",
  sports: "Sporty",
  camps: "Tábory",
  careers: "Kariéra",
  pages: "Stránky",
} as const;

export type Priecinok = keyof typeof PRIECINKY;

export function jePriecinok(hodnota: unknown): hodnota is Priecinok {
  return typeof hodnota === "string" && hodnota in PRIECINKY;
}

export type Medium = {
  id: string;
  url: string;
  alt: string;
  title: string | null;
  folder: Priecinok;
  width: number | null;
  height: number | null;
  sizeBytes: number | null;
  storagePath: string;
  createdAt: string;
};
