import type { Metadata } from "next";
import { getSeoConfig } from "@/app/actions/seo";

export const SITE_NAME = "Medicon Group";
export const SITE_URL = "https://www.medicongroupindia.com";
export const DEFAULT_DESCRIPTION =
  "Medicon Group India takes care of your patient's health claims so you can focus on the business. TPA desk management, payment recovery, hospital empanelment, and healthcare consulting.";
export const SOCIAL_IMAGE = "/media/banners/medicon-portfolio-2026-cover.png";

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const socialTitle = `${title} – ${SITE_NAME}`;

  return {
    title,
    description,
    keywords: keywords && keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: SOCIAL_IMAGE,
          alt: "Medicon Group healthcare consulting and claims management",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

export async function getDynamicPageMetadata({
  route,
  fallbackTitle,
  fallbackDescription,
  fallbackPath,
  fallbackKeywords = [],
  type = "website",
}: {
  route: string;
  fallbackTitle: string;
  fallbackDescription: string;
  fallbackPath: string;
  fallbackKeywords?: string[];
  type?: "website" | "article";
}): Promise<Metadata> {
  let title = fallbackTitle;
  let description = fallbackDescription;
  let keywords = fallbackKeywords;
  let ogTitle = "";
  let ogDescription = "";
  let ogImage = SOCIAL_IMAGE;
  let canonical = fallbackPath;
  let noIndex = false;

  try {
    const seo = await getSeoConfig(route);
    if (seo) {
      if (seo.metaTitle) title = seo.metaTitle;
      if (seo.metaDescription) description = seo.metaDescription;
      if (seo.metaKeywords && seo.metaKeywords.length > 0) keywords = seo.metaKeywords;
      if (seo.ogTitle) ogTitle = seo.ogTitle;
      if (seo.ogDescription) ogDescription = seo.ogDescription;
      if (seo.ogImage) ogImage = seo.ogImage;
      if (seo.canonical) canonical = seo.canonical;
      if (seo.noIndex !== undefined) noIndex = seo.noIndex;
    }
  } catch {
    // Fall back to parameters
  }

  const socialTitle = ogTitle || `${title} – ${SITE_NAME}`;
  const socialDesc = ogDescription || description;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonical || fallbackPath,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url: canonical || fallbackPath,
      siteName: SITE_NAME,
      title: socialTitle,
      description: socialDesc,
      images: [
        {
          url: ogImage || SOCIAL_IMAGE,
          alt: "Medicon Group healthcare consulting and claims management",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDesc,
      images: [ogImage || SOCIAL_IMAGE],
    },
  };
}
