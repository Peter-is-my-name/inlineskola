import type { MetadataRoute } from "next";

const BASE_URL = "https://inlineskola.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/organizace", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/krouzky-pro-deti", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/kurzy-pro-dospele", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/individualni-vyuka", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/jednodenni-akce", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/primestske-tabory", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/kontakt", priority: 0.7, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
