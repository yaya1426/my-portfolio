import type { MetadataRoute } from "next";
import { getAllWork } from "@/data/work";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
    ...getAllWork().map((work) => ({
      url: `${base}/projects/${work.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
