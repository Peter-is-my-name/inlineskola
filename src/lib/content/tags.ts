/*
  Cache tagy — jediné miesto, kde sú definované.

  Pri publikovaní zmeny v admine sa zavolá updateTag(...) s príslušným
  tagom a Next.js presne zneplatní len dotknutý obsah. Vďaka tomu môžu mať
  dáta cacheLife('max') — neexpirujú preventívne, obnovia sa až keď sa
  naozaj niečo zmení.

  Prečo updateTag a nie revalidateTag(tag, "max"), ktoré dokumentácia
  všeobecne odporúča: "max" znamená stale-while-revalidate — po publikovaní
  sa stránka iba OZNAČÍ a prvý návštevník ešte dostane starú verziu, až
  druhý novú. Klient to videl ako „úpravy fungují jen někdy" a stará
  verzia visela aj 35 hodín, kým na ňu niekto neprišiel. updateTag cache
  vyprázdni hneď; ďalší dotaz počká na čerstvé dáta. Overené meraním
  v produkčnom režime (september 2026).
*/
export const TAGS = {
  sports: "sports",
  sport: (slug: string) => `sport:${slug}`,
  camps: "camps",
  gallery: "gallery",
  team: "team",
  settings: "settings",
  pages: "pages",
  page: (slug: string) => `page:${slug}`,
} as const;
