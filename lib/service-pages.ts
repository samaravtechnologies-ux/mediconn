export type ServicePage = {
  slug: string;
  category: "Solutions" | "Consultations";
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  intro?: {
    eyebrow?: string;
    heading: string;
    body?: string;
    bullets?: string[];
  };
  features?: {
    eyebrow?: string;
    heading?: string;
    columns?: 2 | 3;
    items: { title: string; body?: string }[];
  };
  process?: {
    eyebrow?: string;
    heading: string;
    steps: { title: string; body?: string }[];
  };
  longform?: {
    eyebrow?: string;
    heading?: string;
    blocks: { title: string; body: string }[];
  };
  checklist?: {
    eyebrow?: string;
    heading: string;
    items: string[];
  };
  ctaHeading: string;
};

const CATEGORY_HREF = {
  Solutions: "/tpa-desk-management/",
  Consultations: "/hospital-performance-transformation/",
} as const;

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "tpa-desk-management",
    category: "Solutions",
    eyebrow: "TPA Desk Management",
    title: "Run your TPA desk without running it yourself",
    lede:
      "Streamline your health insurance claims operations with Medicon Group's TPA Desk Management services — timely, accurate claims processing by simplifying, automating and optimising the work your team does every day.",
    image: "/media/tpa-desk.jpg",
    imageAlt: "Medicon team member working through hospital insurance claims",
    intro: {
      eyebrow: "How we sit in your workflow",
      heading: "We act as the intermediary between TPAs and your hospital",
      body:
        "Our desk pre-screens every claim before it is processed, so documentation gaps are caught on your premises rather than at the TPA's end — where they turn into queries, delays and deductions.",
      bullets: [
        "A pre-screening pass on every claim before submission",
        "Direct, day-to-day coordination with TPA teams",
        "One accountable point of contact for your billing staff",
      ],
    },
    features: {
      eyebrow: "What you get",
      heading: "Built around how your hospital already works",
      items: [
        {
          title: "Customisable to fit your needs",
          body:
            "Every hospital is unique. From custom fields and workflows to personalised notifications and reports, the desk is tailored to match your existing processes rather than replacing them.",
        },
        {
          title: "Data-driven insights",
          body:
            "Advanced analytics and reporting give you a clear overview of team performance, task status and resource allocation, so you can identify bottlenecks and drive continuous improvement.",
        },
        {
          title: "Digiclaim, a user-friendly interface",
          body:
            "Your team, our desk and your TPAs all work from one screen — claim status, documents and pending queries visible without a phone call.",
        },
      ],
    },
    process: {
      eyebrow: "Process we follow",
      heading: "Four steps, from admission to settlement",
      steps: [
        {
          title: "Eligibility check",
          body:
            "Checking eligibility and educating patients about policy terms and conditions at the time of admission.",
        },
        {
          title: "Pre-authorisation",
          body:
            "We pursue every claim with complete, correct documentation to secure speedy approval.",
        },
        {
          title: "Query response",
          body:
            "We answer any query raised and stay vigilant with structured follow-up until it is closed.",
        },
        {
          title: "Grievance redressal",
          body:
            "Denials, appeals or underpayments — we diligently pursue what you are owed until you are paid.",
        },
      ],
    },
    ctaHeading: "Looking to outsource your TPA desk?",
  },
  {
    slug: "hospital-empanelment",
    category: "Solutions",
    eyebrow: "Hospital Empanelment",
    title: "Get empanelled without the paperwork spiral",
    lede:
      "Unlock a wider patient base with expert empanelment support. We handle documentation, compliance and liaison with insurers and government schemes so your application moves forward instead of sitting in a queue.",
    image: "/media/empanelment.jpg",
    imageAlt: "Hospital administrators reviewing empanelment documentation",
    intro: {
      eyebrow: "Empanelment assistance",
      heading: "We understand the practical approach to hospital empanelment",
      body:
        "The process is complex and time-consuming, and a single missing annexure can cost you months. Our team has filed these applications enough times to know what each panel actually asks for.",
      bullets: [
        "CGHS, ESIC, ECHS, DGHS, PSU and private insurer panels",
        "Documentation prepared and checked before submission",
        "Ongoing support after empanelment is granted",
      ],
    },
    features: {
      eyebrow: "Why hospitals hand this to us",
      heading: "Expert guidance at every step",
      items: [
        {
          title: "Expert guidance at your fingertips",
          body:
            "Our team of experienced professionals is here to answer your questions, offer advice and support you throughout the entire process.",
        },
        {
          title: "Save time and effort",
          body:
            "No more endless paperwork and back-and-forth communication. We take care of the administrative work so you can focus on providing quality healthcare.",
        },
        {
          title: "Stay compliant with regulations",
          body:
            "Compliance is crucial for successful empanelment. We keep you updated on the latest regulations and guidelines so you stay compliant at all times.",
        },
      ],
    },
    process: {
      eyebrow: "Process we follow",
      heading: "From first form to final approval",
      steps: [
        {
          title: "Preparing & filing",
          body:
            "Collating requirements, preparing the dossier and filing the application with the relevant panel.",
        },
        {
          title: "Verification",
          body:
            "Coordinating inspections and verification visits, and making sure your facility is ready for them.",
        },
        {
          title: "Clarification",
          body: "Responding to queries and clarifications raised by the empanelling authority.",
        },
        {
          title: "Review & submission",
          body: "Final review, resubmission where needed, and confirmation of your empanelment.",
        },
      ],
    },
    ctaHeading: "Looking for the best hospital empanelment consultants?",
  },
  {
    slug: "payment-recovery",
    category: "Solutions",
    eyebrow: "Payment Recovery",
    title: "Get what is rightfully yours",
    lede:
      "Insurance payment recovery experts for hospitals. We assess unsettled and short-paid claims, build the case, and pursue every payer — private and government — until the money reaches your account.",
    image: "/media/hero-claims.jpg",
    imageAlt: "Medicon recovery team reviewing outstanding hospital claims",
    intro: {
      eyebrow: "Your trusted partner in recovery",
      heading: "Reliable payment recovery solutions for hospitals",
      body:
        "We specialise in navigating insurance claims and advocating for hospitals to secure maximum payment recovery, drawing on a working knowledge of each scheme's policies, regulations and escalation routes.",
    },
    features: {
      eyebrow: "Payers we recover from",
      heading: "Every scheme your hospital bills",
      items: [
        {
          title: "Insurance payment recovery",
          body:
            "Navigating claims and advocating for hospitals to ensure maximum recovery, backed by comprehensive knowledge of policies and regulations.",
        },
        {
          title: "TPA payment recovery",
          body:
            "Working closely with TPAs to expedite reimbursements and resolve discrepancies on your behalf.",
        },
        {
          title: "ECHS payment recovery",
          body:
            "Managing documentation and advocating for prompt reimbursement for ex-servicemen's healthcare services.",
        },
        {
          title: "ESI payment recovery",
          body:
            "Optimising the recovery process under the Employees' State Insurance scheme and ensuring accurate reimbursement.",
        },
        {
          title: "CGHS payment recovery",
          body:
            "Simplifying the reimbursement process for hospitals participating in the Central Government Health Scheme.",
        },
        {
          title: "DGHS payment recovery",
          body:
            "Accurate documentation, timely submissions and swift reimbursement from the Directorate General of Health Services.",
        },
        {
          title: "CAPF payment recovery",
          body:
            "Managing Central Armed Police Forces claims, resolving discrepancies and optimising the reimbursement cycle.",
        },
        {
          title: "Ayushman Bharat payment recovery",
          body:
            "Working with hospitals, insurers and AB-PMJAY authorities for accurate and timely reimbursement.",
        },
        {
          title: "Railway payment recovery",
          body:
            "Managing claims and coordinating with railway authorities for services provided to railway employees and dependents.",
        },
        {
          title: "State government payment recovery",
          body:
            "Handling documentation, resolving discrepancies and advocating for rightful reimbursement under state health schemes.",
        },
        {
          title: "PSU payment recovery",
          body:
            "Efficient recovery across all public sector undertakings, with accurate reimbursement and a shorter cycle.",
        },
        {
          title: "Corporate payment recovery",
          body:
            "Streamlining recovery from corporate payers to protect accurate reimbursement and financial stability.",
        },
      ],
    },
    ctaHeading: "Looking for the best payment recovery consultants?",
  },
  {
    slug: "claim-and-debt-management",
    category: "Solutions",
    eyebrow: "Claim & Debt Management",
    title: "Take control of your claims and your debtors",
    lede:
      "Hassle-free handling of claims and outstanding debts. We bring the whole book into one view, chase what is recoverable, and keep your cash flow predictable.",
    image: "/media/consulting.jpg",
    imageAlt: "Finance team reviewing hospital claims and outstanding debt",
    intro: {
      eyebrow: "Claim & debt management",
      heading: "We understand the practical approach to claims and debt",
      body:
        "Claims and receivables are the same problem viewed from two ends. Managing them together is what stops a query becoming a write-off.",
    },
    features: {
      eyebrow: "What changes for you",
      heading: "One view of everything outstanding",
      items: [
        {
          title: "Simplify your claims process",
          body:
            "The entire claims process is streamlined, making claims easier to manage and track. No more paperwork and endless phone calls.",
        },
        {
          title: "Maximise debt recovery",
          body:
            "Debt management tools help you stay on top of outstanding debts, improve cash flow and increase your chances of successful recovery.",
        },
        {
          title: "Stay organised and informed",
          body:
            "Keep track of all claims and debts in one place, with real-time updates, access to important documents and notifications at every step.",
        },
        {
          title: "Secure and confidential",
          body:
            "All information is encrypted and protected with industry-leading measures, so only authorised individuals have access to it.",
        },
      ],
    },
    process: {
      eyebrow: "Process we follow",
      heading: "The same discipline, applied end to end",
      steps: [
        {
          title: "Eligibility check",
          body: "Confirming coverage and policy terms before the claim is raised.",
        },
        {
          title: "Pre-authorisation",
          body: "Complete documentation submitted for a first-time approval.",
        },
        {
          title: "Query response",
          body: "Every query answered and followed up until it is closed.",
        },
        {
          title: "Grievance redressal",
          body: "Denials, appeals and underpayments pursued to settlement.",
        },
      ],
    },
    ctaHeading: "Looking for the best claim & debt management consultants?",
  },
  {
    slug: "corporate-health-management",
    category: "Solutions",
    eyebrow: "Corporate Health Management",
    title: "A one-stop solution for employee wellbeing",
    lede:
      "Healthcare programmes designed around your workforce — preventive care, screenings, wellness initiatives and occupational health, with the reporting to show whether they are working.",
    image: "/media/mission.jpg",
    imageAlt: "Health screening camp run for a corporate workforce",
    intro: {
      eyebrow: "Corporate health management",
      heading: "Discover the power of corporate health management",
      body:
        "A healthier workforce shows up in absenteeism, productivity and claims costs. We design the programme, run it, and report on it.",
    },
    features: {
      eyebrow: "What the programme covers",
      heading: "Designed for your organisation, not a template",
      items: [
        {
          title: "Boost employee wellbeing and productivity",
          body:
            "Create a healthier work environment with a comprehensive suite of services that keeps your workforce healthy, motivated and productive.",
        },
        {
          title: "Tailored solutions for your organisation",
          body:
            "Every organisation is unique. From wellness programmes to injury prevention strategies, solutions are customised to your company's specific needs.",
        },
        {
          title: "Seamless integration and easy implementation",
          body:
            "The platform integrates with your existing systems and processes, and the interface is straightforward for both administrators and employees.",
        },
        {
          title: "Data-driven insights for continuous improvement",
          body:
            "Comprehensive analytics and reporting let you track progress, identify trends and make adjustments over time.",
        },
        {
          title: "Affordable and scalable solutions",
          body:
            "Promoting employee health should be accessible to any organisation regardless of size or budget, and the programme expands as you grow.",
        },
      ],
    },
    process: {
      eyebrow: "How we support you",
      heading: "Support that continues after launch",
      steps: [
        { title: "Onsite support", body: "Our people on your premises for camps, screenings and clinics." },
        { title: "Product updates", body: "Platform improvements rolled out without disruption to your team." },
        { title: "Usage reports", body: "Regular reporting on participation, outcomes and cost." },
        { title: "Documentation", body: "Policies, records and compliance documentation kept current." },
      ],
    },
    ctaHeading: "Looking for the best corporate health management in India?",
  },
  {
    slug: "hospital-performance-transformation",
    category: "Consultations",
    eyebrow: "Hospital Performance Transformation",
    title: "Good management leads to better clinical outcomes",
    lede:
      "Revitalising healthcare operations and management performance with consultants who have run hospital departments themselves. We assess, prioritise, and stay until the change holds.",
    image: "/media/quality.jpg",
    imageAlt: "Hospital operations team reviewing performance data",
    intro: {
      eyebrow: "Hospital performance transformation",
      heading: "We understand the practical approach to performance",
      body:
        "Transformation programmes fail when they are designed away from the ward. Ours are built with the people who will have to live with them.",
    },
    features: {
      eyebrow: "Where we focus",
      heading: "Five levers that move a hospital",
      items: [
        {
          title: "Clinical outcomes",
          body:
            "Implementing evidence-based practices, reducing medical errors and improving patient safety, with regular monitoring of outcomes and a culture of patient-centred care.",
        },
        {
          title: "Operational efficiency",
          body:
            "Optimising resource utilisation, reducing wait times and improving patient flow through process reengineering and better workflow management.",
        },
        {
          title: "Financial performance",
          body:
            "Identifying cost-saving opportunities, optimising revenue cycles and managing expenses, including financial audits and payer contract negotiation.",
        },
        {
          title: "Employee engagement",
          body:
            "Improving employee satisfaction, training and development, and the working environment to strengthen retention and performance.",
        },
        {
          title: "Patient satisfaction",
          body:
            "Enhancing communication with patients, ensuring timely and effective care delivery, and acting on feedback and complaints.",
        },
      ],
    },
    longform: {
      eyebrow: "What Medicon Group aims to deliver",
      heading: "The outcomes we hold ourselves to",
      blocks: [
        {
          title: "Enhancing hospital workflow efficiency",
          body:
            "Efficient workflow is crucial for the smooth operation and effective management of healthcare facilities. By enhancing workflow efficiency, medical staff can provide quality care to patients while optimising resource utilisation.",
        },
        {
          title: "Maximising hospital management effectiveness",
          body:
            "Effective hospital management ensures the smooth functioning of departments, enhances collaboration, eliminates bottlenecks and improves overall productivity.",
        },
        {
          title: "Improving patient care through better operations",
          body:
            "Enhancing operations directly affects patient care and satisfaction. With improved processes and efficient use of available resources, hospitals can provide better quality care to their patients.",
        },
      ],
    },
    ctaHeading: "Looking for the best hospital performance transformation services in India?",
  },
  {
    slug: "hospital-accreditation-consulting",
    category: "Consultations",
    eyebrow: "Hospital Accreditation Consulting",
    title: "Elevate your standards, earn accreditation",
    lede:
      "Accreditation consulting from gap analysis to award and renewal. We prepare the documentation, train your staff, run the mock assessment, and stand beside you on assessment day.",
    image: "/media/aims.jpg",
    imageAlt: "Accreditation consultants auditing hospital documentation",
    intro: {
      eyebrow: "Your trusted partner in accreditation",
      heading: "Three questions worth asking before you start",
      bullets: [
        "Does your hospital need to be accredited?",
        "Are you looking to upgrade your accreditation certificate?",
        "Is your accreditation coming up for renewal?",
      ],
      body:
        "If the answer to any of these is yes, the work starts with an honest assessment of where you actually stand against the standard.",
    },
    features: {
      eyebrow: "Accreditation services",
      heading: "Everything the standard asks of you",
      items: [
        {
          title: "Gap analysis",
          body:
            "Assessing your organisation for NABH compliance by gathering the key data factors and reporting where you stand.",
        },
        {
          title: "Compliance check",
          body:
            "A mock desktop assessment examining all hospital documents against NABH and NABL expectations.",
        },
        {
          title: "Staff training",
          body:
            "Sensitisation workshops and training sessions on the issues that matter for regulatory and hospital staff.",
        },
        {
          title: "Implementation",
          body:
            "Preparing and implementing policies, procedures, forms and internal controls per NABH requirements and best practice.",
        },
        {
          title: "Mock preparation",
          body:
            "A thorough readiness check, including a full mock assessment, so nothing on the day is a surprise.",
        },
        {
          title: "Accreditation and renewal",
          body:
            "Obtaining initial accreditation and ensuring timely renewal through the NABH and NABL bodies.",
        },
        {
          title: "Performance improvement",
          body:
            "Customised strategies to enhance performance in the areas identified during gap analysis.",
        },
        {
          title: "Review & enhancement",
          body:
            "Reviewing existing documentation and improving documentation practice to meet accreditation standards.",
        },
      ],
    },
    checklist: {
      eyebrow: "Why choose Medicon Group",
      heading: "What working with our accreditation team looks like",
      items: [
        "Quick turnaround for drafting and submission of your application",
        "Streamlined, transparent processing across the whole engagement",
        "Assistance with documentation and non-compliance reporting",
        "Dedicated consultant support, available 24×7",
      ],
    },
    ctaHeading: "Looking for the best hospital accreditation consultants?",
  },
  {
    slug: "nabh-accreditation",
    category: "Consultations",
    eyebrow: "NABH Accreditation",
    title: "NABH accreditation, with pre-assessor level skills",
    lede:
      "Medicon Group is a leading NABH accreditation and certification consultancy based in Delhi. For cashless and reimbursement facilities, NABH is no longer optional.",
    image: "/media/innovation.jpg",
    imageAlt: "NABH accreditation consultants working with hospital staff",
    intro: {
      eyebrow: "NABH accreditation",
      heading: "We understand the practical approach to NABH standards",
      body:
        "Our consultants work at pre-assessor level, which means the gaps we flag are the gaps an assessor will flag — found early enough to fix properly.",
    },
    longform: {
      eyebrow: "Responsibilities we take care of",
      heading: "First we learn about you, then we guide you",
      blocks: [
        {
          title: "We first learn about you",
          body:
            "Micro-level assessment of your current programme and a hospital gap evaluation covering technology upgrades, system improvements, permits, and administrative and human resource requirements. We run an education campaign, establish a steering committee and a reporting task force for documentation, identify and define the process approach, define your accreditation policy and set goals, then apply for NABH accreditation, avail the pre-certification audit and act on the auditors' suggestions.",
        },
        {
          title: "Then we guide you",
          body:
            "We prepare the framework and handbooks for quality monitoring, medical safety, sanitation regulation and disease prevention. We implement and train all staff in the use of formats and procedures, run a self-assessment of the system, train in-house auditors and carry out the first internal audit. Non-conformities get disciplinary steps and a strategic review meeting, and we provide corrective measures for the assessors' final NABH audit — through to accreditation.",
        },
      ],
    },
    process: {
      eyebrow: "Process we follow",
      heading: "Four stages to accreditation",
      steps: [
        {
          title: "Preparing & filing",
          body:
            "Hospital gap analysis, sensitisation of staff, documentation and filing the NABH application form.",
        },
        {
          title: "Implementation & mock drill",
          body:
            "We implement, train your teams and conduct mock drills to confirm the hospital is genuinely ready.",
        },
        {
          title: "Final assessment",
          body:
            "Specific findings are addressed at the end of each evaluation day, and we help you respond to them.",
        },
        {
          title: "Review & submission",
          body:
            "NABH assessors review the application and raise queries, we answer them, and you get awarded.",
        },
      ],
    },
    ctaHeading: "Looking for NABH consultants?",
  },
  {
    slug: "hospital-business-development",
    category: "Consultations",
    eyebrow: "Hospital Business Development",
    title: "Unlock the potential of your hospital's growth",
    lede:
      "Is your business development strategy keeping up with the times? We work on digital presence, demand generation and the operational changes that let growth actually land.",
    image: "/media/business-development.jpg",
    imageAlt: "Hospital leadership team planning a growth strategy",
    intro: {
      eyebrow: "Hospital business development",
      heading: "Growth is a strategy problem before it is a marketing problem",
      body:
        "In a rapidly changing healthcare landscape, hospitals need to be deliberate about business development to remain competitive. That starts with an honest read of your strengths, your weaknesses and your community's needs.",
    },
    features: {
      eyebrow: "Digital presence & demand generation",
      heading: "Where we start",
      columns: 2,
      items: [
        {
          title: "Online reputation management",
          body:
            "We optimise and simplify every aspect of the patient feedback process to build credibility online and improve the overall consumer experience.",
        },
        {
          title: "Continued engagement",
          body:
            "Acquire and attract new patients through focused, continuing interaction. Reach people through the channels they prefer to improve satisfaction and grow your primary care programme.",
        },
      ],
    },
    longform: {
      eyebrow: "Hospital business development strategies",
      heading: "What a modern strategy has to account for",
      blocks: [
        {
          title: "How the digital age changed business development",
          body:
            "Technology enables wider audience reach, improved customer experience, better-informed decisions through big data and analytics, and stronger return on investment. Adapting to this landscape is what keeps hospitals from being left behind.",
        },
        {
          title: "Identifying your hospital's needs",
          body:
            "To remain competitive, hospitals must understand their own strengths and weaknesses as well as the needs of their patients and community. That requires a comprehensive analysis of current operations and a deep understanding of market trends and patient preferences.",
        },
        {
          title: "Using modern technology for efficiency",
          body:
            "With telemedicine, electronic health records and digital marketing now standard, hospitals must adapt to stay competitive. Automated appointment scheduling, patient portals and virtual consultations improve patient experience and streamline operations.",
        },
        {
          title: "Leveraging big data and analytics",
          body:
            "Hospitals can analyse patient trends, demographics and outcomes to improve services and operations — predicting patient demand, optimising staffing levels, reducing wait times, and identifying best practices to tailor treatment plans.",
        },
        {
          title: "Maximising ROI by improving patient experience",
          body:
            "Patients now expect a seamless, personalised experience from start to finish. Digital tools for scheduling and telemedicine, patient feedback acted on properly, and analytics-led service design increase satisfaction and loyalty while attracting new patients.",
        },
      ],
    },
    ctaHeading: "Looking for the best hospital business development consultants in India?",
  },
  {
    slug: "medico-legal",
    category: "Consultations",
    eyebrow: "Medico Legal Consultation",
    title: "Expert guidance for your hospital's legal health",
    lede:
      "Doctors and legal experts working together on consent, documentation, compliance and malpractice exposure — so a clinical decision does not become a legal problem.",
    image: "/media/consulting.jpg",
    imageAlt: "Medico-legal consultants advising hospital clinicians",
    intro: {
      eyebrow: "Medico legal",
      heading: "Why ask for a medico-legal consulting solution?",
      body:
        "Most medico-legal exposure is created long before a dispute — in a consent form, a case sheet, or a conversation with a family. That is where we work.",
    },
    features: {
      eyebrow: "What consulting covers",
      heading: "Five things a medico-legal consultant protects",
      items: [
        {
          title: "Legal protection",
          body:
            "Helping doctors navigate the legal system and protect themselves from lawsuits and legal action.",
        },
        {
          title: "Risk management",
          body:
            "Identifying potential areas of risk and taking steps to mitigate them, reducing exposure to malpractice claims.",
        },
        {
          title: "Compliance",
          body:
            "Keeping doctors up to date with the latest regulations and best practices, and in compliance with all relevant laws and standards.",
        },
        {
          title: "Patient safety",
          body:
            "Guidance on informed consent, medical documentation and communication with patients to improve safety and reduce adverse events.",
        },
        {
          title: "Reputation management",
          body:
            "Managing professional reputation in the event of a legal dispute, so a good name and standing in the community are protected.",
        },
      ],
    },
    ctaHeading: "Looking for the best medico legal consultants in India?",
  },
  {
    slug: "hospital-recruitment",
    category: "Consultations",
    eyebrow: "Hospital Recruitment",
    title: "The right candidate, not just a candidate",
    lede:
      "Recruitment consultancy for hospitals across clinical, administrative and managerial roles. We take the time to understand the role before we start sending CVs.",
    image: "/media/innovation.jpg",
    imageAlt: "Interview panel meeting a candidate at a hospital",
    intro: {
      eyebrow: "Our aim",
      heading: "Precision in candidate selection matters",
      body:
        "A wrong hire in a hospital is expensive in ways that do not show up on a salary line. Our process is built to avoid it rather than to fill the seat quickly.",
    },
    features: {
      eyebrow: "How we work",
      heading: "Four commitments we hold to",
      items: [
        {
          title: "Targeted hiring",
          body:
            "We aim to find the right candidate to fill a position, not just 'a' candidate. Precision in candidate selection matters.",
        },
        {
          title: "Client understanding",
          body:
            "Every client is unique. We take the time to get to know our clients and their individual requirements.",
        },
        {
          title: "Dedicated service",
          body:
            "Through the time and commitment we give our clients, we believe we can better serve their needs.",
        },
        {
          title: "Trusted representation",
          body:
            "We uphold the integrity and values of our clients, acting as true representatives of the organisations we represent in the marketplace.",
        },
      ],
    },
    ctaHeading: "Looking for the best hospital recruitment consultants?",
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export function categoryHref(category: ServicePage["category"]) {
  return CATEGORY_HREF[category];
}
