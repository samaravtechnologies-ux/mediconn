import Image from "next/image";

const LOGOS = [
  { name: "Medanta Gurgaon", src: "/logos/medanta-gurgaon.png" },
  { name: "Medanta Ranchi", src: "/logos/medanta-ranchi.png" },
  { name: "Ravindra Hospital", src: "/logos/ravindra.png" },
  { name: "Matrika Hospital, Rewari", src: "/logos/matrika.png" },
  { name: "Silver Stik", src: "/logos/silver-stik.png" },
  { name: "Inrythem", src: "/logos/inrythem.png" },
  { name: "Mayo Medical Centre", src: "/logos/mayo.png" },
  { name: "Swastik Hospital", src: "/logos/swastik.jpg" },
  { name: "Sadh Care Hospital", src: "/logos/sadh-care.png" },
];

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

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {LOGOS.map(({ name, src }) => (
            <li
              key={name}
              className="flex h-28 items-center justify-center rounded-[var(--radius-card)] border border-border bg-paper p-5"
            >
              <Image
                src={src}
                alt={`${name} logo`}
                width={150}
                height={80}
                className="max-h-16 w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
