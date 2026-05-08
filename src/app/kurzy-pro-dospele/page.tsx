import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import KurzyDospeleContent from "./KurzyDospeleContent";

export const metadata: Metadata = {
  title: "Kurzy pro dospělé",
  description:
    "Kurzy inline bruslení, ledního bruslení a paddleboardu pro dospělé v Praze. Naučte se perfektně brzdit a ovládnout bruslení.",
};

export default function KurzyProDospolePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Pro dospělé"
          title="Kurzy pro dospělé"
          highlight="dospělé"
          subtitle="Připravili jsme zajímavé kurzy, kde se mohou dospělí zlepšit ve všech dovednostech. Především se naučí perfektně zabrzdit."
          emoji="⛸️"
        />
        <KurzyDospeleContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
