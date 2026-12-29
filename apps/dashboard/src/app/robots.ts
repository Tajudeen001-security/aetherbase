import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://aetherbase-six.vercel.app").replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: ["/agents", "/agents.json", "/llms.txt"], disallow: ["/", "/api/", "/login", "/dashboard/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
