import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Fotogalerie",
  description:
    "Momenty z kurzů, táborů a akcí Inlineškola.cz — bruslení, kolečkové brusle, paddleboardy a další sporty v Praze.",
};

export default function GaleriePage() {
  return (
    <>
      <Navbar />
      <main className="pt-[88px]">
        <GalleryStrip hideMoreLink />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
