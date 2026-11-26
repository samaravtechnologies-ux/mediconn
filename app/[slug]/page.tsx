import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RelatedServices from "@/components/RelatedServices";
import JsonLd from "@/components/JsonLd";
import {
  ChecklistSection,
  CtaBand,
  FeatureGrid,
  LongformSection,
  ProcessSteps,
  SectionIntro,
  type Tone,
} from "@/components/PageSections";
import { SERVICE_PAGES, categoryHref, getServicePage } from "@/lib/service-pages";
import { getServiceBySlug } from "@/app/actions/services";
import { absoluteUrl, getDynamicPageMetadata, SITE_URL } from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 60;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dbService = await getServiceBySlug(slug);
  const page = dbService || getServicePage(slug);
  if (!page) return {};

  return getDynamicPageMetadata({
    route: page.slug,
    fallbackTitle: page.eyebrow,
    fallbackDescription: page.lede,
    fallbackPath: `/${page.slug}/`,
  });
}

export default async function ServicePageRoute({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const dbService = await getServiceBySlug(slug);
  const page = dbService || getServicePage(slug);
  if (!page) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/${page.slug}/`)}#service`,
    name: page.eyebrow,
    description: page.lede,
    url: absoluteUrl(`/${page.slug}/`),
    serviceType: page.eyebrow,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  // The hero is sand, so content bands start on paper and alternate from there.
  // Building the list first means a page missing a section never ends up with
  // two same-coloured bands touching.
  const sections: ((tone: Tone) => ReactNode)[] = [];

  if (page.intro && (page.intro as any).enabled !== false) {
    const intro = page.intro;
    sections.push((tone) => (
      <SectionIntro
        key="intro"
        tone={tone}
        eyebrow={intro.eyebrow}
        heading={intro.heading}
        body={intro.body}
        bullets={intro.bullets}
      />
    ));
  }

  if (page.features && (page.features as any).enabled !== false) {
    const features = page.features;
    sections.push((tone) => (
      <FeatureGrid
        key="features"
        tone={tone}
        eyebrow={features.eyebrow}
        heading={features.heading}
        items={features.items}
        columns={features.columns}
      />
    ));
  }

  if (page.checklist && (page.checklist as any).enabled !== false) {
    const checklist = page.checklist;
    sections.push((tone) => (
      <ChecklistSection
        key="checklist"
        tone={tone}
        eyebrow={checklist.eyebrow}
        heading={checklist.heading}
        items={checklist.items}
      />
    ));
  }

  if (page.longform && (page.longform as any).enabled !== false) {
    const longform = page.longform;
    sections.push((tone) => (
      <LongformSection
        key="longform"
        tone={tone}
        eyebrow={longform.eyebrow}
        heading={longform.heading}
        blocks={longform.blocks}
      />
    ));
  }

  if (page.process && (page.process as any).enabled !== false) {
    const process = processVal(page.process);
    sections.push((tone) => (
      <ProcessSteps
        key="process"
        tone={tone}
        eyebrow={process.eyebrow}
        heading={process.heading}
        steps={process.steps}
      />
    ));
  }

  return (
    <>
      <JsonLd data={serviceSchema} />
      {page.status === "draft" && (
        <div className="bg-amber-50 border-b border-amber-300 text-amber-900 px-4 py-2.5 text-center text-xs font-semibold flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          <span>This service is currently in Draft / Inactive mode and hidden from public navigation.</span>
        </div>
      )}
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lede={page.lede}
        image={page.image}
        imageAlt={page.imageAlt}
        breadcrumbs={[
          { label: page.category, href: categoryHref(page.category) },
          { label: page.eyebrow },
        ]}
      />

      {sections.map((render, i) => render(i % 2 === 0 ? "paper" : "sand"))}

      {(page as any).showCta !== false && <CtaBand heading={page.ctaHeading} />}

      {(page as any).showRelated !== false && <RelatedServices currentSlug={page.slug} />}
    </>
  );
}

function processVal(proc: any) {
  return proc;
}
