import type { Metadata } from "next";
import UnderConstruction from "@/components/sections/UnderConstruction";

export const metadata: Metadata = {
  title: "Fotogalerie | Ve výstavbě",
  description: "Stránka je ve výstavbě. Brzy zde najdete fotogalerii z našich kurzů a akcí.",
};

export default function GaleriePage() {
  return <UnderConstruction />;
}
