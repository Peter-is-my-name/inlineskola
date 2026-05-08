import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Skater } from "@/components/illustrations/Skater";

const navColumns = [
  {
    title: "Pro děti",
    links: [
      { href: "/krouzky-pro-deti", label: "Kroužky pro děti" },
      { href: "/jednodenni-akce", label: "Jednodenní akce" },
      { href: "/primestske-tabory", label: "Příměstské tábory" },
    ],
  },
  {
    title: "Pro dospělé",
    links: [
      { href: "/kurzy-pro-dospele", label: "Kurzy pro dospělé" },
      { href: "/individualni-vyuka", label: "Individuální výuka" },
    ],
  },
  {
    title: "Inlineškola",
    links: [
      { href: "/organizace", label: "O nás" },
      { href: "/organizace#tym", label: "Náš tým" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-background mt-auto pt-16 pb-8 overflow-hidden">
      {/* Big yellow band */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="relative bg-primary rounded-[2.5rem] px-8 py-12 lg:px-14 lg:py-16 mb-10 overflow-hidden">
          {/* Decorative skater */}
          <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-32 h-44 -rotate-6">
            <Skater />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 relative z-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-foreground rounded-xl flex items-center justify-center">
                  <Skater className="w-7 h-9" variant="white" />
                </div>
                <span
                  className="font-heading font-black text-xl"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  Inline<span className="text-foreground/70">škola</span>
                  <span className="text-coral">.cz</span>
                </span>
              </Link>
              <p className="text-foreground/70 text-sm leading-relaxed max-w-xs mb-5">
                Sportovní projekt pro děti i dospělé v Praze od roku 2012. Bruslení,
                cyklistika, vodácké sporty, lyžování a další.
              </p>
              <div className="space-y-1.5 text-sm">
                <a
                  href="tel:+420123456789"
                  className="flex items-center gap-2 hover:text-coral transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +420 123 456 789
                </a>
                <a
                  href="mailto:info@inlineskola.cz"
                  className="flex items-center gap-2 hover:text-coral transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  info@inlineskola.cz
                </a>
                <div className="flex items-center gap-2 text-foreground/70">
                  <MapPin className="w-4 h-4 shrink-0" />
                  Praha, Česká republika
                </div>
              </div>
            </div>

            {/* Nav columns */}
            {navColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-bold text-sm mb-3 uppercase tracking-wider">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-foreground/75 hover:text-foreground hover:underline transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground border-t border-border pt-5">
          <span>© 2026 Inlineškola.cz · Všechna práva vyhrazena</span>
          <div className="flex gap-5">
            <Link href="/vseobecne-podminky" className="hover:text-foreground transition-colors">
              Všeobecné podmínky
            </Link>
            <a
              href="https://www.facebook.com/inlineskola.cz/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Facebook
            </a>
            <span>Made by PEXXA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
