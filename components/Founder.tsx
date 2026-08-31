import Image from "next/image";
import { HandHeart } from "lucide-react";

const CSR_TESTIMONIALS = [
  {
    name: "K.N Singh",
    role: "President, HCPA",
    quote:
      "There's a difference between interest and commitment. When you are committed to something, you accept no excuses, only results. We would like to thank you for your generous efforts in helping the handicapped and distributing study material.",
  },
  {
    name: "Pradeep Raj",
    role: "Gen. Secretary, Association of Disabled People",
    quote:
      "Mr. Prashant Vashist provides free medical services to persons with disabilities on a voluntary basis. He has helped more than 5,000 persons with disabilities in Haryana alone.",
  },
  {
    name: "R.K Dhingra",
    role: "The New India Assurance Company Limited",
    quote:
      "Your commitment and hard work have not gone unnoticed in completing your project on the Swavlamban Health Insurance Scheme. We extend our sincere gratitude and appreciation.",
  },
];

export default function Founder() {
  return (
    <section aria-labelledby="founder-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">Leadership</p>
            <h2
              id="founder-heading"
              className="font-display mt-4 max-w-2xl text-4xl font-semibold leading-tight text-ink sm:text-5xl"
            >
              A commitment to outcomes, not excuses.
            </h2>

            <div className="mt-10 rounded-[var(--radius-card)] border border-border bg-paper p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <blockquote className="font-display text-2xl leading-snug text-ink">
                &ldquo;At Medicon Group, we are committed to providing
                exceptional services and ensuring a delightful experience for
                our clients. I am confident you will find our work informative,
                engaging and reflective of our dedication to delivering
                unparalleled services.&rdquo;
              </blockquote>
              <div className="mt-7 flex items-center gap-4 border-t border-border pt-6">
                <span className="font-display flex size-12 items-center justify-center rounded-full bg-mist text-lg font-semibold text-accent">
                  PV
                </span>
                <div>
                  <p className="font-bold text-ink">Prashant Vashist</p>
                  <p className="text-sm text-ink-muted">
                    Founder &amp; Managing Director, Medicon Group
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-soft)]">
              <Image
                src="/media/consulting.jpg"
                alt="Medicon consultants advising a hospital leadership team"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-display flex items-center gap-3 text-2xl font-semibold text-ink">
            <span className="flex size-11 items-center justify-center rounded-full bg-warm-soft text-warm">
              <HandHeart aria-hidden="true" className="size-5" />
            </span>
            Recognition for CSR activities
          </h3>

          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {CSR_TESTIMONIALS.map(({ name, role, quote }) => (
              <li key={name}>
                <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-paper p-7">
                  <blockquote className="flex-1 leading-7 text-ink-soft">
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border pt-5">
                    <p className="font-bold text-ink">{name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{role}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
