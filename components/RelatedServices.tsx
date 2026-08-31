import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES } from "@/lib/service-pages";

export default function RelatedServices({
  currentSlug,
  heading = "Explore more of what we do",
}: {
  currentSlug?: string;
  heading?: string;
}) {
  const items = SERVICE_PAGES.filter((page) => page.slug !== currentSlug).slice(0, 6);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-snug text-ink">
          {heading}
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((page) => (
            <li key={page.slug}>
              <Link
                href={`/${page.slug}/`}
                className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-paper p-6 transition-colors duration-200 hover:border-accent/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div>
                  <p className="text-xs font-bold tracking-wide text-ink-muted">
                    {page.category}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-ink">
                    {page.eyebrow}
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 text-sm font-bold text-accent">
                  Read more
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
