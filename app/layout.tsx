import type { Metadata } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { getSiteConfig } from "@/app/actions/siteConfig";
import type { BrandingConfig } from "@/components/admin/BrandingHeaderFooterManager";
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
} from "@/lib/seo";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Medicon Group – Simplifying Claims",
    template: "%s – Medicon Group",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: "Medicon Group – Simplifying Claims",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE,
        alt: "Medicon Group healthcare consulting and claims management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medicon Group – Simplifying Claims",
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/brand/medicon-logo.png"),
  email: "corpoffice@medicongroupindia.com",
  telephone: "+91-11-45038610",
  sameAs: [
    "https://www.linkedin.com/company/mediconconsultants/",
    "https://www.instagram.com/medicongroupofficial/",
    "https://www.facebook.com/medicongroupofficial/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  let brandingConfig: BrandingConfig | null = null;
  try {
    brandingConfig = await getSiteConfig("branding");
  } catch {
    // Fall back to defaults
  }

  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${figtree.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {brandingConfig?.faviconUrl && (
          <link rel="icon" href={brandingConfig.faviconUrl} />
        )}
        {brandingConfig?.appleTouchIconUrl && (
          <link rel="apple-touch-icon" href={brandingConfig.appleTouchIconUrl} />
        )}
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <SiteShell brandingConfig={brandingConfig}>{children}</SiteShell>
      </body>
    </html>
  );
}
