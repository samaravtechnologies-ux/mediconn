export interface ServicePageItem {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  lede: string;
  category: string;
  image: string;
  imageAlt: string;
  status: "published" | "draft" | "review";
  updatedAt: string;
  views: number;
  inquiries: number;
  ctaHeading: string;
  intro?: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
  };
  features?: {
    eyebrow: string;
    heading: string;
    columns: 2 | 3 | 4;
    items: { title: string; description: string; icon?: string }[];
  };
  checklist?: {
    eyebrow: string;
    heading: string;
    items: string[];
  };
  longform?: {
    eyebrow: string;
    heading: string;
    blocks: { title: string; content: string }[];
  };
  process?: {
    eyebrow: string;
    heading: string;
    steps: { stepNumber: number; title: string; description: string }[];
  };
}

export const INITIAL_SERVICES: ServicePageItem[] = [
  {
    id: "srv-01",
    slug: "tpa-desk-management",
    eyebrow: "TPA Desk Management",
    title: "Run your TPA desk without running it yourself",
    lede: "Streamline your health insurance claims operations with Medicon Group's TPA Desk Management services — timely, accurate claims processing by simplifying, automating and optimising the work your team does every day.",
    category: "Solutions",
    image: "/media/tpa-desk.jpg",
    imageAlt: "Medicon team member working through hospital insurance claims",
    status: "published",
    updatedAt: "2026-11-18",
    views: 12450,
    inquiries: 84,
    ctaHeading: "Ready to streamline your hospital's cashless desk?",
    intro: {
      eyebrow: "How we sit in your workflow",
      heading: "We act as the intermediary between TPAs and your hospital",
      body: "Our desk pre-screens every claim before it is processed, so documentation gaps are caught on your premises rather than at the TPA's end — where they turn into queries, delays and deductions.",
      bullets: [
        "A pre-screening pass on every claim before submission",
        "Direct, day-to-day coordination with TPA teams",
        "One accountable point of contact for your billing staff",
        "Average initial approval turnaround under 25 minutes"
      ]
    },
    features: {
      eyebrow: "Core Capabilities",
      heading: "Built around how your hospital already works",
      columns: 3,
      items: [
        { title: "Customisable to fit your needs", description: "Whether full cashless handling or targeted pre-auth help, we shape the desk around your workflow." },
        { title: "Query Defense Desk", description: "Clinical justification rebuttal by medical doctors to overturn inappropriate query denials." },
        { title: "Final Settlement Follow-up", description: "Reconciliation of discharge summaries against sanctioned tariffs and deduction audits." }
      ]
    },
    checklist: {
      eyebrow: "Compliance & Protocols",
      heading: "Standard Operating Procedures Delivered",
      items: [
        "IRDAI standardized claim submission workflow",
        "Cashless denial prevention checklist at admission",
        "Daily discharge reconciliation tracking sheet",
        "Patient communication protocol for co-pay and non-medical deductions"
      ]
    },
    process: {
      eyebrow: "Workflow",
      heading: "How Medicon TPA Management Works",
      steps: [
        { stepNumber: 1, title: "Patient Admission & Document Verification", description: "Collect policy card, government ID, and preliminary diagnostic notes." },
        { stepNumber: 2, title: "Instant Portal Pre-Auth Filing", description: "Encode standard treatment ICD codes and upload to payer portal within 20 mins." },
        { stepNumber: 3, title: "Query Resolution & Enhancement", description: "Liaison with attending consultant to furnish supplementary reports promptly." },
        { stepNumber: 4, title: "Discharge & Final Claim Settlement", description: "Audit bills against pre-negotiated GIPSA / private TPA tariff packages." }
      ]
    }
  },
  {
    id: "srv-02",
    slug: "hospital-empanelment",
    eyebrow: "Hospital Empanelment",
    title: "Empanel with schemes and TPAs that bring you patients",
    lede: "Broaden your patient reach through hospital empanelment services that bring high-volume schemes and respected TPAs to your facility with end-to-end liaison.",
    category: "Solutions",
    image: "/media/empanelment.jpg",
    imageAlt: "Medicon empanelment team reviewing hospital accreditation documents",
    status: "published",
    updatedAt: "2026-11-15",
    views: 15100,
    inquiries: 118,
    ctaHeading: "Get your hospital empanelled with high-volume government schemes.",
    intro: {
      eyebrow: "Institutional Growth",
      heading: "Comprehensive Panel Empanelment Assistance",
      body: "Empanelling with CGHS, ECHS, CAPF, ESIC, and leading corporate PSUs is vital for sustained bed occupancy. We assist healthcare facilities with rate-contract negotiations, physical inspection readiness, and portal application filing.",
      bullets: [
        "Complete documentation review against Ministry of Health guidelines",
        "Fire, AERB, Pollution Control Board, and Bio-Medical compliance audit",
        "Representation during official quality inspection rounds"
      ]
    },
    features: {
      eyebrow: "Key Deliverables",
      heading: "Complete Institutional Empanelment",
      columns: 3,
      items: [
        { title: "Government Panels", description: "CGHS, ECHS, Ayushman Bharat PM-JAY, ESIC & state health registries." },
        { title: "PSU & Corporate Tie-ups", description: "BHEL, NTPC, ONGC, Coal India, Indian Railways and top public sector units." },
        { title: "Tariff Negotiation", description: "Negotiating fair package rates for specialty surgeries and ICU beds." }
      ]
    }
  },
  {
    id: "srv-03",
    slug: "payment-recovery",
    eyebrow: "Payment Recovery & RCM",
    title: "Recover aged receivables & audit unlawful payer deductions",
    lede: "We assess the root cause and examine unsettled claims and related payers' law to recover trapped hospital revenue from private insurers and TPAs.",
    category: "Solutions",
    image: "/media/consulting.jpg",
    imageAlt: "Medicon financial auditors reconciling hospital claims data",
    status: "published",
    updatedAt: "2026-11-12",
    views: 8920,
    inquiries: 62,
    ctaHeading: "Recover stuck funds and decrease Accounts Receivable days today.",
    intro: {
      eyebrow: "Root Cause Resolution",
      heading: "Deep Audit of Denied and Aged Health Insurance Claims",
      body: "Unreconciled deductions, arbitrary short-settlements, and lingering dispute files quietly erode hospital bottom lines. Our specialized revenue recovery cell reviews historic claim files over the past 3 fiscal years to reclaim lawful reimbursements.",
      bullets: [
        "Audit of tariff violations and unilateral package slashing",
        "Reconciliation of TDS certificates and payment advice slips",
        "Legal liaison for long-pending statutory dues"
      ]
    },
    features: {
      eyebrow: "Financial Impact",
      heading: "Strategic Recovery Framework",
      columns: 3,
      items: [
        { title: "Aging AR Liquidation", description: "Targeted recovery for claims aged 90+, 180+, and 365+ days." },
        { title: "Deduction Reversal", description: "Challenge non-medical item disallowances with IRDAI schedule rules." },
        { title: "Bank Reconciliation", description: "Match UTR payment records against bank statements down to the penny." }
      ]
    }
  },
  {
    id: "srv-04",
    slug: "claim-and-debt-management",
    eyebrow: "Claim & Debt Management",
    title: "Resolve stalled and disputed healthcare claims",
    lede: "Resolve unpaid claims and manage debt collection with a balanced, compliant approach that protects provider reputation while securing legitimate revenue.",
    category: "Solutions",
    image: "/media/empanelment.jpg",
    imageAlt: "Medicon claims debt resolution team",
    status: "published",
    updatedAt: "2026-11-10",
    views: 6720,
    inquiries: 45,
    ctaHeading: "Bring stalled debts and uncollected balances back to your ledger.",
    intro: {
      eyebrow: "Systematic Recovery",
      heading: "Professional Debt & Claims Management For Healthcare",
      body: "We work directly with payers, patients and third-party agencies to recover disputed balances while maintaining ethical, transparent communication.",
      bullets: [
        "Systematic ledger aging segmentation and risk scoring",
        "Dedicated dispute mediation with insurer legal desks",
        "Audit trails for compliant closure of write-offs"
      ]
    }
  },
  {
    id: "srv-05",
    slug: "corporate-health-management",
    eyebrow: "Corporate Health Management",
    title: "Health benefits that work for workforce and balance sheet",
    lede: "Help corporate employers design, administer and optimise employee health benefits, preventive screenings and executive health programs.",
    category: "Solutions",
    image: "/media/tpa-desk.jpg",
    imageAlt: "Corporate healthcare consulting session",
    status: "published",
    updatedAt: "2026-11-08",
    views: 5410,
    inquiries: 38,
    ctaHeading: "Partner with Medicon for structured corporate health programs.",
    intro: {
      eyebrow: "Employer Wellness",
      heading: "Executive Health & Group Mediclaim Optimization",
      body: "Connecting major corporate employers with accredited hospital networks to deliver cost-effective employee wellness packages and cashless treatment desks.",
      bullets: [
        "Annual executive health checkup packages at preferred tariffs",
        "On-site medical room staffing and emergency support",
        "Group health insurance claims escalation desk"
      ]
    }
  },
  {
    id: "srv-06",
    slug: "hospital-performance-transformation",
    eyebrow: "Hospital Performance Transformation",
    title: "Transform your hospital operations from within",
    lede: "Comprehensive hospital management consultancy to improve operational throughput, clinical governance, staff efficiency and bottom-line stability.",
    category: "Consultations",
    image: "/media/consulting.jpg",
    imageAlt: "Medicon executives consulting hospital leadership",
    status: "published",
    updatedAt: "2026-11-05",
    views: 7890,
    inquiries: 51,
    ctaHeading: "Ready to elevate clinical performance and hospital margins?",
    intro: {
      eyebrow: "Operational Overhaul",
      heading: "Hands-on Advisory For Modern Healthcare Facilities",
      body: "We deploy senior healthcare administrators to assess OT utilization, bed turnaround times, pharmacy margins, and department-level profitability.",
      bullets: [
        "Bed occupancy and average length of stay (ALOS) optimization",
        "Operating theatre (OT) block scheduling and sterile supply audits",
        "Revenue leakage plugging across OPD billing and diagnostics"
      ]
    }
  },
  {
    id: "srv-07",
    slug: "hospital-accreditation-consulting",
    eyebrow: "Hospital Accreditation Consulting",
    title: "Navigate quality standards with confidence",
    lede: "End-to-end guidance for hospitals seeking national and international healthcare accreditation, compliance readiness and quality assurance.",
    category: "Consultations",
    image: "/media/quality.jpg",
    imageAlt: "Quality auditor inspecting clinical standards",
    status: "published",
    updatedAt: "2026-11-04",
    views: 9240,
    inquiries: 73,
    ctaHeading: "Achieve gold-standard hospital accreditation with our guidance.",
    intro: {
      eyebrow: "Clinical Governance",
      heading: "Preparation For Quality Certifications",
      body: "From documentation of standard operating procedures to mock drills and assessor interaction training, we ensure flawless compliance scores.",
      bullets: [
        "Comprehensive gap analysis against statutory quality codes",
        "Staff training on infection control and patient safety indicators",
        "Guidance through desktop and physical inspection assessments"
      ]
    }
  },
  {
    id: "srv-08",
    slug: "nabh-accreditation",
    eyebrow: "NABH Accreditation",
    title: "Your pathway to NABH certification",
    lede: "Dedicated preparation for National Accreditation Board for Hospitals & Healthcare Providers standards, audit protocols and compliance evidence.",
    category: "Consultations",
    image: "/media/quality.jpg",
    imageAlt: "NABH compliance preparation team",
    status: "published",
    updatedAt: "2026-11-02",
    views: 11200,
    inquiries: 94,
    ctaHeading: "Empower your hospital with full NABH accreditation today.",
    intro: {
      eyebrow: "National Benchmark",
      heading: "Complete NABH Entry, Hope & Full Certification Support",
      body: "NABH certification is mandatory for premium insurance empanelment and patient trust. Our NABH mentors guide your clinical leadership at every milestone.",
      bullets: [
        "10 chapters and 100+ objective element alignments",
        "Formulation of Quality Manuals and Departmental SOPs",
        "Clinical audit indicators: medication errors, CAUTI, CLABSI, fall rates"
      ]
    }
  },
  {
    id: "srv-09",
    slug: "hospital-business-development",
    eyebrow: "Hospital Business Development",
    title: "Grow your patient volume sustainably",
    lede: "Strategic healthcare marketing, doctor engagement, referral networks and community outreach that drive patient acquisition without compromising medical ethics.",
    category: "Consultations",
    image: "/media/business-development.jpg",
    imageAlt: "Hospital marketing and business development strategy session",
    status: "published",
    updatedAt: "2026-10-28",
    views: 8350,
    inquiries: 58,
    ctaHeading: "Expand your hospital's patient catchment and brand reach.",
    intro: {
      eyebrow: "Ethical Outreach",
      heading: "Targeted Healthcare Branding & Referral Architecture",
      body: "We establish sustainable primary care referral channels, community health camps, and digital patient discovery platforms tailored for tertiary centers.",
      bullets: [
        "Regional GP and clinic referral network building",
        "Specialty clinical camps and corporate health tie-ups",
        "Digital presence audit and local reputation management"
      ]
    }
  },
  {
    id: "srv-10",
    slug: "medico-legal",
    eyebrow: "Medico Legal Consultation",
    title: "Protect your hospital with specialised legal guidance",
    lede: "Expert advisory on healthcare compliance, clinical negligence mitigation, consent documentation, dispute defense and regulatory filings.",
    category: "Consultations",
    image: "/media/consulting.jpg",
    imageAlt: "Medico-legal legal review session",
    status: "published",
    updatedAt: "2026-10-24",
    views: 6180,
    inquiries: 41,
    ctaHeading: "Shield your clinical practice and institution with expert legal counsel.",
    intro: {
      eyebrow: "Risk Mitigation",
      heading: "Healthcare Law & Clinical Defense Advisory",
      body: "Specialized advocacy and dispute prevention by medical jurists who understand clinical protocols, Consumer Protection Act standards, and clinical documentation.",
      bullets: [
        "Informed consent forms and high-risk surgery legal safeguards",
        "Drafting responses to State Medical Council and Consumer Court notices",
        "Standardized medico-legal register maintenance and forensic liaison"
      ]
    }
  },
  {
    id: "srv-11",
    slug: "hospital-recruitment",
    eyebrow: "Hospital Recruitment",
    title: "Staff your clinical and administrative teams with talent",
    lede: "Specialised executive search and placement for doctors, nursing supervisors, TPA executives, billing managers and hospital administrative leadership.",
    category: "Consultations",
    image: "/media/business-development.jpg",
    imageAlt: "Hospital talent acquisition and medical staffing",
    status: "published",
    updatedAt: "2026-10-20",
    views: 7420,
    inquiries: 63,
    ctaHeading: "Find qualified medical specialists and operations managers.",
    intro: {
      eyebrow: "Healthcare Talent",
      heading: "Pre-Vetted Clinical & Operational Healthcare Staffing",
      body: "Access our nationwide network of verified healthcare professionals ready to step into leadership, clinical care, and insurance operations roles.",
      bullets: [
        "Senior consultants, intensivist doctors, and surgical teams",
        "Certified TPA claim executives and medical coders",
        "Credential and license verification before placement"
      ]
    }
  }
];

export interface HospitalInquiry {
  id: string;
  hospitalName: string;
  contactPerson: string;
  email: string;
  phone: string;
  serviceRequested: string;
  bedsCount: string;
  city: string;
  status: "New" | "Contacted" | "Proposal Sent" | "Onboarding";
  date: string;
}

export const INITIAL_INQUIRIES: HospitalInquiry[] = [
  {
    id: "INQ-2041",
    hospitalName: "Apollo Spectra Superspecialty",
    contactPerson: "Dr. Alok Nath (COO)",
    email: "alok.nath@apollospectra.com",
    phone: "+91 98110 44210",
    serviceRequested: "TPA Desk Management",
    bedsCount: "120 Beds",
    city: "Gurugram, Haryana",
    status: "New",
    date: "Today, 10:45 AM"
  },
  {
    id: "INQ-2040",
    hospitalName: "Metro Heart & Cancer Institute",
    contactPerson: "Sunil Grover (Finance Head)",
    email: "finance@metrohospitals.com",
    phone: "+91 98991 32415",
    serviceRequested: "Payment Recovery",
    bedsCount: "250 Beds",
    city: "Faridabad, Haryana",
    status: "Proposal Sent",
    date: "Yesterday, 4:15 PM"
  },
  {
    id: "INQ-2039",
    hospitalName: "Sanjivani Multispeciality Hospital",
    contactPerson: "Dr. Ritu Bhardwaj (Medical Director)",
    email: "ritu@sanjivanihospital.in",
    phone: "+91 97112 88410",
    serviceRequested: "Hospital Empanelment",
    bedsCount: "80 Beds",
    city: "New Delhi",
    status: "Contacted",
    date: "18 Nov 2026"
  },
  {
    id: "INQ-2038",
    hospitalName: "Kailash Healthcare Center",
    contactPerson: "Rajeev Mehra (Admin)",
    email: "admin@kailashhealth.org",
    phone: "+91 99100 55219",
    serviceRequested: "TPA Desk Management",
    bedsCount: "150 Beds",
    city: "Noida, UP",
    status: "Onboarding",
    date: "16 Nov 2026"
  },
  {
    id: "INQ-2037",
    hospitalName: "Max Super Specialty Hospital",
    contactPerson: "Vikram Malhotra (VP Ops)",
    email: "v.malhotra@maxhealthcare.in",
    phone: "+91 98115 88990",
    serviceRequested: "NABH Accreditation",
    bedsCount: "350 Beds",
    city: "Saket, New Delhi",
    status: "New",
    date: "15 Nov 2026"
  },
  {
    id: "INQ-2036",
    hospitalName: "Fortis Escorts Hospital",
    contactPerson: "Dr. Shalini Gupta (Clinical Head)",
    email: "shalini.g@fortishealthcare.com",
    phone: "+91 98712 33451",
    serviceRequested: "Hospital Performance Transformation",
    bedsCount: "210 Beds",
    city: "Jaipur, Rajasthan",
    status: "Contacted",
    date: "12 Nov 2026"
  }
];
