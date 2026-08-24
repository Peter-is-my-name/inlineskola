import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import { getTextyStranky } from "@/lib/content/pages";
import ActivitiesBento from "@/components/sections/ActivitiesBento";
import GalleryStrip from "@/components/sections/GalleryStrip";
import ContactFormSection from "@/components/sections/ContactFormSection";
import CTABanner from "@/components/sections/CTABanner";

export default async function Home() {
  const t = await getTextyStranky("home");
  // Bez videa se ukáže jen fotka — tlačítko, které nic nepřehraje, tam nepatří.
  const video = t.text("video", "") || undefined;

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <Hero videoId={video} />
        <ActivitiesBento />
        <GalleryStrip />
        <ContactFormSection zdroj="/" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustrations/last-line-w-characters.svg"
          alt=""
          aria-hidden
          className="pointer-events-none w-full block -mt-24"
        />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
