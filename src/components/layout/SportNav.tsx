import { getSportNavRows } from "@/lib/content/sports";
import { SportNavClient } from "./SportNavClient";

/*
  Server wrapper — načíta športy z databázy a odovzdá ich klientskemu
  komponentu, ktorý rieši animácie a interakciu.

  Vďaka tomu ostáva verejné API rovnaké (`<SportNav active={slug} />`),
  takže žiadna z ~20 stránok sa nemusela meniť.
*/
export async function SportNav({
  active,
  className,
}: {
  active?: string;
  className?: string;
}) {
  const rows = await getSportNavRows();
  return <SportNavClient rows={rows} active={active} className={className} />;
}
