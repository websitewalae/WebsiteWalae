import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://websitewalae.com";

  // Core static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "daily",
      priority: 1.0,
      images: [`${baseUrl}/logo.png`],
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      changeFrequency: "daily",
      priority: 0.9,
      images: [`${baseUrl}/images/tech_hero_bg.jpg`],
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pricing`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/start-a-project`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/best-digital-marketing-agency-in-hazratganj`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/images/articles/hazratganj-digital-marketing.jpg`],
    },
    ...[
      "website-development-lucknow",
      "digital-marketing-lucknow",
      "seo-lucknow",
      "social-media-marketing-lucknow",
      "ui-ux-design-lucknow",
      "video-production-lucknow",
      "content-creation-lucknow",
      "meta-ads-lucknow",
      "pr-lucknow"
    ].map(slug => ({
      url: `${baseUrl}/services/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  // Dynamic articles for Google Search & Discover indexing
  try {
    const articles = await getArticles();
    const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: article.updated_at || article.created_at || undefined,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [
        article.coverImage?.startsWith("http")
          ? article.coverImage
          : `${baseUrl}${article.coverImage || "/images/tech_hero_bg.jpg"}`,
      ],
    }));

    return [...staticPages, ...articleEntries];
  } catch {
    return staticPages;
  }
}
