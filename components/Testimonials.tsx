"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = { quote: string; attribution: string };

const TESTIMONIALS: Testimonial[] = [
  {
    attribution: "Sarvesh Health City, Hisar",
    quote:
      "We have been associated with the Medicon Group for over a year now and I can honestly say that they are one of the best health insurance recovery and claim settlement companies. They are always available to answer any questions I have and provide me with timely and accurate information. Their customer service is top-notch and they are always willing to go the extra mile to make sure my claims are settled quickly and efficiently.",
  },
  {
    attribution: "Ravindra Hospital, Panipat",
    quote:
      "Medicon Group's expertise and professionalism are unmatched in the industry. We trust them to handle all our TPA Desk Management needs.",
  },
  {
    attribution: "Sarvodaya Hospital, Faridabad",
    quote:
      "We highly recommend Medicon Group services to anyone struggling with TPA & Government Insurance scheme non-compliances & recovery. Medicon Group provides effective solutions and exceptional customer service.",
  },
  {
    attribution: "Matrika Hospital, Rewari",
    quote:
      "With their comprehensive approach, they successfully recovered and settled our claims from all our private & government health insurance empanelment parties.",
  },
  {
    attribution: "Amritdhara Hospital, Karnal",
    quote:
      "We have been impressed with the level of professionalism and attention to detail displayed by the team at Medicon Group. Their ability to understand our unique challenges and deliver customized solutions has exceeded our expectations. Their work has undoubtedly contributed to our success in the market.",
  },
  {
    attribution: "Guru Nanak Hospital, Palwal",
    quote:
      "As a tier 2 city hospital owner, I was looking for a cost-effective recovery and claim settlement management solution for health insurance that would deliver results. Medicon Group not only provided that but also went above and beyond in terms of customer service like recruitment support, NABH Accreditation, etc.",
  },
  {
    attribution: "Artemis Cardiac Care, Gurgaon",
    quote:
      "Medicon Group has consistently delivered outstanding results, exceeding our expectations every time. Their commitment to excellence sets them apart from the competition.",
  },
  {
    attribution: "Asian Hospital, Faridabad",
    quote:
      "With their comprehensive approach, they successfully recovered and settled our claims from all our private & government health insurance empanelment parties.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section aria-labelledby="testimonials-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-28">
        <div className="overflow-hidden rounded-[var(--radius-card)] bg-ink text-white shadow-[var(--shadow-lift)]">
          <div className="grid lg:grid-cols-12">
            <div className="border-b border-white/10 p-9 sm:p-12 lg:col-span-5 lg:border-b-0 lg:border-r">
              <p className="text-[13px] font-bold text-cyan-300">Testimonials</p>
              <h2
                id="testimonials-heading"
                className="font-display mt-4 text-4xl font-semibold leading-tight sm:text-5xl"
              >
                Trusted by hospital leaders
              </h2>
              <p className="mt-6 max-w-md leading-7 text-white/70">
                Hospital teams across India rely on Medicon for responsive,
                accountable support and measurable improvements in claims and
                recovery operations.
              </p>
            </div>

            <div
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              className="flex flex-col justify-between p-9 sm:p-12 lg:col-span-7"
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") prev();
                if (e.key === "ArrowRight") next();
              }}
            >
              <figure
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial ${index + 1} of ${total}`}
              >
                <span
                  aria-hidden="true"
                  className="font-display block text-6xl leading-none text-cyan-300/60"
                >
                  &ldquo;
                </span>
                <blockquote className="font-display mt-2 text-2xl font-medium leading-snug sm:text-[28px]">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-7 text-sm font-bold text-cyan-300">
                  {current.attribution}
                </figcaption>
              </figure>

              <p aria-live="polite" className="sr-only">
                Testimonial {index + 1} of {total} from {current.attribution}
              </p>

              <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <p className="min-w-16 text-center text-sm font-bold tabular-nums text-white/60">
                  {index + 1} / {total}
                </p>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
