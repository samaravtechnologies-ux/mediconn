import type { Metadata } from "next";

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
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const socialTitle = `${title} – ${SITE_NAME}`;

  return {
    title,
    description,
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
