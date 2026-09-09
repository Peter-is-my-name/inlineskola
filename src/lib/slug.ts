/*
  Adresa stránky z názvu.

  „Noční jízdy Praha" → „nocni-jizdy-praha". Háčky a čárky se odstraní,
  cokoli jiného než písmeno nebo číslice se stane spojovníkem. Používá se
  v administraci při vytváření stránky, aby klient nemusel adresu vymýšlet
  — jen ji případně upraví.

  Bez závislostí, protože běží v prohlížeči i na serveru.
*/
export function naSlug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Tvar, který adresa musí mít: malá písmena bez háčků, číslice, spojovníky. */
export const SLUG_VZOR = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
