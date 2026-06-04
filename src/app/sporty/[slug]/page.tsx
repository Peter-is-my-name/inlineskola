import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABanner from "@/components/sections/CTABanner";
import SportDetail from "@/components/sections/SportDetail";
import { SPORT_NAV_ROWS } from "@/data/sport-nav";
import { getSportDetail } from "@/data/sports-detail";

export function generateStaticParams() {
  return SPORT_NAV_ROWS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getSportDetail(slug);
  if (!detail) return { title: "Sport | Inlineškola.cz" };
  return {
    title: `${detail.title} | Inlineškola.cz`,
    description: detail.description,
  };
}

export default async function SportLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getSportDetail(slug);
  if (!detail) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav active={detail.slug} />
        <SportDetail detail={detail} />
        <GalleryStrip />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
