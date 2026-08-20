import Image from "next/image";

/*
  Dekorace stránky sportu — panáčci a linky podle návrhu (Figma 104:57).

  Klient si přál, aby panáčci odpovídali sportu: na inline bruslení
  bruslaři a linka s bruslaři, na lyžování lyžař a linka na lyžích. Proto
  se malé postavy berou z ikon sportu — jsou to tytéž kresby, jaké má
  návrh (rozměry sedí na desetinu).

  Linky jsou samostatné soubory bez postav, postava se na ně pokládá
  zvlášť. Jinak by pro každý sport musela vzniknout vlastní linka.

  Všechno je jen ozdoba: aria-hidden, bez reakce na myš a na malých
  displejích schované, aby text zůstal čitelný.
*/
type Sport = {
  /** Malá postava, která „jede" po lince. */
  postava: string;
  sirkaPostavy: number;
  vyskaPostavy: number;
  /** Velký nálepkový panáček u nadpisu. */
  velky: string;
  sirkaVelkeho: number;
  vyskaVelkeho: number;
};

const PODLA_SPORTU: Record<string, Sport> = {
  brusleni: {
    postava: "/illustrations/brusleni.svg",
    sirkaPostavy: 82,
    vyskaPostavy: 116,
    velky: "/illustrations/hero-purple-skater.svg",
    sirkaVelkeho: 210,
    vyskaVelkeho: 231,
  },
  "freestyle-kolobezky": {
    postava: "/illustrations/kolobezky.svg",
    sirkaPostavy: 98,
    vyskaPostavy: 125,
    velky: "/illustrations/kolobezky.svg",
    sirkaVelkeho: 98,
    vyskaVelkeho: 125,
  },
  "ledni-brusleni": {
    postava: "/illustrations/ledni-brusleni.svg",
    sirkaPostavy: 116,
    vyskaPostavy: 96,
    velky: "/illustrations/hero-yellow-skater.svg",
    sirkaVelkeho: 150,
    vyskaVelkeho: 126,
  },
  paddleboardy: {
    postava: "/illustrations/paddleboardy.svg",
    sirkaPostavy: 73,
    vyskaPostavy: 128,
    velky: "/illustrations/fullfilled-blue-character.svg",
    sirkaVelkeho: 240,
    vyskaVelkeho: 392,
  },
  kanoistika: {
    postava: "/illustrations/kanoistika.svg",
    sirkaPostavy: 106,
    vyskaPostavy: 94,
    velky: "/illustrations/blue-kayak.svg",
    sirkaVelkeho: 186,
    vyskaVelkeho: 165,
  },
  lyzovani: {
    postava: "/illustrations/lyzovani.svg",
    sirkaPostavy: 109,
    vyskaPostavy: 125,
    velky: "/illustrations/lyzovani.svg",
    sirkaVelkeho: 109,
    vyskaVelkeho: 125,
  },
  cyklistika: {
    postava: "/illustrations/cyklistika.svg",
    sirkaPostavy: 127,
    vyskaPostavy: 117,
    velky: "/illustrations/hero-yellow-cyclist.svg",
    sirkaVelkeho: 130,
    vyskaVelkeho: 121,
  },
};

function proSport(slug: string): Sport {
  return PODLA_SPORTU[slug] ?? PODLA_SPORTU.brusleni;
}

/** Velký panáček vlevo u nadpisu. */
export function VelkyPanacik({ slug }: { slug: string }) {
  const s = proSport(slug);
  return (
    <Image
      src={s.velky}
      alt=""
      aria-hidden
      width={s.sirkaVelkeho}
      height={s.vyskaVelkeho}
      className="pointer-events-none absolute left-2 top-8 z-0 hidden h-auto w-[120px] drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)] lg:block lg:left-10 lg:w-[170px]"
    />
  );
}

/*
  Plná linka přes celou šířku okna s postavami, které po ní „jedou".
  Používá se dvakrát: pod videem a před výběrem lokality — v návrhu je na
  obou místech.
*/
export function LinkaSPostavami({
  slug,
  varianta = "pod-videem",
}: {
  slug: string;
  varianta?: "pod-videem" | "pred-lokalitami";
}) {
  const s = proSport(slug);
  const podVideem = varianta === "pod-videem";

  return (
    <div
      aria-hidden
      className="pointer-events-none relative left-1/2 z-0 hidden w-screen -translate-x-1/2 lg:block"
    >
      <Image
        src="/illustrations/line-hero-section.svg"
        alt=""
        width={1440}
        height={219}
        className="block h-auto w-full"
      />

      {/* Postavy na lince — rozmístěné jako v návrhu */}
      <Image
        src={s.postava}
        alt=""
        width={s.sirkaPostavy}
        height={s.vyskaPostavy}
        className={`absolute h-[62px] w-auto ${
          podVideem ? "bottom-[24%] left-[14%]" : "bottom-[30%] left-[62%]"
        }`}
      />
      {podVideem && (
        <>
          <Image
            src={s.postava}
            alt=""
            width={s.sirkaPostavy}
            height={s.vyskaPostavy}
            className="absolute bottom-[30%] left-[27%] h-[52px] w-auto"
          />
          <Image
            src={s.postava}
            alt=""
            width={s.sirkaPostavy}
            height={s.vyskaPostavy}
            className="absolute bottom-[34%] left-[34%] h-[46px] w-auto"
          />
        </>
      )}
    </div>
  );
}

/** Nálepka u pravého dolního rohu videa — v návrhu tam leží velká brusle. */
export function PanacikUVidea({ slug }: { slug: string }) {
  const s = proSport(slug);
  return (
    <Image
      src={s.postava}
      alt=""
      aria-hidden
      width={s.sirkaPostavy}
      height={s.vyskaPostavy}
      className="pointer-events-none absolute -bottom-6 right-2 z-20 hidden h-auto w-[110px] drop-shadow-[0_12px_26px_rgba(0,0,0,0.22)] lg:block lg:right-4 lg:w-[140px]"
    />
  );
}
