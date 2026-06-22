import type { MetadataRoute } from "next";
import { getContentSlugs } from "@/lib/content";
import { siteConfig, staticPages } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [jobSlugs, companySlugs, careerSlugs] = await Promise.all([
    getContentSlugs("jobs"),
    getContentSlugs("companies"),
    getContentSlugs("careers"),
  ]);

  return [
    ...staticPages.map((pathname) => ({
      url: `${siteConfig.siteUrl}${pathname}`,
      lastModified: new Date(),
    })),
    ...jobSlugs.map((slug) => ({
      url: `${siteConfig.siteUrl}/jobs/${slug}`,
      lastModified: new Date(),
    })),
    ...companySlugs.map((slug) => ({
      url: `${siteConfig.siteUrl}/companies/${slug}`,
      lastModified: new Date(),
    })),
    ...careerSlugs.map((slug) => ({
      url: `${siteConfig.siteUrl}/careers/${slug}`,
      lastModified: new Date(),
    })),
  ];
}