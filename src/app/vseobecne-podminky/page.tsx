import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Všeobecné obchodní podmínky",
  description:
    "Všeobecné obchodní podmínky a pravidla účasti u Inlineškola.cz — nahraďte tento text finální právní verzí od klienta.",
};

export default function VseobecnePodminkyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[88px]">
        <PageHero
          badge="Právní informace"
          title="Všeobecné obchodní podmínky"
          highlight="podmínky"
          subtitle="Níže je strukturovaný placeholder. Vložte sem finální znění z dokumentace klienta nebo od právníka."
        />
        <article className="pb-24 px-4 sm:px-6 lg:px-10">
          <div className="max-w-[720px] mx-auto">
            <p className="text-muted-foreground leading-relaxed">
              Tato stránka je zatím náhradní. Obsah z původního webu nebo z PDF
              podmínek je potřeba zkopírovat sem a naformátovat do sekcí (účast,
              platby, storno, odpovědnost, GDPR odkaz atd.).
            </p>
            <ul className="mt-6 space-y-3 text-foreground/90 list-disc pl-5">
              <li>Účast na kurzech a táborech</li>
              <li>Platby a fakturace</li>
              <li>Storno a náhradní termíny</li>
              <li>Odpovědnost za zdraví a vybavení</li>
              <li>Závěrečná ustanovení</li>
            </ul>
            <p className="mt-8">
              <Link
                href="/kontakt"
                className="font-semibold text-brand-orange underline-offset-4 hover:underline"
              >
                Máte dotaz k podmínkám? Napište nám.
              </Link>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
