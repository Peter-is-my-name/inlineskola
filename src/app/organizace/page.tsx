import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import OrganizaceContent from "./OrganizaceContent";

export const metadata: Metadata = {
  title: "Organizace",
  description:
    "Sportovní projekt Inlineškola.cz vznikl v roce 2012. Poznejte náš tým zkušených instruktorů a vše o naší organizaci.",
};

export default function OrganizacePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="O nás"
          title="Naše organizace"
          highlight="organizace"
          subtitle="Sportovní projekt Inlineškola.cz vznikl v roce 2012. Během této doby jsme uspořádali stovky kurzů, příměstských táborů a dalších sportovních akcí."
          emoji="🏫"
        />
        <OrganizaceContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
