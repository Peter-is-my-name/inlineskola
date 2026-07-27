/*
  Team photos + names sourced from the client's live site
  (inlineskola.cz/nas-tym-2/) — leadership bios summarized from the
  same page, instructor photos downloaded to /public/team.
*/

export interface TeamMember {
  name: string;
  photo: string;
  bio?: string;
}

export const LEADERSHIP: TeamMember[] = [
  {
    name: "Mgr. Vojtěch Škop",
    photo: "/team/vojtech-skop.jpg",
    bio: "Založil Inlineškolu v roce 2012. Vystudoval sportovní management na FTVS UK a od té doby se naplno věnuje bruslení a vedení celé školy. Ve volném čase ho baví adrenalinové sporty — kitesurfing, lyžování, kanoistika i cyklistika.",
  },
  {
    name: "Mgr. Kateřina Škopová",
    photo: "/team/katerina-skopova.jpg",
    bio: "Zkušená instruktorka s výbornými organizačními a vůdčími schopnostmi. Vystudovala FTVS a PřF UK se zaměřením na vzdělávání. Bruslení učí už 8 let, ve volném čase vede skauty a ráda cestuje, běhá a plave.",
  },
  {
    name: "Mgr. Petr Štefan",
    photo: "/team/petr-stefan.jpg",
    bio: "Absolvent sportovního managementu na FTVS UK, výborný bruslař a spolehlivý vedoucí táborů. Stará se také o administrativní chod školy. Baví ho bruslení, hokej, cyklistika a rodina.",
  },
];

export const INSTRUCTORS: TeamMember[] = [
  { name: "Mirek Dolenský", photo: "/team/mirek-dolensky.png" },
  { name: "Jakub Dědek", photo: "/team/jakub-dedek.png" },
  { name: "Šárka", photo: "/team/sarka.jpg" },
  { name: "Veronika Borůvková", photo: "/team/veronika-boruvkova.jpg" },
  { name: "Jan Přibík", photo: "/team/jan-pribik.jpg" },
  { name: "Klára Sedláčková", photo: "/team/klara-sedlackova.jpg" },
  { name: "Adam Jelínek", photo: "/team/adam-jelinek.jpg" },
  { name: "Jan Pražák", photo: "/team/jan-prazak.jpg" },
  { name: "Nela Petrová", photo: "/team/nela-petrova.jpg" },
  { name: "Hana Navrátilová", photo: "/team/hana-navratilova.jpg" },
  { name: "Matěj Rzepecki", photo: "/team/matej-rzepecki.jpg" },
  { name: "Veronika Kopecká", photo: "/team/veronika-kopecka.jpg" },
  { name: "Ellen Pelikánová", photo: "/team/ellen-pelikanova.jpg" },
  { name: "Daniel Iltis", photo: "/team/daniel-iltis.png" },
  { name: "Andrea Lokvencová", photo: "/team/andrea-lokvencova.jpg" },
  { name: "Karolína Pelikánšová", photo: "/team/karolina-pelikanska.jpg" },
  { name: "Tomáš Emr", photo: "/team/tomas-emr.jpg" },
  { name: "Nikola Lokvenčová", photo: "/team/nikola-lokvencova.jpg" },
  { name: "Petr Kudláček", photo: "/team/petr-kudlacek.jpg" },
  { name: "Jan Zahradníček", photo: "/team/jan-zahradnicek.jpg" },
  { name: "Adam Dvorský", photo: "/team/adam-dvorsky.jpg" },
  { name: "Kateřina Králová", photo: "/team/katerina-kralova.jpg" },
];
