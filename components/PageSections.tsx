import Link from "next/link";
import { Check, Phone } from "lucide-react";

export type Tone = "paper" | "sand";

function toneClass(tone: Tone) {
  return tone === "sand" ? "bg-sand" : "bg-background";
}

export function SectionIntro({
  eyebrow,
  heading,
  body,
  bullets,
  tone = "paper",
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  bullets?: string[];
  tone?: Tone;
}) {
  return (
    <section className={toneClass(tone)}>
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            {body ? <p className="text-lg leading-8 text-ink-soft">{body}</p> : null}
            {bullets?.length ? (
              <ul className="mt-6 space-y-3">
                {bullets.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[15px] leading-7 text-ink-soft"
                  >
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({
  eyebrow,
  heading,
  items,
  tone = "paper",
  columns = 3,
}: {
  eyebrow?: string;
  heading?: string;
  items: { title: string; body?: string }[];
  tone?: Tone;
  columns?: 2 | 3;
}) {
  return (
    <section className={toneClass(tone)}>
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        {heading ? (
          <div className="max-w-3xl">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
              {heading}
            </h2>
          </div>
        ) : null}

        <ul
          className={`mt-12 grid gap-5 ${
            columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]"
            >
              <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                {item.title}
              </h3>
              {item.body ? (
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">{item.body}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProcessSteps({
  eyebrow,
  heading,
  steps,
  tone = "sand",
}: {
  eyebrow?: string;
  heading: string;
  steps: { title: string; body?: string }[];
  tone?: Tone;
}) {
  return (
    <section className={toneClass(tone)}>
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
            {heading}
          </h2>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]"
            >
              <span className="font-display text-sm font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-ink">
                {step.title}
              </h3>
              {step.body ? (
                <p className="mt-2.5 text-[15px] leading-7 text-ink-soft">{step.body}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function LongformSection({
  eyebrow,
  heading,
  blocks,
  tone = "paper",
}: {
  eyebrow?: string;
  heading?: string;
  blocks: { title: string; body: string }[];
  tone?: Tone;
}) {
  return (
    <section className={toneClass(tone)}>
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {heading ? (
            <div className="lg:col-span-4">
              {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
              <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-[1.12] text-ink lg:sticky lg:top-28">
                {heading}
              </h2>
            </div>
          ) : null}

          <div className={heading ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="divide-y divide-border">
              {blocks.map((block) => (
                <article key={block.title} className="py-8 first:pt-0 last:pb-0">
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-8 text-ink-soft">{block.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChecklistSection({
  eyebrow,
  heading,
  items,
  tone = "paper",
}: {
  eyebrow?: string;
  heading: string;
  items: string[];
  tone?: Tone;
}) {
  return (
    <section className={toneClass(tone)}>
      <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
        <div className="rounded-[var(--radius-card)] border border-border bg-mist p-8 sm:p-12">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="font-display mt-4 max-w-2xl text-[clamp(1.7rem,2.6vw,2.25rem)] font-semibold leading-[1.15] text-ink">
            {heading}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-7 text-ink-soft">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ heading }: { heading: string }) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-350 px-5 py-14 sm:px-8 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="font-display max-w-2xl text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.15] text-white">
            {heading}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="tel:+911145038610"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-ink transition-colors duration-200 hover:bg-warm-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call (011) 45038610
            </a>
            <Link
              href="/contact-2/"
              className="rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
