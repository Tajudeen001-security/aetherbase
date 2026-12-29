import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://aetherbase-six.vercel.app").replace(/\/$/, "");
  return [{ url: `${base}/agents`, changeFrequency: "monthly", priority: 0.6 }];
}
