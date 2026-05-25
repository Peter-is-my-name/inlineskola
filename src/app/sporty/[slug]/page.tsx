import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UnderConstruction from "@/components/sections/UnderConstruction";
import { SPORT_NAV_ROWS } from "@/data/sport-nav";

export function generateStaticParams() {
  return SPORT_NAV_ROWS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const row = SPORT_NAV_ROWS.find((r) => r.slug === slug);
  if (!row) return { title: "Sport | Ve výstavbě" };
  return {
    title: `${row.label} | Ve výstavbě`,
    description: `Stránka je ve výstavbě. Brzy zde najdete informace o ${row.label}.`,
  };
}

export default async function SportLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const row = SPORT_NAV_ROWS.find((r) => r.slug === slug);
  if (!row) notFound();

  return <UnderConstruction />;
}
