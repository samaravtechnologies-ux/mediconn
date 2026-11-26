import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import type { BrandingConfig } from "@/components/admin/BrandingHeaderFooterManager";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mediconconsultants/",
    Icon: LinkedInIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/medicongroupofficial/",
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/medicongroupofficial/",
    Icon: FacebookIcon,
  },
];

export default function Footer({ config }: { config?: BrandingConfig | null } = {}) {
  const showBanner = config?.showFooterBanner !== false;
  const showBrandCol = config?.showFooterBrandCol !== false;
  const showRegOffice = config?.showFooterRegisteredOffice !== false;
  const showCorpOffice = config?.showFooterCorporateOffice !== false;
  const showSupport = config?.showFooterSalesSupport !== false;
  const showSocials = config?.showFooterSocials !== false;
  const showBottomBar = config?.showFooterBottomBar !== false;

  const bannerSubtitle = config?.footerBannerSubtitle || "Start a conversation";
  const bannerTitle = config?.footerBannerTitle || "We are optimists who love to work together.";
  const bannerCtaText = config?.footerBannerCtaText || "Contact Medicon";
  const bannerCtaLink = config?.footerBannerCtaLink || "/contact-2/";
  const footerLogo = config?.footerLogoUrl || "/brand/medicon-logo-white.svg";
  const footerBlurb = config?.footerBlurb || "A Unit of Medi Consultant Pvt. Ltd. Taking care of your patients' health claims so you can focus on care.";
  const corporateOffice = config?.corporateOffice || "270, Udyog Vihar, Phase-2, Sector 20, Gurugram, Haryana - 122002";
  const registeredOffice = config?.registeredOffice || "101, 1st floor, Medicon Complex, Metro Pillar No. 804, Sector-15, Dwarka, New Delhi - 110078";
  const supportEmail = config?.supportEmail || "corpoffice@medicongroupindia.com";
  const phoneMobile = config?.phoneMobile || "+91-7777000560";
  const copyright = config?.copyrightText || `© ${new Date().getFullYear()} Medi Consultant Private Limited. All rights reserved.`;

  return (
    <footer className="bg-ink text-white">
      {showBanner && (
        <div className="mx-auto max-w-350 px-5 pt-16 sm:px-8 lg:pt-20">
          <div className="grid gap-8 rounded-[var(--radius-card)] bg-white/5 p-9 sm:p-12 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[13px] font-bold text-cyan-300">{bannerSubtitle}</p>
              <p className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                {bannerTitle}
              </p>
            </div>
            <Link
              href={bannerCtaLink}
              className="justify-self-start rounded-full bg-white px-7 py-4 text-sm font-bold text-ink transition-colors duration-200 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white md:justify-self-end"
            >
              {bannerCtaText}
            </Link>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-350 gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        {showBrandCol && (
          <div>
            <Link
              href="/"
              aria-label="Medicon Group — home"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={footerLogo}
                alt="Medicon Group"
                className="h-13 w-auto object-contain max-h-16"
              />
            </Link>
            <p className="mt-5 text-sm leading-7 text-white/70">
              {footerBlurb}
            </p>
            {showSocials && (
              <ul className="mt-6 flex gap-3">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors duration-200 hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {showRegOffice && (
          <div>
            <h2 className="flex items-center gap-2 text-[13px] font-bold text-cyan-300">
              <MapPin aria-hidden="true" className="size-4" />
              Registered Office
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 whitespace-pre-line">
              {registeredOffice}
            </p>
          </div>
        )}

        {showCorpOffice && (
          <div>
            <h2 className="flex items-center gap-2 text-[13px] font-bold text-cyan-300">
              <Building2 aria-hidden="true" className="size-4" />
              Corporate Office
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 whitespace-pre-line">
              {corporateOffice}
            </p>
          </div>
        )}

        {showSupport && (
          <div>
            <h2 className="flex items-center gap-2 text-[13px] font-bold text-cyan-300">
              <Mail aria-hidden="true" className="size-4" />
              Sales and Support
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Interested in our solutions? Contact our sales representatives.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${supportEmail}`}
                  className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-cyan-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phoneMobile.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center gap-1.5 text-white/90 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {phoneMobile}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>

      {showBottomBar && (
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-350 flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/55 sm:flex-row sm:px-8">
            <p>{copyright}</p>
          <ul className="flex gap-6">
            <li>
              <Link
                href="/blog/"
                className="transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Insights
              </Link>
            </li>
            <li>
              <Link
                href="/faq/"
                className="transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/contact-2/"
                className="transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Locate us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      )}
    </footer>
  );
}
