import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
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
  if (!row) return { title: "Sport" };
  return {
    title: row.label,
    description: `Inlineškola.cz — ${row.label}: kurzy, kroužky a akce v Praze.`,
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

  return (
    <>
      <Navbar />
      <main className="pt-[88px]">
        <PageHero
          badge={row.label}
          title={`${row.label} s Inlineškola.cz`}
          highlight={row.label}
          subtitle="Kompletní přehled kurzů, kroužků a táborů pro tuto disciplínu připravujeme. Mezitím nás neváhejte kontaktovat — rádi poradíme s výběrem termínu a úrovně."
        />
        <section className="pb-20 px-4 sm:px-6 lg:px-10">
          <div className="max-w-[720px] mx-auto flex flex-col items-center text-center gap-8">
            <Image
              src={row.icon}
              alt=""
              width={192}
              height={192}
              className="h-40 w-40 sm:h-48 sm:w-48"
            />
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/krouzky-pro-deti"
                className="inline-flex rounded-pill bg-brand-yellow text-brand-yellow-ink font-semibold px-6 py-3 text-sm shadow-[0_10px_24px_-14px_rgba(140,113,17,0.55)] hover:scale-[1.03] transition-transform"
              >
                Kroužky pro děti
              </Link>
              <Link
                href="/kurzy-pro-dospele"
                className="inline-flex rounded-pill border-2 border-foreground/15 bg-background-soft font-semibold px-6 py-3 text-sm hover:border-brand-orange/40 transition-colors"
              >
                Kurzy pro dospělé
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex rounded-pill bg-foreground text-background font-semibold px-6 py-3 text-sm hover:scale-[1.03] transition-transform"
              >
                Kontakt
              </Link>
            </div>
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
