import type { MetadataRoute } from "next";
import { getPublishedArticleSlugs } from "@/lib/blog";
import { articleCategories } from "@/lib/article-categories";
import { legacyItineraryDetails } from "@/lib/legacy-itineraries";
import { siteConfig } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/guide`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/itineraries`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/articles`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/travel-info`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteConfig.url}/videos`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/gallery`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/reviews`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/about`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const itineraryRoutes: MetadataRoute.Sitemap = legacyItineraryDetails.map((item) => ({
    url: `${siteConfig.url}/itineraries/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = articleCategories.map((category) => ({
    url: `${siteConfig.url}/articles/category/${category.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  let articleSlugs: string[] = [];
  try {
    articleSlugs = await getPublishedArticleSlugs();
  } catch {
    articleSlugs = [];
  }
  const articleRoutes: MetadataRoute.Sitemap = articleSlugs.map((slug) => ({
    url: `${siteConfig.url}/articles/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...itineraryRoutes,
    ...categoryRoutes,
    ...articleRoutes,
  ];
}
