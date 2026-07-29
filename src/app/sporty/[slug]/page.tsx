import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABanner from "@/components/sections/CTABanner";
import SportDetail from "@/components/sections/SportDetail";
import { getSportDetail, getSportNavRows } from "@/lib/content/sports";

export async function generateStaticParams() {
  const rows = await getSportNavRows();
  return rows.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getSportDetail(slug);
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
  const detail = await getSportDetail(slug);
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
