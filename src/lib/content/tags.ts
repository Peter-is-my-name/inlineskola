/*
  Cache tagy — jediné miesto, kde sú definované.

  Pri publikovaní zmeny v admine sa zavolá revalidateTag(...) s príslušným
  tagom a Next.js presne zneplatní len dotknutý obsah. Vďaka tomu môžu mať
  dáta cacheLife('max') — neexpirujú preventívne, obnovia sa až keď sa
  naozaj niečo zmení.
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
