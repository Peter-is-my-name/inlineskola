import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import ContactFormSection from "@/components/sections/ContactFormSection";
import KontaktHero from "./KontaktHero";

export const metadata: Metadata = {
  title: "Kontakt | Inlineškola.cz",
  description:
    "Máte dotazy? Napište nebo zavolejte. Kontaktní údaje, adresy a online formulář pro přihlášení do kurzů Inlineškola.cz.",
};

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <KontaktHero />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
