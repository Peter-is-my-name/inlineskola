import { getSportNavRows } from "@/lib/content/sports";
import { getNabidkaMenu } from "@/lib/content/dale-nabizime";
import NavbarClient from "./NavbarClient";

/*
  Server wrapper — načíta športy z databázy a odovzdá ich klientskej
  navigácii (tá potrebuje usePathname a stav otvoreného menu).

  API ostáva rovnaké (`<Navbar />`), takže stránky sa nemenili.
*/
export default async function Navbar() {
  // Položky „Dále nabízíme" jdou z databáze — nová stránka se objeví sama.
  const [sportRows, dalsiNabidka] = await Promise.all([
    getSportNavRows(),
    getNabidkaMenu(),
  ]);
  return <NavbarClient sportRows={sportRows} dalsiNabidka={dalsiNabidka} />;
}
