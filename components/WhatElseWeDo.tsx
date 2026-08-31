import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ITEMS = [
  {
    number: "01",
    title: "Hospital Performance Transformation",
    description:
      "Revitalizing healthcare operation & management performance excellence by Medicon Group's experts.",
    href: "/hospital-performance-transformation/",
    tag: "Performance Excellence",
  },
  {
    number: "02",
    title: "Medico Legal",
    description:
      "Because our goal is to maintain your professional integrity, we vigorously promote interaction, can discourage a complaint or argument, and relieve the tension through our legal consulting services.",
    href: "/medico-legal/",
    tag: "Claim & Debt Management",
  },
  {
    number: "03",
    title: "Hospital Accreditation Consulting",
    description:
      "To ensure the effective implementation of NABH, Medicon advises, educates & trains hospitals.",
    href: "/hospital-accreditation-consulting/",
    tag: "Accreditation Assistance",
  },
  {
    number: "04",
    title: "Hospital Business Development",
    description:
      "In today's rapidly changing healthcare landscape, hospitals need to be strategic in their business development efforts to remain competitive. Medicon Group helps in identifying your hospital's needs to create an effective business development strategy.",
    href: "/hospital-business-development/",
    tag: "Medical Tourism",
  },
];

export default function WhatElseWeDo() {
  return (
    <section aria-labelledby="what-else-heading" className="bg-sand">
      <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-28">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Consultations</p>
            <h2
              id="what-else-heading"
              className="font-display mt-4 max-w-xl text-4xl font-semibold leading-tight text-ink sm:text-5xl"
            >
              Expertise beyond claims
            </h2>
          </div>
          <Link
            href="/contact-2/"
            className="self-start rounded-full border border-border-strong bg-paper px-6 py-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring sm:self-auto"
          >
            Got a question?
          </Link>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {ITEMS.map(({ number, title, description, href, tag }) => (
            <li key={number}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-paper p-8 transition-all duration-200 hover:border-accent/40 hover:shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-accent">
                    {tag}
                  </span>
                  <span className="font-display text-sm font-semibold text-warm">
                    {number}
                  </span>
                </div>
                <h3 className="font-display mt-6 flex items-start gap-2 text-2xl font-semibold text-ink">
                  {title}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1.5 size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </h3>
                <p className="mt-3 leading-7 text-ink-soft">{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
