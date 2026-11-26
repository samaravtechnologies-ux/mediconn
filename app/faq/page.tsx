import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/PageSections";
import { FAQ_GROUPS } from "@/lib/faq";
import { getFaqGroups } from "@/app/actions/faq";
import { Plus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, getDynamicPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata({
    route: "faq",
    fallbackTitle: "FAQ",
    fallbackDescription:
      "Answers to common questions about Medicon Group's TPA desk management, payment recovery, empanelment, accreditation, recruitment and healthcare advisory services.",
    fallbackPath: "/faq/",
    fallbackKeywords: ["Hospital Operations FAQ", "TPA Desk FAQs", "Cashless Mediclaim Questions"],
  });
}

export default async function FaqPage() {
  const dbGroups = await getFaqGroups();
  const rawGroups = dbGroups && dbGroups.length > 0 ? dbGroups : FAQ_GROUPS;
  const faqGroups = rawGroups
    .filter((g: any) => g.enabled !== false)
    .map((g: any) => ({
      ...g,
      items: (g.items || []).filter((item: any) => item.enabled !== false),
    }))
    .filter((g: any) => g.items.length > 0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/faq/")}#faq`,
    mainEntity: faqGroups.flatMap((group: any) =>
      group.items.map((item: any) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    ),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <PageHero
        eyebrow="Frequently asked questions"
        title="The questions hospitals ask us first"
        lede="Grouped by service, these are the things finance heads, medical superintendents and administrators most often want to know before they start working with us."
        image="/media/aims.jpg"
        imageAlt="Medicon Group team answering questions from a hospital client"
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <nav aria-label="FAQ topics" className="lg:col-span-3">
              <p className="eyebrow">Jump to a topic</p>
              <ul className="mt-5 space-y-1.5 lg:sticky lg:top-28">
                {faqGroups.map((group: any) => (
                  <li key={group.id || group.slug}>
                    <a
                      href={`#${group.id || group.slug}`}
                      className="block rounded-lg px-3 py-2 text-[15px] leading-6 text-ink-soft transition-colors duration-150 hover:bg-mist hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {group.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-9">
              <div className="space-y-16">
                {faqGroups.map((group: any) => (
                  <section key={group.id || group.slug} id={group.id || group.slug} className="scroll-mt-32">
                    <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-snug text-ink">
                      {group.title}
                    </h2>

                    <ul className="mt-7 space-y-3">
                      {group.items.map((item: any) => (
                        <li key={item.q}>
                          <details className="group rounded-[var(--radius-card)] border border-border bg-paper px-6 shadow-[var(--shadow-soft)] open:bg-paper">
                            <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 text-left font-display text-[17px] font-semibold leading-7 text-ink marker:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                              {item.q}
                              <Plus
                                aria-hidden="true"
                                className="mt-1 size-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                              />
                            </summary>
                            <p className="pb-6 pr-10 text-[15px] leading-7 text-ink-soft">
                              {item.a}
                            </p>
                          </details>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand heading="Have a question that isn't answered here?" />
    </>
  );
}
