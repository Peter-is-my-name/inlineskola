import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import KrouzkyContent from "./KrouzkyContent";

export const metadata: Metadata = {
  title: "Kroužky pro děti",
  description:
    "Pravidelné kroužky inline bruslení, ledního bruslení, freestyle koloběžek, cyklistiky, lyžování a paddleboardu pro děti v Praze.",
};

export default function KrouzkyProDetiPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Pro děti 4–15 let"
          title="Kroužky pro děti"
          highlight="děti"
          subtitle="Pravidelné kroužky a jednodenní campy pro děti. Učíme zábavnou a hravou formou — různá cvičení prokládáme zajímavými hrami."
          emoji="🛼"
        />
        <KrouzkyContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
