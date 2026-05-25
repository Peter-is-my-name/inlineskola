import type { Metadata } from "next";
import UnderConstruction from "@/components/sections/UnderConstruction";

export const metadata: Metadata = {
  title: "Organizace | Ve výstavbě",
  description: "Stránka je ve výstavbě. Brzy zde najdete informace o naší organizaci.",
};

export default function OrganizacePage() {
  return <UnderConstruction />;
}
