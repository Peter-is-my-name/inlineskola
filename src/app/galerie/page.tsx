import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import GalleryAlbums from "@/components/sections/GalleryAlbums";
import { getGalleryCategories } from "@/lib/content/gallery";
import { getSocials } from "@/lib/content/settings";

export const metadata: Metadata = {
  title: "Fotogalerie | Inlineškola.cz",
  description: "Fotogalerie z kurzů, táborů a sportovních akcí Inlineškola.cz.",
};

export default async function GaleriePage() {
  const [categories, socials] = await Promise.all([
    getGalleryCategories(),
    getSocials(),
  ]);

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />

        <GalleryAlbums categories={categories} />

        {/* Full archive + social CTA */}
        <section className="py-4 pb-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
            <div className="rounded-[28px] bg-brand-yellow p-8 sm:p-10 text-center">
              <p className="font-display font-semibold text-foreground text-xl sm:text-2xl mb-2">
                Chcete vidět úplně všechny fotky?
              </p>
              <p className="text-foreground/70 text-base mb-6">
                Celý archiv alb ze všech kroužků, táborů a akcí najdete na našem Rajčeti,
                nejnovější zákulisí pak na Instagramu a Facebooku.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={socials.rajce ?? "https://inlineskola.rajce.idnes.cz/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border-2 border-black bg-foreground text-background px-6 py-2.5 font-medium transition-colors duration-200 hover:bg-white hover:text-foreground"
                >
                  Všechna alba na Rajčeti <ArrowRight className="size-4" />
                </a>
                <a
                  href={socials.instagram ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-6 py-2.5 font-medium transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Instagram @inlineskola.cz
                </a>
                <a
                  href={socials.facebook ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-[10px] border-2 border-black bg-black text-white px-6 py-2.5 font-medium transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  Facebook inlineskola.cz
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
