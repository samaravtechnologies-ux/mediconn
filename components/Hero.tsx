import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HandHeart, ShieldCheck, Sparkles } from "lucide-react";

const SERVICE_LINKS = [
  {
    label: "TPA Desk Management",
    description: "Pre-authorisation, handled end to end",
    href: "/tpa-desk-management/",
    Icon: ShieldCheck,
  },
  {
    label: "Payment Recovery",
    description: "Unsettled claims, assessed and recovered",
    href: "/payment-recovery/",
    Icon: Sparkles,
  },
  {
    label: "Hospital Empanelment",
    description: "CGHS, ESIC, ECHS & PSU facilitation",
    href: "/hospital-empanelment/",
    Icon: HandHeart,
  },
];

interface HeroProps {
  config?: {
    heroEyebrow?: string;
    heroTitle?: string;
    heroLede?: string;
    heroCtaText?: string;
    heroCtaLink?: string;
  } | null;
}

export default function Hero({ config }: HeroProps = {}) {
  const eyebrow = config?.heroEyebrow || "Hospital claims & operations partner";
  const title = config?.heroTitle || "Taking care of your patients' health claims.";
  const lede = config?.heroLede || "So your hospital can stay focused on care, while we handle TPA desks, recovery and empanelment with people who have run these operations themselves.";
  const ctaText = config?.heroCtaText || "Talk to our team";
  const ctaLink = config?.heroCtaLink || "/contact-2/";

  return (
    <section className="relative overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 hidden h-[560px] w-1/2 bg-sand lg:block"
      />

      <div className="relative mx-auto max-w-350 px-5 pt-16 sm:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 xl:pr-10">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-9 bg-accent" />
              {eyebrow}
            </p>

            <h1 className="font-display mt-7 text-[clamp(2.9rem,5.4vw,5.4rem)] font-semibold leading-[1.02] text-ink">
              {title}
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-ink-soft sm:text-xl sm:leading-9">
              {lede}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={ctaLink}
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-bold text-white shadow-[var(--shadow-soft)] transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                {ctaText}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                Explore our services
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>

            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-7">
              {[
                ["12+ years", "Supporting hospitals across India"],
                ["5,000+", "People helped through CSR care"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-semibold text-ink">{value}</dt>
                  <dd className="mt-1 max-w-52 text-sm leading-6 text-ink-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-lift)] sm:aspect-[5/4]">
                <Image
                  src="/media/mission.jpg"
                  alt="Hospital and Medicon teams bringing their hands together"
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>

              <figure className="relative -mt-10 ml-5 mr-5 rounded-[var(--radius-card)] border border-border bg-paper p-6 shadow-[var(--shadow-soft)] sm:ml-10 sm:mr-0 sm:max-w-md">
                <blockquote className="text-[15px] leading-7 text-ink-soft">
                  &ldquo;They are always available, always responsive, and our
                  claims are settled quickly and efficiently.&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm font-bold text-accent">
                  Sarvesh Health City, Hisar
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-350 px-5 pb-4 sm:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {SERVICE_LINKS.map(({ label, description, href, Icon }) => (
            <li key={label}>
              <Link
                href={href}
                className="group flex h-full items-start gap-4 rounded-[var(--radius-card)] border border-border bg-paper p-5 transition-colors duration-200 hover:border-accent/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-mist text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="flex items-center gap-1.5 font-bold text-ink">
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-ink-muted">
                    {description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
