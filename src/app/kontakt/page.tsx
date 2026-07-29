import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import ContactFormSection from "@/components/sections/ContactFormSection";
import KontaktHero from "./KontaktHero";
import { getTextyStranky } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Kontakt | Inlineškola.cz",
  description:
    "Máte dotazy? Napište nebo zavolejte. Kontaktní údaje, adresy a online formulář pro přihlášení do kurzů Inlineškola.cz.",
};

export default async function KontaktPage() {
  const t = await getTextyStranky("kontakt");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <KontaktHero
          pill={t.text("pill", "Kontakty")}
          heading={t.text(
            "heading",
            "Máte dotazy? Stačí nám napsat nebo zavolat",
          )}
        />
        <ContactFormSection
          zdroj="/kontakt"
          formHeading={t.text("form_heading", "Máte dotazy? Kontaktujte nás!")}
          formNote={t.text(
            "form_note",
            "Chcete se dozvědět více o našich službách? Kontaktujte nás a zjistěte, jak vám naše služby mohou pomoci.",
          )}
        />
      </main>
      <Footer />
    </>
  );
}
