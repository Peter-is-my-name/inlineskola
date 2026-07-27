/*
  Gallery album directory — real album titles, dates, photo counts,
  thumbnails and links sourced from the client's live Rajče feed
  (rajce.idnes.cz/inlineskola), which is what actually powers the old
  site's /galerie/ page. The old page renders thumbnails as inline
  background-images (not <img> tags), which is why they don't show up
  in a plain scrape — the real thumbnail URLs were pulled from each
  album row's style attribute and downloaded to /public/gallery.
*/

export interface GalleryAlbum {
  title: string;
  dateRange: string;
  photoCount: number;
  url: string;
  thumbnail: string;
}

export interface GalleryCategory {
  key: string;
  label: string;
  icon: string;
  albums: GalleryAlbum[];
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    key: "bruslení",
    label: "Inline bruslení",
    icon: "/illustrations/brusleni.svg",
    albums: [
      {
        title: "Ládví — inline",
        dateRange: "20. 7. – 24. 7. 2026",
        photoCount: 95,
        url: "https://www.rajce.idnes.cz/inlineskola/album/branik-cyklo-20-7-24-7-2026",
        thumbnail: "/gallery/ladvi-inline-v2.jpg",
      },
      {
        title: "Líbeznice — inline",
        dateRange: "26. 8. – 30. 8. 2024",
        photoCount: 94,
        url: "https://www.rajce.idnes.cz/inlineskola/album/libeznice-inline-26-30-8",
        thumbnail: "/gallery/libeznice-inline-v2.jpg",
      },
    ],
  },
  {
    key: "cyklistika",
    label: "Cyklistika",
    icon: "/illustrations/cyklistika.svg",
    albums: [
      {
        title: "Braník — cyklo",
        dateRange: "20. 7. – 24. 7. 2026",
        photoCount: 2,
        url: "https://www.rajce.idnes.cz/inlineskola/album/branik-cyklo-20-7-24-7-2026-2",
        thumbnail: "/gallery/branik-cyklo-v2.jpg",
      },
      {
        title: "Ládví — cyklo",
        dateRange: "20. 7. – 24. 7.",
        photoCount: 23,
        url: "https://www.rajce.idnes.cz/inlineskola/album/20-7-24-7-ladvi-cyklo",
        thumbnail: "/gallery/ladvi-cyklo-v2.jpg",
      },
      {
        title: "Kbely — cyklo",
        dateRange: "19. 8. – 23. 8. 2024",
        photoCount: 84,
        url: "https://www.rajce.idnes.cz/inlineskola/album/kbely-cyklo-19-8-23-8-2024-2",
        thumbnail: "/gallery/kbely-cyklo-v2.jpg",
      },
    ],
  },
  {
    key: "voda",
    label: "Vodácké sporty",
    icon: "/illustrations/blue-kayak.svg",
    albums: [
      {
        title: "Braník — voda",
        dateRange: "20. 7. – 24. 7. 2026",
        photoCount: 130,
        url: "https://www.rajce.idnes.cz/inlineskola/album/branik-voda-20-07-24-07-2026",
        thumbnail: "/gallery/branik-voda-v2.jpg",
      },
      {
        title: "Trója — inline/voda",
        dateRange: "28. 7. – 1. 8. 2025",
        photoCount: 71,
        url: "https://www.rajce.idnes.cz/inlineskola/album/troja-inine-voda-28-7-1-8-2025",
        thumbnail: "/gallery/troja-voda-v2.jpg",
      },
    ],
  },
  {
    key: "paddleboardy",
    label: "Paddleboardy",
    icon: "/illustrations/paddleboardy.svg",
    albums: [
      {
        title: "Paddleboardy",
        dateRange: "28. 7. – 1. 8.",
        photoCount: 15,
        url: "https://www.rajce.idnes.cz/inlineskola/album/paddleboardy-28-7-1-8",
        thumbnail: "/gallery/paddleboardy-v2.jpg",
      },
    ],
  },
  {
    key: "koloběžky",
    label: "Freestyle koloběžky",
    icon: "/illustrations/kolobezky.svg",
    albums: [
      {
        title: "Řeporyje — koloběžky",
        dateRange: "19. 8. – 23. 8.",
        photoCount: 26,
        url: "https://www.rajce.idnes.cz/inlineskola/album/reporyje-kolobezky-19-8-23-8",
        thumbnail: "/gallery/reporyje-kolobezky-v2.jpg",
      },
    ],
  },
  {
    key: "multisport",
    label: "Multisport tábory",
    icon: "/illustrations/orange-tent.svg",
    albums: [
      {
        title: "Multisport — Chuchle",
        dateRange: "7. 7. – 11. 7. 2025",
        photoCount: 37,
        url: "https://www.rajce.idnes.cz/inlineskola/album/multisport-chuchle-7-7-11-7-2025",
        thumbnail: "/gallery/multisport-chuchle-v2.jpg",
      },
    ],
  },
];

export const RAJCE_PROFILE_URL = "https://inlineskola.rajce.idnes.cz/";
