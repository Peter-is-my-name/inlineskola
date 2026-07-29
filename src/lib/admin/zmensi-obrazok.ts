/*
  Zmenšenie obrázka v prehliadači pred nahraním.

  Prečo v prehliadači a nie na serveri:
    — fotka z mobilu má bežne 4–8 MB, čo je nad limitom tela požiadavky
      na Verceli (4,5 MB),
    — klient na pomalom pripojení by inak nahrával násobne dlhšie,
    — server nemusí riešiť spracovanie obrazu vôbec.

  PNG s priehľadnosťou necháme ako PNG — prevod na WebP by síce bol menší,
  ale logá a ilustrácie sa nahrávajú práve kvôli priehľadnosti.
*/
const MAX_HRANA = 2400;
const KVALITA = 0.85;

export type ZmenseneObrazok = {
  blob: Blob;
  sirka: number;
  vyska: number;
  typ: string;
};

export async function zmensiObrazok(subor: File): Promise<ZmenseneObrazok> {
  const bitmapa = await nacitajBitmapu(subor);

  const mierka = Math.min(1, MAX_HRANA / Math.max(bitmapa.width, bitmapa.height));
  const sirka = Math.round(bitmapa.width * mierka);
  const vyska = Math.round(bitmapa.height * mierka);

  const platno = document.createElement("canvas");
  platno.width = sirka;
  platno.height = vyska;

  const kontext = platno.getContext("2d");
  if (!kontext) {
    bitmapa.close?.();
    throw new Error("Prohlížeč neumí zpracovat obrázek.");
  }

  kontext.imageSmoothingQuality = "high";
  kontext.drawImage(bitmapa, 0, 0, sirka, vyska);
  bitmapa.close?.();

  const cielovyTyp = subor.type === "image/png" ? "image/png" : "image/webp";
  const blob = await new Promise<Blob | null>((vyries) =>
    platno.toBlob(vyries, cielovyTyp, KVALITA),
  );

  if (!blob) throw new Error("Obrázek se nepodařilo zpracovat.");

  return { blob, sirka, vyska, typ: cielovyTyp };
}

async function nacitajBitmapu(subor: File): Promise<ImageBitmap> {
  // createImageBitmap otočí fotku podľa EXIF — bez toho by fotky z mobilu
  // ležali na boku.
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(subor, { imageOrientation: "from-image" });
    } catch {
      // Staršie Safari createImageBitmap zo súboru nezvládne — spadneme nižšie.
    }
  }

  const url = URL.createObjectURL(subor);
  try {
    const obrazok = await new Promise<HTMLImageElement>((vyries, zamietni) => {
      const i = new Image();
      i.onload = () => vyries(i);
      i.onerror = () => zamietni(new Error("Soubor není platný obrázek."));
      i.src = url;
    });
    return await createImageBitmap(obrazok);
  } finally {
    URL.revokeObjectURL(url);
  }
}
