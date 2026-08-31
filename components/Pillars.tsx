import Image from "next/image";

const PILLARS = [
  {
    title: "Medicon's Mission",
    description:
      "To facilitate high-quality, cost-effective and convenient solutions for healthcare providers and hospital groups across TPA, empanelment, insurance management, recoveries and claims.",
    image: "/media/mission.jpg",
    alt: "Team members joining hands together",
  },
  {
    title: "We Master",
    description:
      "We help providers process clean claims, improve the management of denials and appeals, increase reimbursement accuracy, and promote value-based treatment.",
    image: "/media/quality.jpg",
    alt: "Consultant reviewing quality of service documentation",
  },
  {
    title: "Aims & Objective",
    description:
      "To become a world-class healthcare service facilitator through innovation, dedication and a customer-centric approach, tailoring solutions to each hospital's needs.",
    image: "/media/aims.jpg",
    alt: "Healthcare professionals planning objectives together",
  },
  {
    title: "Innovation",
    description:
      "We combine experience, intelligence and technology to solve challenges, advance care delivery and increase patient and member satisfaction.",
    image: "/media/innovation.jpg",
    alt: "Technology supporting modern healthcare delivery",
  },
];

export default function Pillars() {
  return (
    <section aria-labelledby="pillars-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 py-24 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow">Who we are</p>
          <h2
            id="pillars-heading"
            className="font-display mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl"
          >
            Built around clarity, accountability and progress.
          </h2>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {PILLARS.map(({ title, description, image, alt }) => (
            <li
              key={title}
              className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-paper transition-shadow duration-200 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 leading-7 text-ink-soft">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
