import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ActivitiesBento from "@/components/sections/ActivitiesBento";
import GalleryStrip from "@/components/sections/GalleryStrip";
import ContactFormSection from "@/components/sections/ContactFormSection";
import CTABanner from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <Hero />
        <ActivitiesBento />
        <GalleryStrip />
        <ContactFormSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
