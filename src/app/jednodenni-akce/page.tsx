import type { Metadata } from "next";
import UnderConstruction from "@/components/sections/UnderConstruction";

export const metadata: Metadata = {
  title: "Jednodenní akce | Ve výstavbě",
  description: "Stránka je ve výstavbě. Brzy zde najdete informace o jednodenních akcích.",
};

export default function JednodenníAkcePage() {
  return <UnderConstruction />;
}
