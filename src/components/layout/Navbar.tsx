import { getSportNavRows } from "@/lib/content/sports";
import NavbarClient from "./NavbarClient";

/*
  Server wrapper — načíta športy z databázy a odovzdá ich klientskej
  navigácii (tá potrebuje usePathname a stav otvoreného menu).

  API ostáva rovnaké (`<Navbar />`), takže stránky sa nemenili.
*/
export default async function Navbar() {
  const sportRows = await getSportNavRows();
  return <NavbarClient sportRows={sportRows} />;
}
