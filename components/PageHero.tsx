import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  breadcrumbs: Crumb[];
};

export default function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  breadcrumbs,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-sand">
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
            {breadcrumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    className="text-ink"
                    aria-current={i === breadcrumbs.length - 1 ? "page" : undefined}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[1.05] text-ink">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">{lede}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact-2/"
                className="rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                Talk to our team
              </Link>
              <a
                href="tel:+911145038610"
                className="rounded-full border border-border-strong bg-paper px-6 py-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                Call (011) 45038610
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-lift)]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
