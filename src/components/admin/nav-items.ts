import {
  LayoutDashboard,
  GraduationCap,
  Tent,
  Images,
  Users,
  FileText,
  ImageIcon,
  Settings,
  Inbox,
  History,
  type LucideIcon,
} from "lucide-react";

/*
  Jediná definícia navigácie — používa ju desktopové bočné menu aj mobilný
  drawer. Keby existovala dvakrát, skôr či neskôr sa rozíde.
*/
export type NavItem = { href: string; label: string; icon: LucideIcon };
export type NavGroup = { titulok: string | null; polozky: NavItem[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    titulok: null,
    polozky: [
      { href: "/admin", label: "Přehled", icon: LayoutDashboard },
      { href: "/admin/zpravy", label: "Zprávy z webu", icon: Inbox },
    ],
  },
  {
    titulok: "Obsah",
    polozky: [
      { href: "/admin/sporty", label: "Sporty a kurzy", icon: GraduationCap },
      { href: "/admin/tabory", label: "Příměstské tábory", icon: Tent },
      { href: "/admin/galerie", label: "Fotogalerie", icon: Images },
      { href: "/admin/tym", label: "Náš tým", icon: Users },
    ],
  },
  {
    titulok: "Web",
    polozky: [
      { href: "/admin/stranky", label: "Stránky", icon: FileText },
      { href: "/admin/media", label: "Média", icon: ImageIcon },
      { href: "/admin/zmeny", label: "Historie změn", icon: History },
      { href: "/admin/nastaveni", label: "Nastavení", icon: Settings },
    ],
  },
];

/** Presná zhoda pre prehľad, inak zhoda na začiatku cesty. */
export function jeAktivna(href: string, pathname: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}
