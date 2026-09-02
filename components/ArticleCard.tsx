import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  slug: string;
  title: string;
  excerpt: string;
  index?: number;
};

export default function ArticleCard({ slug, title, excerpt, index }: Props) {
  return (
    <Link
      href={`/blog/${slug}/`}
      className="group flex h-full flex-col justify-between gap-7 rounded-card border border-border bg-paper p-7 shadow-soft transition-colors duration-200 hover:border-accent/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">Insights</p>
          {index !== undefined ? (
            <span className="font-display text-sm font-semibold text-ink-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
        </div>
        <h2 className="font-display mt-4 text-xl font-semibold leading-snug text-ink">
          {title}
        </h2>
        <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-ink-soft">
          {excerpt}
        </p>
      </div>
      <span className="flex items-center gap-1.5 text-sm font-bold text-accent">
        Read article
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
