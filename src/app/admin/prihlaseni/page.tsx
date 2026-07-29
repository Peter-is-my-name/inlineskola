import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Logo } from "@/components/illustrations/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Přihlášení | Správa webu",
  robots: { index: false, follow: false },
};

/*
  Formulár závisí na `searchParams` (kam presmerovať po prihlásení), čo je
  runtime dáta. Pri zapnutých Cache Components musí byť takéto čítanie
  v <Suspense>, inak by blokovalo vykreslenie celej stránky — statická
  časť sa zobrazí hneď a formulár dotečie.
*/
async function LoginFormSlot({
  searchParams,
}: {
  searchParams: Promise<{ odkial?: string }>;
}) {
  const { odkial } = await searchParams;
  return <LoginForm redirectTo={odkial ?? "/admin"} />;
}

/** Zástupný obsah, aby sa layout nehýbal počas načítania. */
function LoginFormSkeleton() {
  return (
    <div className="mt-8 space-y-5" aria-hidden>
      <div className="h-[74px] animate-pulse rounded-[10px] bg-foreground/5" />
      <div className="h-[74px] animate-pulse rounded-[10px] bg-foreground/5" />
      <div className="h-[50px] animate-pulse rounded-[10px] bg-foreground/10" />
    </div>
  );
}

export default function PrihlaseniPage({
  searchParams,
}: {
  searchParams: Promise<{ odkial?: string }>;
}) {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-12">
      {/* Dekoratívne doodly — rovnaký rukopis ako na verejnom webe */}
      <Image
        src="/illustrations/hero-orange-skate.svg"
        alt=""
        aria-hidden
        width={200}
        height={160}
        className="pointer-events-none absolute -left-6 bottom-10 hidden w-[150px] opacity-90 drop-shadow-[0_10px_22px_rgba(0,0,0,0.15)] md:block"
      />
      <Image
        src="/illustrations/orange-tent.svg"
        alt=""
        aria-hidden
        width={180}
        height={160}
        className="pointer-events-none absolute -right-4 top-12 hidden w-[130px] opacity-90 drop-shadow-[0_10px_22px_rgba(0,0,0,0.15)] md:block"
      />

      <div className="relative z-10 w-full max-w-[420px]">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-[24px] border-[1.5px] border-foreground/90 bg-white p-7 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.25)] sm:p-9">
          <h1 className="font-display text-[26px] font-semibold leading-tight text-foreground">
            Správa webu
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Přihlaste se a upravujte obsah stránek — kurzy, termíny, fotky
            i texty.
          </p>

          <Suspense fallback={<LoginFormSkeleton />}>
            <LoginFormSlot searchParams={searchParams} />
          </Suspense>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Zapomněli jste heslo? Ozvěte se nám na{" "}
          <a
            href="mailto:info@nosleephouse.cz"
            className="font-semibold text-foreground underline underline-offset-2"
          >
            info@nosleephouse.cz
          </a>
        </p>
      </div>
    </main>
  );
}
