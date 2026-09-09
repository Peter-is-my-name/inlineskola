import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sparkles,
  MapPin,
  Gift,
  Briefcase,
  GraduationCap,
  Moon,
  PartyPopper,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { DalsiNabidka } from "@/components/sections/DalsiNabidka";
import { SocialniOdkazy } from "@/components/sections/SocialniOdkazy";
import { getTextyStranky } from "@/lib/content/pages";
import { getKartyStranky } from "@/lib/content/karty";
import {
  PREFIX,
  existujeNabidka,
  getNabidkaSlugy,
} from "@/lib/content/dale-nabizime";

/*
  Jedna stránka sekce „Dále nabízíme" — podle šablony `nabidka`.

  Dřív měla každá z šesti stránek vlastní soubor se stejným obsahem.
  Teď je jediný a stránky přibývají v administraci, ne v kódu. Co není
  publikované nebo neexistuje, končí na 404.
*/

/*
  Šest původních stránek má ikonu z ikonové sady, aby vypadaly jako dosud.
  Nové stránky mají emoji zvolené v administraci; bez něj obecnou jiskru.
*/
const IKONY: Record<string, React.ComponentType<{ className?: string }>> = {
  bruslirna: MapPin,
  "darkove-poukazky": Gift,
  "firemni-akce": Briefcase,
  "pro-skolky-a-skoly": GraduationCap,
  "nocni-jizdy": Moon,
  "narozeninove-oslavy": PartyPopper,
};

export async function generateStaticParams() {
  const slugy = await getNabidkaSlugy();
  return slugy.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!(await existujeNabidka(slug))) return { title: "Stránka nenalezena" };
  const t = await getTextyStranky(PREFIX + slug);
  return {
    title: t.text("meta_title", t.text("heading", "Dále nabízíme")),
    description: t.text("meta_description", ""),
    alternates: { canonical: `/${PREFIX}${slug}` },
  };
}

export default async function NabidkaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(await existujeNabidka(slug))) notFound();

  const stranka = PREFIX + slug;
  const [t, { karty, kroky }] = await Promise.all([
    getTextyStranky(stranka),
    getKartyStranky(stranka),
  ]);

  // Emoji zvolené v administraci má přednost před ikonou ze sady.
  const Ikona = IKONY[slug] ?? Sparkles;
  const emoji = t.text("icon", "");
  const ikona = emoji ? (
    <span aria-hidden className="text-[13px] leading-none">{emoji}</span>
  ) : (
    <Ikona className="h-3.5 w-3.5" />
  );

  const poznamka = t.text("social_note", "");

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <DalsiNabidka
          ikona={ikona}
          pill={t.text("pill", t.text("heading", ""))}
          nadpis={t.text("heading", "")}
          lead={t.text("lead", "")}
          kartyNadpis={t.text("cards_heading", "")}
          karty={karty}
          krokyNadpis={t.text("steps_heading", "")}
          kroky={kroky}
          odrazkyNadpis={t.text("bullets_heading", "")}
          odrazky={t.zoznam("bullets", [])}
          infoNadpis={t.text("info_heading", "")}
          info={t.zoznam("info", [])}
          ctaText={t.text("cta_label", "Kontaktujte nás")}
          patka={poznamka ? <SocialniOdkazy poznamka={poznamka} /> : undefined}
        />
      </main>
      <Footer />
    </>
  );
}
