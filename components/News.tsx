const NEWS = [
  {
    date: "Nov 2023",
    text: "Medicon Group (A Unit of Medi Consultant Pvt Ltd) celebrated its 12th Foundation Day anniversary at Radisson Hotel, Gurugram.",
  },
  {
    date: "Advisory",
    text: "Medicon Group welcomes Mr. J E Prasad to their Advisory Board as Chief Advisor of TPA & Empanelment Solutions.",
  },
  {
    date: "Partnership",
    text: "Pawana Hospital, Pune signs MOU with Medicon Group for exclusive facilitation of TPA and recovery management.",
  },
  {
    date: "Advisory",
    text: "Medicon Group welcomes Mr. Navneet Kumar to their Advisory Board as Chief Advisor of Health Tech Solutions.",
  },
];

export default function News() {
  return (
    <section aria-labelledby="news-heading" className="bg-background">
      <div className="mx-auto max-w-350 px-5 pb-24 sm:px-8 lg:pb-28">
        <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="eyebrow">Updates</p>
            <h2
              id="news-heading"
              className="font-display mt-4 text-4xl font-semibold text-ink sm:text-5xl"
            >
              In the news
            </h2>
          </div>
          <p className="max-w-md text-ink-muted sm:justify-self-end">
            Company milestones, partnerships and leadership updates from Medicon
            Group.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {NEWS.map(({ date, text }) => (
            <li
              key={text}
              className="rounded-[var(--radius-card)] border border-border bg-paper p-7"
            >
              <p className="text-xs font-bold text-warm">{date}</p>
              <p className="mt-3 text-lg leading-8 text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
