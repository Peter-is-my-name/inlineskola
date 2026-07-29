import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  /*
    Cache Components — umožňuje `use cache`, `cacheTag` a `cacheLife`.
    Dokumentácia Next.js to priamo odporúča pre CMS: dlhá životnosť cache
    + presná invalidácia tagom pri publikovaní, namiesto preventívneho
    vypršiavania. Bez tohto flagu by `use cache` nefungovalo.
  */
  cacheComponents: true,

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "inlineskola.cz" },
      { protocol: "https", hostname: "i.ytimg.com" },
      // Obrázky nahrané klientom cez admin panel
      {
        protocol: "https",
        hostname: "urhevjkksshyifozidgt.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "www.figma.com",
        pathname: "/api/mcp/asset/**",
      },
    ],
  },
};

export default nextConfig;
