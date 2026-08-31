import Link from "next/link";
import RelatedServices from "@/components/RelatedServices";

export default function NotFound() {
  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-32">
          <p className="eyebrow">404</p>
          <h1 className="font-display mt-4 max-w-2xl text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] text-ink">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
            The link may be out of date. Try our services below, or call us on
            (011) 45038610 and we&apos;ll point you in the right direction.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/"
              className="rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
            >
              Back to home
            </Link>
            <Link
              href="/contact-2/"
              className="rounded-full border border-border-strong bg-paper px-6 py-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <RelatedServices heading="What we do" />
    </>
  );
}
