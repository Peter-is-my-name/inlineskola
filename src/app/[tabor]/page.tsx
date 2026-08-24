import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { TaborStranka } from "@/components/sections/TaborStranka";
import { getCampPage, getCampPageSlugs, getCampMeta } from "@/lib/content/tabory";

/*
  Vlastní stránka tábora přímo v kořeni adresy — /inline-primestsky-tabor-cerny-most.

  Tvar adres si přál klient a odpovídá starému webu, aby odkazy z Googlu,
  letáků a e-mailů dál fungovaly. Statické cesty (/kontakt, /sporty/…) mají
  ve směrování přednost, takže sem spadne jen to, co jinam nepatří; co není
  tábor, skončí na 404.
*/
export async function generateStaticParams() {
  const slugy = await getCampPageSlugs();
  return slugy.map((tabor) => ({ tabor }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tabor: string }>;
}): Promise<Metadata> {
  const { tabor } = await params;
  const t = await getCampPage(tabor);
  if (!t) return { title: "Stránka nenalezena" };

  const popis =
    t.intro.split(/\n\s*\n/)[0]?.trim() ||
    t.description ||
    `${t.categoryLabel} — příměstský tábor ${t.location}.`;

  return {
    title: `${t.categoryLabel} ${t.location} — příměstský tábor`,
    description: popis.slice(0, 300),
    alternates: { canonical: `/${t.slug}` },
  };
}

export default async function TaborPage({
  params,
}: {
  params: Promise<{ tabor: string }>;
}) {
  const { tabor } = await params;
  const detail = await getCampPage(tabor);
  if (!detail) notFound();

  const meta = await getCampMeta();

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <TaborStranka tabor={detail} meta={meta} />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
