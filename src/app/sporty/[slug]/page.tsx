import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layers } from "lucide-react";
import { ServiceTabs } from "./ServiceTabs";
import type { ServiceTab } from "./ServiceTabs";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABanner from "@/components/sections/CTABanner";
import SportDetail from "@/components/sections/SportDetail";
import { SectionPill } from "@/components/ui/SectionPill";
import { HighlightedHeading } from "@/components/ui/HighlightedHeading";
import { SPORT_NAV_ROWS } from "@/data/sport-nav";
import { getSportDetail } from "@/data/sports-detail";

const SPORT_SERVICES: Record<string, string[]> = {
  "brusleni": ["Kroužky", "Příměstské tábory", "Jednodenní campy", "Kurzy pro dospělé", "Individuální výuka", "Závody", "Pro školy a školky"],
  "freestyle-kolobezky": ["Kroužky", "Příměstské tábory", "Jednodenní campy", "Individuální výuka"],
  "ledni-brusleni": ["Kroužky", "Kurzy pro děti a dospělé", "Individuální výuka", "Pro školy a školky"],
  "paddleboardy": ["Výlety", "Příměstské tábory"],
  "kanoistika": ["Příměstské tábory", "Výlety", "Pro školy"],
  "lyzovani": ["Individuální výuka", "Kroužky", "Jednodenní campy"],
  "cyklistika": ["Kroužky", "Individuální výuka", "Příměstské tábory"],
};

const TAG_LINKS: Record<string, string> = {
  "Kroužky": "/krouzky-pro-deti",
  "Příměstské tábory": "/primestske-tabory",
  "Jednodenní campy": "/jednodenni-akce",
  "Kurzy pro dospělé": "/kurzy-pro-dospele",
  "Kurzy pro děti a dospělé": "/krouzky-pro-deti",
  "Individuální výuka": "/individualni-vyuka",
  "Závody": "/jednodenni-akce",
  "Pro školy a školky": "/dale-nabizime/pro-skolky-a-skoly",
  "Pro školy": "/dale-nabizime/pro-skolky-a-skoly",
  "Výlety": "/jednodenni-akce",
};

type TabContent = { description: string; ctaLabel: string; ctaLink: string };

const BRUSLENI_CONTENT: Record<string, TabContent> = {
  "Kroužky": {
    description: "Pravidelné kurzy inline bruslení pro děti i dospělé. Naučte se správný postoj, brzdění a pokročilé techniky pod dohledem zkušených instruktorů.",
    ctaLabel: "Zobrazit kroužky",
    ctaLink: "/krouzky-pro-deti",
  },
  "Příměstské tábory": {
    description: "Týdenní prázdninové tábory plné bruslení, her a zábavy. Ideální pro děti 6–15 let.",
    ctaLabel: "Zobrazit tábory",
    ctaLink: "/primestske-tabory",
  },
  "Jednodenní campy": {
    description: "Intenzivní jednodenní akce pro začátečníky i pokročilé. Skvělé na vyzkoušení nebo zdokonalení techniky.",
    ctaLabel: "Zobrazit akce",
    ctaLink: "/jednodenni-akce",
  },
  "Kurzy pro dospělé": {
    description: "Speciální kurzy přizpůsobené dospělým. Učíme se ve vašem tempu, v příjemné a motivující atmosféře.",
    ctaLabel: "Zobrazit kurzy",
    ctaLink: "/kurzy-pro-dospele",
  },
  "Individuální výuka": {
    description: "Lekce šité na míru přímo pro vás. Rychlý pokrok, termíny dle vaší domluvy.",
    ctaLabel: "Individuální výuka",
    ctaLink: "/individualni-vyuka",
  },
  "Závody": {
    description: "Pořádáme závodní akce pro všechny věkové kategorie. Přijďte si změřit síly!",
    ctaLabel: "Zobrazit akce",
    ctaLink: "/jednodenni-akce",
  },
  "Pro školy a školky": {
    description: "Výukové programy přímo na školách nebo na našich hřištích. Přizpůsobeno věku dětí.",
    ctaLabel: "Více informací",
    ctaLink: "/dale-nabizime/pro-skolky-a-skoly",
  },
};

const GENERIC_SERVICE_CONTENT: Record<string, TabContent> = {
  "Kroužky": {
    description: "Pravidelné kroužky pod vedením zkušených instruktorů. Naučte se nové dovednosti v přátelské a motivující atmosféře.",
    ctaLabel: "Zobrazit kroužky",
    ctaLink: "/krouzky-pro-deti",
  },
  "Příměstské tábory": {
    description: "Prázdninové tábory plné zábavy a sportu. Perfektní způsob, jak strávit léto aktivně a s novými kamarády.",
    ctaLabel: "Zobrazit tábory",
    ctaLink: "/primestske-tabory",
  },
  "Jednodenní campy": {
    description: "Intenzivní jednodenní akce pro všechny úrovně. Skvělá příležitost vyzkoušet nebo zdokonalit svou techniku.",
    ctaLabel: "Zobrazit akce",
    ctaLink: "/jednodenni-akce",
  },
  "Kurzy pro dospělé": {
    description: "Kurzy přizpůsobené tempu a potřebám dospělých. Učíme se v příjemné a motivující atmosféře.",
    ctaLabel: "Zobrazit kurzy",
    ctaLink: "/kurzy-pro-dospele",
  },
  "Kurzy pro děti a dospělé": {
    description: "Kurzy pro všechny věkové kategorie od dětí až po dospělé. Každý najde své tempo a styl výuky.",
    ctaLabel: "Zobrazit kurzy",
    ctaLink: "/krouzky-pro-deti",
  },
  "Individuální výuka": {
    description: "Lekce šité na míru vašim potřebám a tempu. Rychlý pokrok a flexibilní termíny dle dohody.",
    ctaLabel: "Individuální výuka",
    ctaLink: "/individualni-vyuka",
  },
  "Závody": {
    description: "Závodní akce pro všechny věkové kategorie a úrovně. Přijďte si užít soutěžní atmosféru!",
    ctaLabel: "Zobrazit akce",
    ctaLink: "/jednodenni-akce",
  },
  "Pro školy a školky": {
    description: "Výukové programy přizpůsobené věku dětí, realizované ve školách i na našich hřištích.",
    ctaLabel: "Více informací",
    ctaLink: "/dale-nabizime/pro-skolky-a-skoly",
  },
  "Pro školy": {
    description: "Speciální programy pro školní skupiny s přizpůsobeným výukovým plánem. Bezpečné a zábavné aktivity pro celou třídu.",
    ctaLabel: "Více informací",
    ctaLink: "/dale-nabizime/pro-skolky-a-skoly",
  },
  "Výlety": {
    description: "Organizované výlety pro skupiny i jednotlivce. Skvělý aktivní zážitek pro celou rodinu nebo partu.",
    ctaLabel: "Zobrazit akce",
    ctaLink: "/jednodenni-akce",
  },
};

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

  const specificContent = slug === "brusleni" ? BRUSLENI_CONTENT : {};
  const tabs: ServiceTab[] = (SPORT_SERVICES[slug] ?? []).map((label) => {
    const content = (specificContent as Record<string, TabContent>)[label] ?? GENERIC_SERVICE_CONTENT[label];
    return {
      label,
      description: content?.description ?? "",
      ctaLabel: content?.ctaLabel ?? "Více informací",
      ctaLink: content?.ctaLink ?? TAG_LINKS[label] ?? "/",
    };
  });

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav active={detail.slug} />
        <SportDetail detail={detail} />
        {tabs.length > 0 && (
          <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 text-center">
              <SectionPill tone="lilac" icon={<Layers className="h-3.5 w-3.5" />}>
                Nabídka
              </SectionPill>
              <HighlightedHeading as="h2" size="section" className="mt-5">
                Co u nás najdete
              </HighlightedHeading>
              <ServiceTabs tabs={tabs} />
            </div>
          </section>
        )}
        <GalleryStrip />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
