import Image from "next/image";
import { getTeam } from "@/lib/content/team";

/*
  Leadership (photo + bio) followed by the full instructor grid
  (photo + name only) — mirrors inlineskola.cz/nas-tym-2/ but in the
  new site's card/illustration language instead of a plain WP layout.
*/
export default async function TeamSection() {
  const { leadership: LEADERSHIP, instructors: INSTRUCTORS } = await getTeam();

  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-3">
          Vedení Inlineškoly
        </h2>
        <p className="text-gray-600 text-base text-center max-w-2xl mx-auto mb-10">
          Vždy se snažíme, aby veškeré naše sportovní akce a kurzy byly perfektně
          zorganizované a aby všichni naši klienti byli spokojení.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {LEADERSHIP.map((person) => (
            <div
              key={person.name}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center flex flex-col items-center"
            >
              <div className="relative size-40 sm:size-44 rounded-full overflow-hidden border-[3px] border-foreground mb-4">
                <Image src={person.photo} alt={person.name} fill sizes="176px" className="object-cover" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-base mb-2">
                {person.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{person.bio}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display font-semibold text-foreground text-2xl sm:text-3xl text-center mb-3">
          Naši instruktoři
        </h2>
        <p className="text-gray-600 text-base text-center max-w-2xl mx-auto mb-10">
          Všichni naši instruktoři jsou milí, pozitivní a trpěliví sportovci, kteří se
          pečlivě starají o svěřené děti. Jsou to profíci na svém místě.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8">
          {INSTRUCTORS.map((person) => (
            <div key={person.name} className="flex flex-col items-center text-center">
              <div className="relative size-32 sm:size-36 lg:size-40 rounded-full overflow-hidden border-[3px] border-foreground mb-3 transition-transform duration-200 hover:scale-105">
                <Image src={person.photo} alt={person.name} fill sizes="(min-width: 1024px) 160px, 144px" className="object-cover" />
              </div>
              <p className="text-foreground text-sm font-medium leading-snug">{person.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
