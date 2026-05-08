import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://inlineskola.cz/sitemap.xml",
    host: "https://inlineskola.cz",
  };
}
