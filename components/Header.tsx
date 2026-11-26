"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LogIn, Mail, Menu, Phone, X } from "lucide-react";
import type { BrandingConfig } from "@/components/admin/BrandingHeaderFooterManager";

type NavChild = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-medicon/" },
  {
    label: "Solutions",
    children: [
      { label: "TPA Desk Management", href: "/tpa-desk-management/" },
      { label: "Hospital Empanelment", href: "/hospital-empanelment/" },
      { label: "Payment Recovery", href: "/payment-recovery/" },
      { label: "Claim & Debt Management", href: "/claim-and-debt-management/" },
      { label: "Corporate Health Management", href: "/corporate-health-management/" },
    ],
  },
  {
    label: "Consultations",
    children: [
      { label: "Hospital Performance Transformation", href: "/hospital-performance-transformation/" },
      { label: "Hospital Accreditation", href: "/hospital-accreditation-consulting/" },
      { label: "NABH Accreditation", href: "/nabh-accreditation/" },
      { label: "Hospital Business Development", href: "/hospital-business-development/" },
      { label: "Medico Legal Consultation", href: "/medico-legal/" },
      { label: "Hospital Recruitment", href: "/hospital-recruitment/" },
    ],
  },
  { label: "FAQ", href: "/faq/" },
  { label: "Insights", href: "/blog/" },
  { label: "Contact", href: "/contact-2/" },
];

function isPathActive(pathname: string, href: string, includeChildren = false) {
  const current = pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
  const target = href === "/" ? href : href.replace(/\/+$/, "");

  if (current === target) return true;
  return includeChildren && target !== "/" && current.startsWith(`${target}/`);
}

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const sectionActive = item.children!.some((child) =>
    isPathActive(pathname, child.href),
  );

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[15px] font-bold transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
          sectionActive ? "text-accent" : "text-ink-soft"
        }`}
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-50 w-76 overflow-hidden rounded-card border border-border bg-paper py-2 shadow-lift">
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={isPathActive(pathname, child.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block px-5 py-2.5 text-[15px] transition-colors duration-150 hover:bg-mist hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${
                  isPathActive(pathname, child.href)
                    ? "bg-mist font-bold text-accent"
                    : "text-ink-soft"
                }`}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Header({ config }: { config?: BrandingConfig | null } = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const pathname = usePathname();
  const closeMobile = () => {
    setMobileOpen(false);
    setOpenSection(null);
  };

  const showTopbar = config?.topbarEnabled !== false;
  const showPhone = config?.showTopbarPhone !== false;
  const showEmail = config?.showTopbarEmail !== false;
  const showHours = config?.showTopbarHours !== false;
  const showAdminLink = config?.showTopbarAdminLink !== false;
  const showLogin = config?.showHospitalLogin !== false && config?.showTopbarLogin !== false;
  const showHeaderCta = config?.showHeaderCta !== false;

  const phoneLandline = config?.phoneLandline || "(011) 45038610";
  const phoneMobile = config?.phoneMobile || "+91-7777000560";
  const supportEmail = config?.supportEmail || "corpoffice@medicongroupindia.com";
  const workingHours = config?.workingHours || "Mon - Sat: 9:30 AM - 6:30 PM";
  const headerLogo = config?.headerLogoUrl || "/brand/medicon-logo.png";
  const headerLogoAlt = config?.headerLogoAlt || "Medicon Group";
  const headerCtaText = config?.headerCtaText || "Get in touch";
  const headerCtaLink = config?.headerCtaLink || "/contact-2/";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      {showTopbar && (
        <div className="bg-ink text-white">
          <div className="mx-auto flex max-w-350 items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
            <div className="flex items-center gap-5">
              {showPhone && (
                <a
                  href={`tel:${phoneMobile.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center gap-1.5 text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone aria-hidden="true" className="size-3.5" />
                  {phoneMobile}
                </a>
              )}
              {showEmail && (
                <a
                  href={`mailto:${supportEmail}`}
                  className="hidden items-center gap-1.5 text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
                >
                  <Mail aria-hidden="true" className="size-3.5" />
                  {supportEmail}
                </a>
              )}
            </div>
            <div className="flex items-center gap-4">
              {showHours && (
                <span className="text-white/60 hidden md:inline text-xs">
                  {workingHours}
                </span>
              )}
              {showAdminLink && (
                <Link
                  href="/admin"
                  className="hidden sm:flex items-center gap-1.5 font-medium text-slate-300 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-xs"
                >
                  Admin Panel
                </Link>
              )}
              {showLogin && (
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 font-bold text-cyan-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <LogIn aria-hidden="true" className="size-3.5" />
                  Hospital Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-350 items-center justify-between gap-5 px-5 py-4 sm:px-8">
        <Link
          href="/"
          aria-label="Medicon Group — home"
          className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={headerLogo}
            alt={headerLogoAlt}
            style={{ height: `${config?.headerLogoHeight || 48}px` }}
            className="w-auto object-contain max-h-16"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href!}
                    aria-current={
                      isPathActive(pathname, item.href!, item.href === "/blog/")
                        ? "page"
                        : undefined
                    }
                    className={`block rounded-full px-3 py-2 text-[15px] font-bold transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      isPathActive(pathname, item.href!, item.href === "/blog/")
                        ? "text-accent"
                        : "text-ink-soft"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {showHeaderCta && (
            <Link
              href={headerCtaLink}
              className="hidden rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring sm:block"
            >
              {headerCtaText}
            </Link>
          )}
          <button
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border-strong text-ink transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="border-t border-border bg-paper lg:hidden"
        >
          <ul className="mx-auto max-w-350 px-5 py-2 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="border-b border-border last:border-b-0">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={openSection === item.label}
                      onClick={() =>
                        setOpenSection((v) => (v === item.label ? null : item.label))
                      }
                      className="flex w-full cursor-pointer items-center justify-between px-1 py-4 text-left text-[15px] font-bold text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform duration-200 ${openSection === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openSection === item.label && (
                      <ul className="pb-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeMobile}
                              aria-current={
                                isPathActive(pathname, child.href) ? "page" : undefined
                              }
                              className={`block px-4 py-2.5 text-[15px] hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${
                                isPathActive(pathname, child.href)
                                  ? "font-bold text-accent"
                                  : "text-ink-soft"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={closeMobile}
                    aria-current={
                      isPathActive(pathname, item.href!, item.href === "/blog/")
                        ? "page"
                        : undefined
                    }
                    className={`block px-1 py-4 text-[15px] font-bold hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${
                      isPathActive(pathname, item.href!, item.href === "/blog/")
                        ? "text-accent"
                        : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="py-3">
              <Link
                href="/contact-2/"
                onClick={closeMobile}
                className="block rounded-full bg-ink px-5 py-3.5 text-center text-sm font-bold text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
