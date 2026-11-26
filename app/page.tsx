import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhatElseWeDo from "@/components/WhatElseWeDo";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Pillars from "@/components/Pillars";
import Partners from "@/components/Partners";
import News from "@/components/News";
import { getSiteConfig } from "@/app/actions/siteConfig";
import { getDynamicPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata({
    route: "home",
    fallbackTitle: "Hospital Claims & Operations Partner | Medicon Group",
    fallbackDescription:
      "Taking care of your patients' health claims so your hospital can stay focused on care, while we handle TPA desks, recovery and empanelment.",
    fallbackPath: "/",
    fallbackKeywords: ["TPA Desk Management", "Hospital Payment Recovery", "Cashless Mediclaim", "Hospital Empanelment", "Healthcare Consulting India"],
  });
}

export default async function Home() {
  const homeConfig = await getSiteConfig("home");

  const showHero = homeConfig?.showHeroSection !== false;
  const showServices = homeConfig?.showServicesSection !== false;
  const showWhatElse = homeConfig?.showWhatElseSection !== false;
  const showTestimonials = homeConfig?.showTestimonialsSection !== false;
  const showPillars = homeConfig?.showPillarsSection !== false;
  const showPartners = homeConfig?.showPartnersSection !== false;
  const showFounder = homeConfig?.showFounderSection !== false;
  const showNews = homeConfig?.showNewsSection !== false;

  return (
    <>
      {showHero && <Hero config={homeConfig} />}
      {showServices && <Services />}
      {showWhatElse && <WhatElseWeDo />}
      {showTestimonials && <Testimonials />}
      {showPillars && <Pillars />}
      {showPartners && <Partners />}
      {showFounder && <Founder />}
      {showNews && <News />}
    </>
  );
}
