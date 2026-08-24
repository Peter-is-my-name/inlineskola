import type { Metadata } from "next";
import { PartyPopper } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SportNav } from "@/components/layout/SportNav";
import Footer from "@/components/layout/Footer";
import { DalsiNabidka } from "@/components/sections/DalsiNabidka";
import { getTextyStranky } from "@/lib/content/pages";
import { getKartyStranky } from "@/lib/content/karty";

/*
  Texty i karty téhle stránky jsou v administraci — rozvržení je společné
  pro celou sekci „Dále nabízíme" (viz DalsiNabidka).
*/
const STRANKA = "dale-nabizime/narozeninove-oslavy";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTextyStranky(STRANKA);
  return {
    title: t.text("meta_title", "Narozeninové oslavy"),
    description: t.text("meta_description", ""),
  };
}

export default async function Stranka() {
  const [t, { karty, kroky }] = await Promise.all([
    getTextyStranky(STRANKA),
    getKartyStranky(STRANKA),
  ]);

  return (
    <>
      <Navbar />
      <main className="pt-[72px] lg:pt-[80px]">
        <SportNav />
        <DalsiNabidka
          ikona={<PartyPopper className="h-3.5 w-3.5" />}
          pill={t.text("pill", "Oslavy")}
          nadpis={t.text("heading", "Narozeninové oslavy")}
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
        />
      </main>
      <Footer />
    </>
  );
}
