import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import JednodenníContent from "./JednodenníContent";

export const metadata: Metadata = {
  title: "Jednodenní akce",
  description:
    "Jednodenní inline campy, lyžařské campy, vodácké kroužky, dárkové poukázky, firemní akce a narozeninové oslavy v Praze.",
};

export default function JednodenníAkcePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Jednorázové akce"
          title="Jednodenní akce"
          highlight="Jednodenní"
          subtitle="Jednorázové akce pro děti i dospělé — campy, výlety, firemní akce, narozeninové oslavy a dárkové poukázky."
          emoji="🎉"
        />
        <JednodenníContent />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
