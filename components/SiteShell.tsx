"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { ReactNode } from "react";
import type { BrandingConfig } from "@/components/admin/BrandingHeaderFooterManager";

const STANDALONE_ROUTES = ["/admin", "/dashboard", "/login", "/portal"];

export default function SiteShell({ 
  children,
  brandingConfig 
}: { 
  children: ReactNode;
  brandingConfig?: BrandingConfig | null;
}) {
  const pathname = usePathname();
  const isStandalone = STANDALONE_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`)
  );

  if (isStandalone) {
    return <main className="flex-1 w-full min-h-screen">{children}</main>;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header config={brandingConfig} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer config={brandingConfig} />
    </>
  );
}

