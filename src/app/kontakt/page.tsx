import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import KontaktContent from "./KontaktContent";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktujte Inlineškola.cz — přihlaste se na kurz, zeptejte se na termíny nebo nám napište jakýkoli dotaz.",
};

export default function KontaktPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Jsme tu pro vás"
          title="Kontaktujte nás"
          highlight="nás"
          subtitle="Ozvěte se nám e-mailem nebo telefonicky. Rádi odpovíme na všechny vaše dotazy a pomůžeme vám vybrat ten správný kurz."
          emoji="📬"
        />
        <KontaktContent />
      </main>
      <Footer />
    </>
  );
}
