import type { MetadataRoute } from "next";
import { getSportNavRows } from "@/lib/content/sports";

const BASE_URL = "https://inlineskola.cz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/organizace", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/krouzky-pro-deti", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/kurzy-pro-dospele", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/individualni-vyuka", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/jednodenni-akce", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/primestske-tabory", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/kontakt", priority: 0.7, changeFrequency: "yearly" as const },
    { url: "/eshop", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/galerie", priority: 0.6, changeFrequency: "weekly" as const },
    { url: "/vseobecne-podminky", priority: 0.3, changeFrequency: "yearly" as const },
    ...(await getSportNavRows()).map((s) => ({
      url: `/sporty/${s.slug}`,
      priority: 0.65,
      changeFrequency: "monthly" as const,
    })),
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
