import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RelatedServices from "@/components/RelatedServices";
import ContactForm from "@/components/ContactForm";
import { Building2, Handshake, Headset, Mail, MapPin, Phone } from "lucide-react";
import { getDynamicPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata({
    route: "contact-2",
    fallbackTitle: "Contact Us",
    fallbackDescription:
      "Talk to Medicon Group about TPA desk management, payment recovery, empanelment or healthcare consulting. Call (011) 45038610 or email corpoffice@medicongroupindia.com.",
    fallbackPath: "/contact-2/",
    fallbackKeywords: ["Contact Medicon Group", "Hospital Operations Hotline", "TPA Consultation Delhi NCR"],
  });
}

const CHANNELS = [
  {
    Icon: Headset,
    title: "Support",
    body: "Need assistance with a live claim, a pending query or an existing engagement? Speak to a support representative.",
    actions: [
      { label: "(011) 45038610", href: "tel:+911145038610" },
      { label: "+91-7777000560", href: "tel:+917777000560" },
    ],
  },
  {
    Icon: Handshake,
    title: "Partnerships",
    body: "Interested in working with us? Our partner solutions team handles new hospital and corporate engagements.",
    actions: [
      {
        label: "corpoffice@medicongroupindia.com",
        href: "mailto:corpoffice@medicongroupindia.com",
      },
    ],
  },
  {
    Icon: Mail,
    title: "Careers",
    body: "If you care, there's a place for you. Send your resume and our HR team will get back to you.",
    actions: [
      { label: "hr@medicongroupindia.com", href: "mailto:hr@medicongroupindia.com" },
    ],
  },
];

const OFFICES = [
  {
    Icon: MapPin,
    label: "Headquarter",
    name: "Medi Consultants Pvt. Ltd.",
    address:
      "216, Best Arcade Center, Plot No. 3, Pocket 6, Sector-12, Dwarka, New Delhi - 110078",
  },
  {
    Icon: MapPin,
    label: "Registered Office",
    name: "Medi Consultants Private Limited",
    address:
      "101, 1st Floor, Medicon Complex, Metro Pillar No. 804, Sector-15, Dwarka, New Delhi - 110078",
  },
  {
    Icon: Building2,
    label: "Corporate Office",
    name: "Medicon Group",
    address: "270, Udyog Vihar, Phase-2, Sector 20, Gurugram, Haryana - 122002",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Give us a call and we'll take it from there"
        lede="We have a long history of helping clients, customers and partners navigate the changing landscape of healthcare. Tell us what your hospital is dealing with and we'll point you to the right person on our team."
        image="/media/consulting.jpg"
        imageAlt="Medicon Group team on a call with a hospital client"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow">Get in touch</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
              Three ways to reach us
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {CHANNELS.map(({ Icon, title, body, actions }) => (
              <li
                key={title}
                className="flex flex-col rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-mist text-accent">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-ink-soft">{body}</p>
                <ul className="mt-5 space-y-2">
                  {actions.map((action) => (
                    <li key={action.href}>
                      <a
                        href={action.href}
                        className="text-[15px] font-bold text-accent underline-offset-4 transition-colors duration-150 hover:text-accent-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {action.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactForm />

      <section className="bg-sand">
        <div className="mx-auto max-w-350 px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow">Our offices</p>
            <h2 className="font-display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.12] text-ink">
              Where to find us
            </h2>
          </div>

          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {OFFICES.map(({ Icon, label, name, address }) => (
              <li
                key={label}
                className="rounded-[var(--radius-card)] border border-border bg-paper p-7 shadow-[var(--shadow-soft)]"
              >
                <p className="flex items-center gap-2 text-[13px] font-bold text-accent">
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </p>
                <h3 className="font-display mt-4 text-lg font-semibold text-ink">{name}</h3>
                <address className="mt-2 text-[15px] leading-7 text-ink-soft not-italic">
                  {address}
                </address>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-350 px-5 py-14 sm:px-8 lg:py-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[13px] font-bold text-cyan-300">
                Looking for a business opportunity?
              </p>
              <h2 className="font-display mt-4 text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.15] text-white">
                Tap to call and speak to someone today.
              </h2>
            </div>
            <a
              href="tel:+911145038610"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-ink transition-colors duration-200 hover:bg-warm-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              <Phone aria-hidden="true" className="size-4" />
              Tap to call 011-45038610
            </a>
          </div>
        </div>
      </section>

      <RelatedServices heading="Not sure who to ask for? Start here" />
    </>
  );
}
