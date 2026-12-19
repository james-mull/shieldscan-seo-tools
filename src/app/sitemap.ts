import type { MetadataRoute } from "next";
import { SEO_GUIDES } from "@/data/seoPages";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://shieldscan-tools.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${BASE_URL}/credit-repair-diy`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${BASE_URL}/medical-bill-auditor`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/lease-red-flag-scanner`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/property-tax-appeal`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  const programmatic: MetadataRoute.Sitemap = SEO_GUIDES.map((g) => ({
    url: `${BASE_URL}${g.basePath}/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...core, ...programmatic];
}
