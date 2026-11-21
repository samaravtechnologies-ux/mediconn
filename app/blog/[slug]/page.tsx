import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { CtaBand } from "@/components/PageSections";
import JsonLd from "@/components/JsonLd";
import { ARTICLES, getArticle } from "@/lib/articles";
import { getArticleBySlug } from "@/app/actions/blog";
import { absoluteUrl, pageMetadata, SITE_URL } from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 60;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dbArticle = await getArticleBySlug(slug);
  const article = dbArticle || getArticle(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}/`,
    type: "article",
  });
}

function ArticleBody({ blocks }: { blocks: { type: string; text: string }[] }) {
  const nodes: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (!listItems.length) return;
    nodes.push(
      <ul key={key} className="my-6 list-none space-y-3 pl-0">
        {listItems.map((item) => (
          <li key={item} className="flex gap-3 leading-8 text-ink-soft">
            <span
              aria-hidden="true"
              className="mt-3 size-1.5 shrink-0 rounded-full bg-accent"
            />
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
          className="font-display mt-12 text-[clamp(1.5rem,2.5vw,2rem)] font-semibold leading-[1.2] text-ink first:mt-0"
        >
          {block.text}
        </h2>,
      );
      return;
    }
    nodes.push(
      <p key={`p-${i}`} className="mt-5 text-[1.0625rem] leading-8 text-ink-soft">
        {block.text}
      </p>,
    );
  });
  flushList("list-final");

  return <>{nodes}</>;
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const dbArticle = await getArticleBySlug(slug);
  const article = dbArticle || getArticle(slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/blog/${article.slug}/`)}#article`,
    headline: article.title,
    description: article.excerpt,
    url: absoluteUrl(`/blog/${article.slug}/`),
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}/`),
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <section className="bg-sand">
        <div className="mx-auto max-w-350 px-5 py-14 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <Link
                  href="/blog/"
                  className="transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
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
          <article className="mx-auto max-w-180">
            <ArticleBody blocks={article.blocks} />
          </article>
        </div>
      </section>

      {related.length ? (
        <section className="bg-sand">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <p className="eyebrow">Keep reading</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-[1.12] text-ink">
              More insights
            </h2>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {related.map((item, index) => (
                <li key={item.slug}>
                  <ArticleCard
                    slug={item.slug}
                    title={item.title}
                    excerpt={item.excerpt}
                    index={index}
                  />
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
