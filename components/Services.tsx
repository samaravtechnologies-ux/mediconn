import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    title: "TPA Desk Management",
    description:
      "We facilitate the Pre-Authorization process between hospital and TPA.",
    href: "/tpa-desk-management/",
  },
  {
    title: "Payment Recovery",
    description:
      "We assess the root cause and examine unsettled claims and related payers' law.",
    href: "/payment-recovery/",
  },
  {
    title: "Hospital Empanelment",
    description:
      "We act as a facilitator for hospitals in the CGHS, ESIC, ECHS & PSU empanelment process.",
    href: "/hospital-empanelment/",
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]">
              <Image
                src="/media/tpa-desk.jpg"
                alt="Medicon consultants reviewing health insurance processes with a hospital team"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">We act as a key catalyst</p>
            <h2
              id="services-heading"
              className="font-display mt-4 max-w-2xl text-4xl font-semibold leading-tight text-ink sm:text-5xl"
            >
              Focus on care. We&apos;ll take care of the claims.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">
              MEDICON experts are experienced executives who previously led
              healthcare operations, clinical teams and medical billing. We work
              as an extension of hospital leadership to improve revenue cycles,
              payer relationships and day-to-day performance.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {SERVICES.map(({ title, description, href }, index) => (
            <li key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-paper p-8 transition-all duration-200 hover:border-accent/40 hover:shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="font-display text-sm font-semibold text-warm">
                  0{index + 1}
                </span>
                <h3 className="font-display mt-6 text-2xl font-semibold text-ink">
                  {title}
                </h3>
                <p className="mt-3 flex-1 leading-7 text-ink-soft">{description}</p>
                <span className="mt-7 flex items-center gap-2 text-sm font-bold text-accent">
                  Explore service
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
