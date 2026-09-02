import Image from "next/image";
import { PARTNER_LOGOS } from "@/lib/partners";

export default function Partners() {
  return (
    <section aria-labelledby="partners-heading" className="bg-sand">
      <div className="mx-auto max-w-350 px-5 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <p className="eyebrow">Selected relationships</p>
          <h2
            id="partners-heading"
            className="font-display mt-4 text-4xl font-semibold text-ink sm:text-5xl"
          >
            Proudly working with
          </h2>
          <p className="mt-4 text-ink-muted">Accelerating their journey</p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PARTNER_LOGOS.map(({ name, src }) => (
            <li
              key={name}
              className="flex min-h-28 items-center justify-center rounded-card border border-border bg-paper p-5 shadow-soft"
            >
              <Image
                src={src}
                alt={`${name} logo`}
                width={150}
                height={80}
                sizes="(min-width: 768px) 20vw, 42vw"
                className="max-h-15 max-w-full w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
