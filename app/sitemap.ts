import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const primaryPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/about-medicon/"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/faq/"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/blog/"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/contact-2/"), changeFrequency: "monthly", priority: 0.6 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_PAGES.map((page) => ({
    url: absoluteUrl(`/${page.slug}/`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}/`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...primaryPages, ...servicePages, ...articlePages];
}
