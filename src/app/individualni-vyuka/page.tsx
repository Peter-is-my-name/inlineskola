import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import IndividualniContent from "./IndividualniContent";

export const metadata: Metadata = {
  title: "Individuální výuka",
  description:
    "Individuální výuka inline bruslení, ledního bruslení, lyžování a cyklistiky v Praze. Přizpůsobíme se vašemu tempu a cílům.",
};

export default function IndividualniVyukaPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Výuka na míru"
          title="Individuální výuka"
          highlight="Individuální"
          subtitle="Výuka přizpůsobená přesně vám — vašemu tempu, věku a cílům. Zkušený instruktor pouze pro vás."
          emoji="🎯"
        />
        <IndividualniContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
