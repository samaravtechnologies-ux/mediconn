import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { ARTICLES } from "@/lib/articles";

export default function News() {
  return (
    <section aria-labelledby="news-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 pb-24 sm:px-8 lg:pb-28">
        <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="eyebrow">From the Medicon desk</p>
            <h2
              id="news-heading"
              className="font-display mt-4 text-4xl font-semibold text-ink sm:text-5xl"
            >
              Latest insights
            </h2>
          </div>
          <div className="max-w-md sm:justify-self-end">
            <p className="text-ink-muted">
              Insights on revenue cycle management, TPA desk operations and hospital
              finance from the Medicon Group team.
            </p>
            <Link
              href="/blog/"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors duration-200 hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View all insights
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {ARTICLES.slice(0, 3).map(({ slug, title, excerpt }, index) => (
            <li key={slug}>
              <ArticleCard
                slug={slug}
                title={title}
                excerpt={excerpt}
                index={index}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
