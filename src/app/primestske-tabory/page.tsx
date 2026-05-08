import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import TaboryContent from "./TaboryContent";

export const metadata: Metadata = {
  title: "Příměstské tábory",
  description:
    "Letní příměstské tábory v Praze — inline bruslení, cyklo, vodácké, freestyle koloběžky, multisport a pobytové tábory pro děti.",
};

export default function PrimestskeTaboryPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Léto 2026"
          title="Příměstské tábory"
          highlight="tábory"
          subtitle="Dostupné lokality, termíny během celého léta, skvělá atmosféra a děti se opravdu něco naučí. Nenechte Vaše děti, aby se o prázdninách nudily."
          emoji="🏕️"
        />
        <TaboryContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
