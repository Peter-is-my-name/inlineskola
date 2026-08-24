import { getSocials } from "@/lib/content/settings";

/*
  Žlutý rámeček s odkazy na sítě.

  Používají ho noční jízdy: termíny se vyhlašují na Instagramu a
  Facebooku, takže odkaz musí být přímo na stránce, ne až v patičce.
  Adresy bere z nastavení webu — když je klient v administraci změní,
  změní se i tady.
*/
const SITE = [
  { kluc: "instagram", nazov: "Instagram" },
  { kluc: "facebook", nazov: "Facebook" },
] as const;

export async function SocialniOdkazy({ poznamka }: { poznamka: string }) {
  const socials = await getSocials();
  const odkazy = SITE.map((s) => ({ ...s, href: socials[s.kluc] })).filter(
    (s) => Boolean(s.href),
  );

  if (odkazy.length === 0) return null;

  return (
    <section className="py-4 pb-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="rounded-2xl bg-brand-yellow p-6">
          <p className="mb-3 font-medium text-black">{poznamka}</p>
          <div className="flex flex-wrap gap-3">
            {odkazy.map((s) => (
              <a
                key={s.kluc}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-[10px] border-2 border-black bg-black px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-black"
              >
                {s.nazov}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
