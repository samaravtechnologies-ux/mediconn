import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RelatedServices from "@/components/RelatedServices";
import { CtaBand } from "@/components/PageSections";
import { ShieldCheck } from "lucide-react";
import { getDynamicPageMetadata } from "@/lib/seo";
import { getSiteConfig } from "@/app/actions/siteConfig";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata({
    route: "about-medicon",
    fallbackTitle: "About Medicon",
    fallbackDescription:
      "Medicon Group is a unit of Medi Consultant Private Limited, with almost a hundred colleagues across 29 states delivering health claim investigation, case management, audit, healthcare consulting and medico-legal services.",
    fallbackPath: "/about-medicon/",
    fallbackKeywords: ["About Medicon Group", "Medi Consultant Private Limited", "Healthcare Consulting Team", "Hospital Empanelment Agency", "TPA Audit Services"],
  });
}

const STORY = [
  "Medicon Group is a unit of Medi Consultant Private Limited, incorporated under the Companies Registration Act 1956, with almost a hundred colleagues based across 29 states — all from healthcare services and consulting backgrounds.",
  "We provide industry-leading health claim investigation, case management, audit and assurance, healthcare consulting, hospital marketing, medico-legal, hospital empanelment, cashless mediclaim, and risk and financial advisory services to some of India's most reputed brands.",
  "Over time we have grown into a national supplier of technology-enabled, comprehensive healthcare management solutions — developing methods that improve efficiency and accuracy from arranging and processing patient records through to filing claims and reducing non-compliance.",
];

const REACH = [
  "Medicon Group has a presence across India, with services concentrated in Uttar Pradesh, Delhi NCR, Maharashtra, Madhya Pradesh, Jharkhand, Bihar, West Bengal, Haryana and Punjab.",
  "Alongside claims work we offer specialised consultancy across hospital operations and management, accreditation, planning and design, business development, medico-legal consultation, and healthcare recruitment.",
  "With more than 25 years of combined experience, our team has worked with national and international healthcare associations, service providers, healthcare technology organisations and consultants.",
];

const STATS = [
  {
    value: "1 Million+",
    label: "Claims processed",
    body:
      "Efficient claims screening and processing with a meticulous approach to accuracy and fairness.",
  },
  {
    value: "6,000+",
    label: "Network hospitals",
    body:
      "Facilitating empanelment, claims management, recovery, accreditation and recruitment.",
  },
  {
    value: "1 in 10",
    label: "Patient records touched",
    body:
      "Connectivity solutions that support seamless collaboration and better patient care.",
  },
  {
    value: "99.9%",
    label: "Recovery rate",
    body:
      "Increasing collection performance from TPAs and government health insurance for clients with outstanding balances.",
  },
];

const DIRECTORS = [
  {
    name: "Prashant Vashist",
    role: "Founder",
    body: "Dedicated philanthropist and entrepreneur, and founder of Medi Consultant Pvt Ltd — a rapidly growing TPA and insurance claim settlement company focused on innovative solutions for the hospital industry. He has an impressive record of leading teams to success by leveraging extensive knowledge of the healthcare insurance industry, and a deep understanding of the medical insurance field that has enabled him to develop products and services which improve patient care and reduce costs.",
  },
  {
    name: "Deepak Kaushik",
    role: "Co-founder",
    body: "A dynamic co-founder with a diverse background across healthcare and the service industry. He has experience across health insurance management in both public and private sectors, and a record of helping clients toward growth and profitability. A people-oriented leader with a deep understanding of healthcare insurance business processes, he led a team developing health insurance claims and management solutions for sustainability challenges facing hospitals in India.",
  },
  {
    name: "Neeraj Kumar",
    role: "Co-founder",
    body: "Co-founder with 14+ years of background in business development, product innovation and health insurance management. He has a demonstrated ability to cultivate relationships with investors, customers and partners, and an excellent reputation among private TPAs and in the hospital industry for developing and implementing strategies that increase profits.",
  },
  {
    name: "Vijay Sonam",
    role: "Healthcare Consultant",
    body: "A seasoned healthcare consultant with over 18 years of national and international cross-functional experience across healthcare, medical tourism, clinical research, education and pharmaceuticals. A graduate in pharmacy with an MBA in pharma business, he has delivered hospital services consultancy projects for over 600 hospitals and healthcare clients, and is proficient in hospital accreditation, planning and design, remote healthcare and business expansion strategy.",
  },
];

const ADVISORY = [
  {
    name: "J E Prasad",
    role: "Advisory Board",
    body: "An accomplished professional with 45 years of experience spanning banking, healthcare equipment manufacturing, healthcare insurance and hospital marketing. He retired as CEO of Family Health Plan Insurance TPA — a group company of Apollo Hospitals Enterprises Ltd — in 2017, and was most recently Chief Business Officer at Aditya Birla Memorial Hospital. He has over 31 years in the healthcare industry and maintains excellent working relationships across insurance, the corporate world and medical care.",
  },
  {
    name: "Navneet Kumar",
    role: "Advisory Board",
    body: "With more than 25 years of hands-on global business development experience across India, the UAE, Kuwait, Oman, Bahrain, Saudi Arabia, China, South Korea, Singapore, Thailand, Poland, Germany and Nepal, Navneet is regarded as an expert in business network development. His expertise spans operational excellence for hospitals, telemedicine, remote patient monitoring, genomics-based preventive health, IoT home healthcare and healthcare information systems, and his work on patient experience has been recognised in India, Dubai and the USA.",
  },
  {
    name: "Rajesh Purohit",
    role: "Advisory Board",
    body: "A postgraduate in business administration with IBM certification in application programming, Rajesh brings project management experience from the insurance sector, including health insurance claims management with TPAs.",
  },
];

const TEAM = [
  { name: "Nikita Asati", role: "General Manager (Operations)" },
  { name: "Pratap", role: "Head, Processing & Billing" },
  { name: "Harminder Singh", role: "Sales & Marketing Manager" },
  { name: "Dr. Avrish Gupta", role: "Manager, Billing & Processing" },
  { name: "Komal Kain", role: "Senior Networking Executive" },
  { name: "Anil Kumar", role: "TPA Executive" },
  { name: "Varun Verma", role: "HR Executive" },
  { name: "Deepak", role: "Accounts Executive" },
];

function PersonCard({
  name,
  role,
  body,
}: {
  name: string;
  role: string;
  body: string;
}) {
  return (
    <li className="rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]">
      <h3 className="font-display text-xl font-semibold text-ink">{name}</h3>
      <p className="mt-1 text-sm font-bold text-accent">{role}</p>
      <p className="mt-4 text-[15px] leading-7 text-ink-soft">{body}</p>
    </li>
  );
}

export default async function AboutPage() {
  const aboutConfig = await getSiteConfig("about");
  const vis = aboutConfig?.sectionsVisibility || {};

  const showHero = vis.showHero !== false;
  const showStory = vis.showStory !== false;
  const showReach = vis.showReach !== false;
  const showStats = vis.showStats !== false;
  const showDirectors = vis.showDirectors !== false;
  const showAdvisory = vis.showAdvisory !== false;
  const showTeam = vis.showTeam !== false;
  const showJoin = vis.showJoin !== false;
  const showCta = vis.showCta !== false;
  const showRelated = vis.showRelated !== false;

  const currentStory: string[] = aboutConfig?.storyParagraphs || STORY;
  const currentReach: string[] = aboutConfig?.reachParagraphs || REACH;
  const currentStats = aboutConfig?.stats || STATS;
  const currentDirectors = aboutConfig?.directors?.map((d: any) => ({ name: d.name, role: d.role, body: d.bio })) || DIRECTORS;

  return (
    <>
      {showHero && (
        <PageHero
          eyebrow="About Medicon"
          title="A hundred colleagues who have run these operations themselves"
          lede="Medicon Group is a unit of Medi Consultant Private Limited — a national provider of technology-enabled healthcare claims, recovery and consulting services, working with some of India's most reputed healthcare brands."
          image="/media/mission.jpg"
          imageAlt="Medicon Group and hospital teams bringing their hands together"
          breadcrumbs={[{ label: "About Medicon" }]}
        />
      )}

      {(showStory || showReach) && (
        <section className="bg-background">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <div className={`grid gap-10 ${showStory && showReach ? "lg:grid-cols-2 lg:gap-16" : "grid-cols-1"}`}>
              {showStory && (
                <div>
                  <p className="eyebrow">Who we are</p>
                  <div className="mt-5 space-y-5">
                    {currentStory.map((para: string, idx: number) => (
                      <p key={idx} className="leading-8 text-ink-soft">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}
              {showReach && (
                <div>
                  <p className="eyebrow">Towards a global footprint</p>
                  <div className="mt-5 space-y-5">
                    {currentReach.map((para: string, idx: number) => (
                      <p key={idx} className="leading-8 text-ink-soft">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {showStats && (
        <section className="bg-sand">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-3xl">
              <p className="eyebrow">Why choose Medicon</p>
              <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
                The numbers behind the work
              </h2>
            </div>

            <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {currentStats.map((stat: any) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]"
                >
                  <dt className="font-display text-3xl font-semibold text-ink">
                    {stat.value}
                  </dt>
                  <dd className="mt-2">
                    <p className="text-sm font-bold text-accent">{stat.label}</p>
                    <p className="mt-3 text-[15px] leading-7 text-ink-soft">{stat.body}</p>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex items-start gap-4 rounded-[var(--radius-card)] border border-border bg-mist p-7">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-accent" />
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  Client data protection & confidentiality
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-ink-soft">
                  Medicon Group follows all international standards for client and patient
                  data confidentiality and protection.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {(showDirectors || showAdvisory) && (
        <section className="bg-background">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            {showDirectors && (
              <>
                <div className="max-w-3xl">
                  <p className="eyebrow">Board of directors</p>
                  <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
                    The people accountable for your account
                  </h2>
                </div>
                <ul className="mt-12 grid gap-5 lg:grid-cols-2">
                  {currentDirectors.map((person: any) => (
                    <PersonCard key={person.name} {...person} />
                  ))}
                </ul>
              </>
            )}

            {showAdvisory && (
              <>
                <div className={`${showDirectors ? "mt-20 " : ""}max-w-3xl`}>
                  <p className="eyebrow">Medicon advisory board</p>
                  <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
                    Experience we lean on
                  </h2>
                </div>
                <ul className="mt-12 grid gap-5 lg:grid-cols-2">
                  {ADVISORY.map((person) => (
                    <PersonCard key={person.name} {...person} />
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      {showTeam && (
        <section className="bg-sand">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-3xl">
              <p className="eyebrow">Our team</p>
              <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
                Our team is made up of genuinely gifted minds
              </h2>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((member) => (
                <li
                  key={member.name}
                  className="rounded-[var(--radius-card)] border border-border bg-paper p-6 shadow-[var(--shadow-soft)]"
                >
                  <p className="font-display text-lg font-semibold text-ink">{member.name}</p>
                  <p className="mt-1 text-sm leading-6 text-ink-muted">{member.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {showJoin && (
        <section className="bg-background">
          <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
            <div className="rounded-[var(--radius-card)] border border-border bg-mist p-8 sm:p-12">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="eyebrow">Want to join our team?</p>
                  <h2 className="font-display mt-4 text-[clamp(1.7rem,2.6vw,2.25rem)] font-semibold leading-[1.15] text-ink">
                    If you care, there&apos;s a place for you.
                  </h2>
                </div>
                <a
                  href="mailto:hr@medicongroupindia.com"
                  className="shrink-0 rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
                >
                  Share your resume
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {showCta && <CtaBand heading="Want to talk about how we could work with your hospital?" />}

      {showRelated && <RelatedServices heading="What we do" />}
    </>
  );
}
