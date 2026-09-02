import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/PageSections";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles on hospital revenue cycle management, TPA desk operations, claim recovery and healthcare finance from Medicon Group.",
};

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical guidance for hospital finance and operations teams"
        lede="Articles recovered from the Medicon Group archive on revenue cycle management, TPA desk management, and the metrics that matter for Indian hospitals."
        image="/media/consulting.jpg"
        imageAlt="Medicon Group consultants reviewing hospital operations"
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <ul className="grid gap-5 sm:grid-cols-2">
            {ARTICLES.map(({ slug, title, excerpt }) => (
              <li key={slug}>
                <Link
                  href={`/blog/${slug}/`}
                  className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)] transition-colors duration-200 hover:border-accent/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <div>
                    <p className="text-xs font-bold text-warm">Insights</p>
                    <h2 className="font-display mt-3 text-xl font-semibold leading-snug text-ink">
                      {title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-ink-soft">
                      {excerpt}
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm font-bold text-accent">
                    Read article
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading="Need help putting any of this into practice at your hospital?" />
    </>
  );
}
