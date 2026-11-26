import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/PageSections";
import { ARTICLES } from "@/lib/articles";
import { getArticles } from "@/app/actions/blog";
import { getDynamicPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata({
    route: "blog",
    fallbackTitle: "Insights",
    fallbackDescription:
      "Articles on hospital revenue cycle management, TPA desk operations, claim recovery and healthcare finance from Medicon Group.",
    fallbackPath: "/blog/",
    fallbackKeywords: ["Hospital Revenue Cycle Blog", "TPA Desk Best Practices", "Healthcare Finance India"],
  });
}

export default async function BlogIndexPage() {
  const dbArticles = await getArticles();
  const articlesList = dbArticles && dbArticles.length > 0 ? dbArticles : ARTICLES;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical guidance for hospital finance and operations teams"
        lede="Clear, practical guidance on revenue cycle management, TPA desk operations and the financial metrics that matter for Indian hospitals."
        image="/media/consulting.jpg"
        imageAlt="Medicon Group consultants reviewing hospital operations"
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">From the Medicon desk</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
              Notes for stronger hospital operations
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {articlesList.map(({ slug, title, excerpt }: any, index: number) => (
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

      <CtaBand heading="Need help putting any of this into practice at your hospital?" />
    </>
  );
}
