import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";

const SITEMAP = [
  { href: "/organizace", label: "Organizace" },
  { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
  { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
  { href: "/individualni-vyuka", label: "Individuální výuka" },
  { href: "/jednodenni-akce", label: "Jednodenní akce" },
  { href: "/primestske-tabory", label: "Příměstské tábory" },
  { href: "/eshop", label: "Eshop" },
];

const SPORTY = [
  { href: "/sporty/brusleni", label: "Bruslení" },
  { href: "/sporty/freestyle-kolobezky", label: "Freestyle koloběžky" },
  { href: "/sporty/ledni-brusleni", label: "Lední bruslení" },
  { href: "/sporty/paddleboardy", label: "Paddleboardy" },
  { href: "/sporty/kanoistika", label: "Kanoistika" },
  { href: "/sporty/lyzovani", label: "Lyžování" },
  { href: "/sporty/cyklistika", label: "Cyklistika" },
];

export default function Footer() {
  return (
    <footer className="px-4 sm:px-6 lg:px-10 pb-10">
      <div className="mx-auto max-w-[1440px] rounded-banner bg-footer-bg text-footer-fg px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Logo + tagline column */}
          <div className="lg:col-span-4">
            <Logo variant="footer" />
            <p
              className="mt-12 lg:mt-16 font-display font-semibold text-white text-2xl sm:text-3xl leading-[1.2] max-w-[18ch]"
            >
              Naučte se s námi bruslit jako profík.
            </p>
            <a
              href="mailto:info@inlineskola.cz"
              className="mt-10 inline-block text-footer-muted text-lg hover:text-white transition-colors"
            >
              info@inlineskola.cz
            </a>
          </div>

          <NavCol heading="Sitemap" links={SITEMAP} />
          <NavCol heading="Kurzy" links={SPORTY} />

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold text-white text-base mb-3">Společnost</h4>
            <div className="space-y-3 text-footer-muted text-sm leading-snug">
              <div>
                <p>Sportfun Camp s.r.o.</p>
                <p>IČ: 04966881</p>
                <p>Ostravská 623, Praha 18</p>
              </div>
              <div>
                <p>Sportškola z.s.</p>
                <p>IČ: 07136323</p>
                <p>Štúrova 1755, Praha 4</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold text-white text-base mb-3">Kontakt</h4>
            <ul className="space-y-1 text-footer-muted text-sm">
              <li>
                <a href="mailto:info@inlineskola.cz" className="hover:text-white transition-colors">
                  info@inlineskola.cz
                </a>
              </li>
              <li>
                <a href="tel:+420724929269" className="hover:text-white transition-colors">
                  724 92 92 69
                </a>
              </li>
              <li>
                <a href="tel:+420775552557" className="hover:text-white transition-colors">
                  775 55 25 57
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-footer-muted text-sm">
            Sledujte nás na Instagramu a Facebooku!
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/inlineskola.cz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inlineškola na Facebooku"
              className="inline-flex size-14 items-center justify-center rounded-tile bg-brand-yellow text-foreground hover:scale-105 transition-transform"
            >
              <Facebook className="size-6" fill="currentColor" />
            </a>
            <a
              href="https://www.instagram.com/inlineskola.cz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inlineškola na Instagramu"
              className="inline-flex size-14 items-center justify-center rounded-tile bg-brand-yellow text-foreground hover:scale-105 transition-transform"
            >
              <Instagram className="size-6" />
            </a>
          </div>
        </div>

        <hr className="mt-10 border-white/10" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-footer-muted text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Inlineškola.cz</p>
          <p>
            Made by{" "}
            <Link href="https://pexxa.com" className="hover:text-white">
              PEXXA
            </Link>
          </p>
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
      <ul className="space-y-1 text-footer-muted text-sm">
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
