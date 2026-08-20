/*
  Vytažení identifikátoru videa z odkazu na YouTube.

  Klient nebude hledat „ID videa" — zkopíruje adresu z prohlížeče. Přijmeme
  proto všechny běžné tvary odkazu i samotné ID.
*/
const VZORY = [
  /(?:youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/,
  /(?:youtu\.be\/)([\w-]{11})/,
  /(?:youtube\.com\/embed\/)([\w-]{11})/,
  /(?:youtube\.com\/shorts\/)([\w-]{11})/,
  /^([\w-]{11})$/,
];

export function vytiahniYoutubeId(vstup: string): string | null {
  const v = vstup.trim();
  if (!v) return null;

  for (const vzor of VZORY) {
    const zhoda = v.match(vzor);
    if (zhoda) return zhoda[1];
  }
  return null;
}

/** Odkaz na video pro předvyplnění pole v administraci. */
export function odkazNaVideo(id: string | null | undefined): string {
  return id ? `https://www.youtube.com/watch?v=${id}` : "";
}
