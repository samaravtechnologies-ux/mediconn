import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/PageSections";
import { ARTICLES, getArticle } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
  };
}

function ArticleBody({ blocks }: { blocks: { type: string; text: string }[] }) {
  const nodes: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (!listItems.length) return;
    nodes.push(
      <ul key={key} className="my-5 list-none space-y-2 pl-0">
        {listItems.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  blocks.forEach((block, i) => {
    if (block.type === "li") {
      listItems.push(block.text);
      return;
    }
    flushList(`list-${i}`);
    if (block.type === "h") {
      nodes.push(
        <h2
          key={`h-${i}`}
          className="font-display mt-10 text-2xl font-semibold leading-snug text-ink first:mt-0"
        >
          {block.text}
        </h2>,
      );
      return;
    }
    nodes.push(
      <p key={`p-${i}`} className="mt-5 leading-8 text-ink-soft">
        {block.text}
      </p>,
    );
  });
  flushList("list-final");

  return <>{nodes}</>;
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-350 px-5 py-14 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <Link href="/blog/" className="hover:text-accent">
                  Insights
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <span className="text-ink" aria-current="page">
                  Article
                </span>
              </li>
            </ol>
          </nav>

          <p className="eyebrow mt-10">Insights</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.08] text-ink">
            {article.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">{article.excerpt}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <article className="mx-auto max-w-3xl">
            <ArticleBody blocks={article.blocks} />
          </article>
        </div>
      </section>

      {related.length ? (
        <section className="bg-sand">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="font-display text-2xl font-semibold text-ink">More insights</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}/`}
                    className="block rounded-[var(--radius-card)] border border-border bg-paper p-6 transition-colors duration-200 hover:border-accent/40 hover:bg-mist"
                  >
                    <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                      {item.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand heading="Want to talk about how this applies to your hospital?" />
    </>
  );
}
