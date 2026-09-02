import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/lib/articles";

export default function News() {
  return (
    <section aria-labelledby="news-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 pb-24 sm:px-8 lg:pb-28">
        <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="eyebrow">Updates</p>
            <h2
              id="news-heading"
              className="font-display mt-4 text-4xl font-semibold text-ink sm:text-5xl"
            >
              In the news
            </h2>
          </div>
          <p className="max-w-md text-ink-muted sm:justify-self-end">
            Insights on revenue cycle management, TPA desk operations and hospital
            finance from the Medicon Group team.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {ARTICLES.map(({ slug, title, excerpt }) => (
            <li key={slug}>
              <Link
                href={`/blog/${slug}/`}
                className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-paper p-7 transition-colors duration-200 hover:border-accent/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div>
                  <p className="text-xs font-bold text-warm">Insights</p>
                  <h3 className="font-display mt-3 text-xl font-semibold leading-snug text-ink">
                    {title}
                  </h3>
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
  );
}
