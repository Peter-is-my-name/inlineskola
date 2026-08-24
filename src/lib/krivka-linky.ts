/*
  Žlutá linka a body na ní.

  Linka je cesta (nebo kopec), po které postavičky jedou — takhle ji má
  návrh a takhle ji čte i návštěvník. Postava proto musí stát nohama na
  ní a být natočená podle svahu, ne viset kousek nad ní.

  Dřív byly postavy umístěné pevnými procenty (`bottom-24%`). Linka je
  ale sinusovka, takže její výška se s každým bodem mění — postavy byly
  podle měření 19 až 44 % výšky pásu vedle. Tady se výška i sklon
  dopočítají z té samé křivky, jakou kreslí obrázek, takže sedí vždy.

  Že se postavy mají natáčet, není domněnka — vyplývá to z návrhu.
  V `last-line-w-characters.svg`, kde je návrhář posadil sám, odpovídá
  otočení sklonu linky:

      x = 235  sklon  +1,5°   otočeno o  2°
      x = 722  sklon −16,0°   otočeno o ~21°
      x = 816  sklon −20,0°   otočeno o ~21°
      x = 852  sklon −21,8°   otočeno o ~25°
*/

/** Rozměry kreslicí plochy `line-hero-section.svg`. */
const SIRKA = 1440;
const VYSKA = 219;

/**
 * Tah linky, přepsaný z `line-hero-section.svg`.
 * Kreslí se zprava doleva, proto se u sklonu obrací znaménko.
 */
type Usek = [
  [number, number],
  [number, number],
  [number, number],
  [number, number],
];

const USEKY: Usek[] = [
  [
    [1440, 54.0869],
    [1281.93, -0.727883],
    [1068.13, -36.936],
    [800.275, 99.2197],
  ],
  [
    [800.275, 99.2197],
    [583.679, 209.318],
    [238.555, 264.157],
    [0, 153.463],
  ],
];

function naUseku(u: Usek, t: number) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = u;
  const s = 1 - t;
  return {
    x: s ** 3 * x0 + 3 * s * s * t * x1 + 3 * s * t * t * x2 + t ** 3 * x3,
    y: s ** 3 * y0 + 3 * s * s * t * y1 + 3 * s * t * t * y2 + t ** 3 * y3,
    dx: 3 * s * s * (x1 - x0) + 6 * s * t * (x2 - x1) + 3 * t * t * (x3 - x2),
    dy: 3 * s * s * (y1 - y0) + 6 * s * t * (y2 - y1) + 3 * t * t * (y3 - y2),
  };
}

export type BodNaLince = {
  /** Vodorovná poloha v procentech šířky pásu. */
  x: number;
  /** Výška linky v procentech výšky pásu, počítáno shora. */
  y: number;
  /** Sklon linky ve stupních, kladný = klesá doprava. */
  uhol: number;
};

/**
 * Kde je linka a jak je nakloněná v daném místě.
 *
 * @param xProcent poloha zleva v procentech šířky (0–100)
 */
export function bodNaLince(xProcent: number): BodNaLince {
  const X = (Math.min(100, Math.max(0, xProcent)) / 100) * SIRKA;

  for (const usek of USEKY) {
    const zacatek = naUseku(usek, 0).x;
    const konec = naUseku(usek, 1).x;
    if (X < Math.min(zacatek, konec) || X > Math.max(zacatek, konec)) continue;

    /*
      Ze souřadnice x se parametr křivky přímo spočítat nedá, hledá se
      půlením intervalu. Padesát kroků je pod přesnost jednoho pixelu
      a počítá se to jednou při vykreslení stránky.
    */
    let lo = 0;
    let hi = 1;
    const rosteDoprava = zacatek < konec;
    for (let i = 0; i < 50; i += 1) {
      const stred = (lo + hi) / 2;
      if (rosteDoprava === naUseku(usek, stred).x < X) lo = stred;
      else hi = stred;
    }

    const { y, dx, dy } = naUseku(usek, (lo + hi) / 2);
    // Tah je kreslený zprava doleva, sklon proto obracíme do směru čtení.
    const uhol = (Math.atan2(-dy, -dx) * 180) / Math.PI;
    return { x: xProcent, y: (y / VYSKA) * 100, uhol };
  }

  // Mimo tah — nemělo by nastat, ale ať se stránka nerozbije.
  return { x: xProcent, y: 50, uhol: 0 };
}
