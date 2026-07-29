import type { Metadata } from "next";
import { Poppins, Manrope } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Inlineškola.cz – Sportujte s námi pro radost",
    template: "%s | Inlineškola.cz",
  },
  description:
    "Kurzy inline a ledního bruslení, příměstské tábory, kroužky a další sporty pro děti i dospělé v Praze od roku 2012. Bruslení, koloběžky, paddleboardy, kanoistika, lyžování a cyklistika.",
  keywords: [
    "inline bruslení Praha",
    "kurzy bruslení děti",
    "lední bruslení kurzy",
    "příměstské tábory Praha",
    "individuální výuka bruslení",
    "freestyle koloběžky",
    "paddleboardy Praha",
    "Inlineškola",
  ],
  metadataBase: new URL("https://inlineskola.cz"),
  /*
    Web je jen česky. Odkaz na /en by sliboval jazykovou verzi, která
    neexistuje — vyhledávače by na ni narazily a hlásily chybu.
  */
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Inlineškola.cz – Sportujte s námi pro radost",
    description:
      "Kurzy inline a ledního bruslení, příměstské tábory, kroužky a další sporty pro děti i dospělé v Praze od roku 2012.",
    url: "https://inlineskola.cz",
    siteName: "Inlineškola.cz",
    locale: "cs_CZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inlineškola.cz – Sportujte s námi pro radost",
    description:
      "Kurzy inline a ledního bruslení, příměstské tábory, kroužky a další sporty pro děti i dospělé v Praze od roku 2012.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Inlineškola.cz",
  alternateName: "Inlineškola",
  description:
    "Kurzy inline a ledního bruslení, příměstské tábory, kroužky a další sporty pro děti i dospělé v Praze od roku 2012.",
  url: "https://inlineskola.cz",
  telephone: ["+420724929269", "+420775552557"],
  email: "info@inlineskola.cz",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Štúrova 1755",
    addressLocality: "Praha 4",
    postalCode: "14200",
    addressCountry: "CZ",
  },
  areaServed: { "@type": "City", name: "Praha" },
  priceRange: "Kč",
  foundingDate: "2012",
  sameAs: [
    "https://www.facebook.com/inlineskola.cz/",
    "https://www.instagram.com/inlineskola.cz/",
  ],
  subOrganization: [
    {
      "@type": "Organization",
      name: "Sportfun Camp s.r.o.",
      identifier: "04966881",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ostravská 623",
        addressLocality: "Praha 18",
        addressCountry: "CZ",
      },
    },
    {
      "@type": "Organization",
      name: "Sportškola z.s.",
      identifier: "07136323",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Štúrova 1755",
        addressLocality: "Praha 4",
        addressCountry: "CZ",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="cs"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
