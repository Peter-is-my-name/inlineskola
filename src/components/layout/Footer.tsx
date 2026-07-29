import Link from "next/link";
import { cacheLife } from "next/cache";
import { Facebook, Instagram, Youtube, Images } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { getSportNavRows } from "@/lib/content/sports";
import { getContact, getSocials, getLegalEntities } from "@/lib/content/settings";

/*
  Sítě, které umí patička zobrazit. Musí odpovídat polím v administraci
  (Nastavení → Sociální sítě) — jinak by správce vyplňoval odkaz, který
  se nikde neobjeví.
*/
const SITE = [
  { kluc: "facebook", popis: "Inlineškola na Facebooku", ikona: Facebook },
  { kluc: "instagram", popis: "Inlineškola na Instagramu", ikona: Instagram },
  { kluc: "youtube", popis: "Inlineškola na YouTube", ikona: Youtube },
  { kluc: "rajce", popis: "Fotogalerie na Rajčeti", ikona: Images },
] as const;

/*
  Aktuálny rok do copyrightu.

  Musí byť Cache Component. Pri zapnutých Cache Components Next.js zakazuje
  čítať aktuálny čas priamo v Server Component — inak by sa rok zapiekol do
  statického HTML pri builde a 1. januára by web ukazoval starý rok, kým by
  ho niekto znovu nenasadil. `cacheLife('days')` zabezpečí, že sa obnoví
  najneskôr do dňa.
*/
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const SITEMAP = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
  { href: "/eshop", label: "Eshop" },
];

export default async function Footer() {
  const [sportRows, contact, socials, entities] = await Promise.all([
    getSportNavRows(),
    getContact(),
    getSocials(),
    getLegalEntities(),
  ]);

  const SPORTY = sportRows.map((s) => ({
    href: `/sporty/${s.slug}`,
    label: s.label,
  }));

  /** "+420 724 929 269" → "724 92 92 69" pre zobrazenie */
  const displayPhone = (raw: string) => raw.replace(/^\+420\s*/, "");

  return (
    <footer className="px-4 sm:px-6 lg:px-10 pb-10">
      <div className="mx-auto max-w-[1440px] rounded-banner bg-footer-bg text-footer-fg px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Logo + tagline column */}
          <div className="lg:col-span-4">
            <Logo variant="footer-header" />
            <p
              className="mt-12 lg:mt-16 font-display font-semibold text-white text-2xl sm:text-3xl leading-[1.2] max-w-[18ch]"
            >
              Naučte se s námi bruslit jako profík.
            </p>
          </div>

          <NavCol heading="Sitemap" links={SITEMAP} />
          <NavCol heading="Kurzy" links={SPORTY} />

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold text-white text-base mb-3">Společnost</h4>
            <div className="space-y-3 text-footer-muted text-base leading-snug">
              {entities.map((e) => (
                <div key={e.ic}>
                  <p>{e.name}</p>
                  <p>IČ: {e.ic}</p>
                  <p>{e.address}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold text-white text-base mb-3">Kontakt</h4>
            <ul className="space-y-1 text-footer-muted text-base">
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                  {contact.email}
                </a>
              </li>
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {displayPhone(phone)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <a
            href={`mailto:${contact.email}`}
            className="text-footer-muted text-lg hover:text-white transition-colors"
          >
            {contact.email}
          </a>
          <div className="flex items-center gap-5">
          <p className="font-display font-semibold text-white text-lg sm:text-xl">
            Sledujte nás na sociálních sítích!
          </p>
          {/*
            Ikony vznikají z nastavení, ne natvrdo. Když správce odkaz
            v administraci smaže, ikona zmizí — a nezůstane odkaz, který
            vede nikam.
          */}
          <div className="flex items-center gap-3">
            {SITE.filter((s) => socials[s.kluc]).map((s) => (
              <a
                key={s.kluc}
                href={socials[s.kluc]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.popis}
                className="inline-flex size-14 items-center justify-center rounded-tile bg-brand-yellow text-foreground hover:scale-105 transition-transform"
              >
                <s.ikona className="size-6" />
              </a>
            ))}
          </div>
          </div>
        </div>

        <hr className="mt-10 border-white/10" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-footer-muted text-xs sm:text-sm">
          <p>© <CopyrightYear /> Inlineškola.cz</p>
          <a
            href="https://nosleephouse.cz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            Made by
            {/*
              Malé SVG s CSS filtrem (brightness-0 invert) pro bílou verzi
              při hoveru — next/image by tu jen přidal režii bez užitku.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/nsh-black.svg"
              alt="nosleephouse logo"
              className="h-4 w-auto brightness-0 invert"
            />
            nosleephouse™
          </a>
          <div className="flex gap-4">
            <Link href="/zasady-ochrany-osobnich-udaju" className="hover:text-white">
              Zásady ochrany osobních údajů
            </Link>
            <Link href="/vseobecne-podminky" className="hover:text-white">
              Všeobecné podmínky
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function NavCol({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="lg:col-span-2">
      <h4 className="font-display font-semibold text-white text-base mb-3">{heading}</h4>
      <ul className="space-y-1 text-footer-muted text-base">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
