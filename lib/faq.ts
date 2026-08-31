export type FaqGroup = {
  id: string;
  title: string;
  items: { q: string; a: string }[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "tpa-desk-management",
    title: "TPA Desk Management",
    items: [
      {
        q: "What is TPA desk management, and how does it benefit my healthcare organisation?",
        a: "TPA desk management refers to the efficient management of Third-Party Administrator processes. It benefits your organisation by streamlining and optimising TPA-related operations, ensuring timely payments, reducing errors and improving overall financial management.",
      },
      {
        q: "How does Medicon Group streamline TPA operations?",
        a: "We implement standardised processes, advanced technology solutions and experienced professionals who work closely with TPAs to streamline operations, improve coordination and facilitate smooth interactions between healthcare providers and TPAs.",
      },
      {
        q: "Can you resolve payment and reimbursement issues with TPAs?",
        a: "Absolutely. Medicon Group has a dedicated team that specialises in resolving payment and reimbursement issues. Our experts proactively engage with TPAs, follow up on pending payments, resolve disputes and ensure timely reimbursement for the services your organisation has rendered.",
      },
      {
        q: "What does your TPA desk management service cover?",
        a: "It covers claims processing and tracking, TPA coordination and communication, payment reconciliation, denial management, fraud prevention, and compliance with TPA guidelines and regulations.",
      },
      {
        q: "What results should we expect?",
        a: "Improved cash flow, reduced payment delays, greater accuracy in claims processing, increased efficiency in TPA interactions, fewer errors, and better overall financial operations for your healthcare organisation.",
      },
    ],
  },
  {
    id: "payment-recovery",
    title: "Payment Recovery",
    items: [
      {
        q: "How does Medicon Group recover outstanding payments?",
        a: "We employ a systematic and strategic approach. Dedicated professionals engage with insurance companies, patients and other stakeholders to resolve payment issues, negotiate settlements and ensure timely collection for the healthcare services provided.",
      },
      {
        q: "What strategies do you use to maximise recovery?",
        a: "A combination of diligent follow-ups, negotiation techniques, meticulous documentation, thorough claim analysis, and legal remedies where necessary. We tailor the approach to each specific situation to maximise recovery.",
      },
      {
        q: "Can you resolve disputed or delayed payments from insurers?",
        a: "Yes. We have extensive experience here. Our team reviews the claims, communicates with the insurance companies, provides the necessary documentation, and pursues all available avenues to secure prompt resolution and payment.",
      },
      {
        q: "Do you tailor recovery services to different types of organisation?",
        a: "Yes. Whether you are a hospital, clinic or individual healthcare provider, our services encompass insurance claims recovery, patient payment recovery, negotiation assistance and dispute resolution, shaped to your needs.",
      },
      {
        q: "Is payment recovery available as a standalone service?",
        a: "It is available both as a standalone service and as part of comprehensive revenue cycle management. We can customise the engagement depending on whether you need focused recovery support or a broader approach.",
      },
    ],
  },
  {
    id: "claim-and-debt-management",
    title: "Claim & Debt Management",
    items: [
      {
        q: "What is claim management, and how do you streamline it?",
        a: "Claim management is the efficient handling and processing of insurance claims. We use advanced technology, experienced professionals and robust systems to ensure accurate and timely submission, tracking and settlement of claims on your behalf.",
      },
      {
        q: "Can you handle denied or rejected claims?",
        a: "Yes. Our team reviews the claims, identifies the reasons for denial or rejection, addresses discrepancies, provides additional documentation where required, and works persistently towards successful appeals or resolutions.",
      },
      {
        q: "How do you manage healthcare debt?",
        a: "We assess outstanding debts, establish communication channels with patients, provide clear payment options and plans, and work towards recovering the debt while maintaining a compassionate, patient-centric approach.",
      },
      {
        q: "What are the benefits of outsourcing this to Medicon Group?",
        a: "Improved accuracy and efficiency in claim processing, increased revenue collection, reduced administrative burden, access to experienced professionals, better compliance with industry regulations, and the ability to focus on core healthcare services.",
      },
      {
        q: "Do you provide ongoing support and monitoring?",
        a: "Yes. The healthcare landscape is dynamic, so we offer continuous evaluation, reporting and analysis to identify areas for improvement, mitigate risks and ensure efficient management of claims and debts throughout the engagement.",
      },
    ],
  },
  {
    id: "corporate-health-management",
    title: "Corporate Health Management",
    items: [
      {
        q: "What is corporate health management, and how does it help an organisation?",
        a: "It is the design and implementation of healthcare programmes and services tailored to corporate organisations. It promotes employee wellbeing, reduces absenteeism, increases productivity, improves employee satisfaction and enhances overall organisational health.",
      },
      {
        q: "Can you design a programme specific to our company?",
        a: "Absolutely. We collaborate closely with clients to understand their requirements, demographics and goals, then develop tailored programmes covering preventive care, wellness initiatives, occupational health and other employee healthcare needs.",
      },
      {
        q: "How do you promote employee wellness and reduce healthcare costs?",
        a: "Through health risk assessments, wellness campaigns, preventive screenings, chronic disease management, employee engagement programmes and strategic healthcare cost management.",
      },
      {
        q: "What services are included?",
        a: "Health risk assessments, preventive care programmes, health screenings, wellness workshops, employee health education, occupational health services, immunisation programmes, and assistance setting up employee assistance programmes and on-site clinics.",
      },
      {
        q: "Do you provide analytics and reporting?",
        a: "Yes. We offer data analytics that provide insight into programme effectiveness, employee health trends, cost analysis and return on investment, so you can make informed decisions and continually improve your initiatives.",
      },
    ],
  },
  {
    id: "health-claim-investigation",
    title: "Health Claim Investigation",
    items: [
      {
        q: "What is health claim investigation, and how do you conduct it?",
        a: "It is the detailed examination and analysis of health insurance claims to verify accuracy and legitimacy. We scrutinise medical records, assess claim documentation, verify treatment details and conduct relevant inquiries to establish the validity of a claim.",
      },
      {
        q: "Can you identify fraudulent or exaggerated claims?",
        a: "Yes. Our experienced investigators analyse claim details, detect red flags, perform background checks, collaborate with healthcare professionals and employ advanced techniques to identify suspicious claims and prevent insurance fraud.",
      },
      {
        q: "How does investigation reduce healthcare fraud?",
        a: "By ensuring only legitimate claims are approved, in-depth investigation prevents financial losses from fraudulent claims and promotes fair, accurate claim processing — safeguarding the integrity of the insurance system.",
      },
      {
        q: "What experience do your investigators have?",
        a: "Our investigators have extensive experience in claim investigation with in-depth knowledge of medical coding, claim documentation, insurance regulations and industry best practice, supported by advanced technology tools and databases.",
      },
      {
        q: "Do you investigate both individual and corporate claims?",
        a: "Yes. Whether you are an individual policyholder or a corporate organisation dealing with insurance claims, our team can investigate to confirm claim accuracy and detect irregularities or fraudulent activity.",
      },
    ],
  },
  {
    id: "hospital-performance-transformation",
    title: "Hospital Performance Transformation",
    items: [
      {
        q: "What is hospital performance transformation, and how do you assist?",
        a: "It involves improving the efficiency, quality and financial performance of hospitals. We conduct performance assessments, identify areas for improvement, implement strategic changes, optimise processes and enhance overall performance.",
      },
      {
        q: "How do you improve operational efficiency?",
        a: "We take a data-driven approach, analysing hospital operations, workflows and systems. We identify bottlenecks, streamline processes, implement best practices and use technology solutions to drive positive change.",
      },
      {
        q: "Can you help with financial optimisation?",
        a: "Yes. We conduct detailed financial analyses, identify cost-saving opportunities, optimise revenue cycles, improve billing and coding practices, and provide strategic guidance for sustainable financial performance.",
      },
      {
        q: "What benefits does a transformation engagement deliver?",
        a: "Improved patient care and satisfaction, enhanced operational efficiency, optimised financial performance, increased revenue, cost savings, strengthened compliance, and a competitive advantage in your market.",
      },
      {
        q: "How long does the process take?",
        a: "It varies with the needs and complexity of each hospital. We customise the approach and timelines to your goals and requirements, and our team ensures timely progress throughout the journey.",
      },
    ],
  },
  {
    id: "nabh-accreditation",
    title: "NABH Accreditation",
    items: [
      {
        q: "What is NABH accreditation, and why does it matter?",
        a: "NABH accreditation is a certification awarded by the National Accreditation Board for Hospitals & Healthcare Providers in India. It signifies that a hospital has met defined quality and patient safety standards, and it improves credibility with patients, stakeholders and insurance providers.",
      },
      {
        q: "How do you support the accreditation process?",
        a: "We assess readiness, conduct gap analyses, develop quality management systems, implement required changes, facilitate documentation, conduct mock audits and ensure compliance with NABH standards.",
      },
      {
        q: "What benefits does NABH accreditation bring?",
        a: "Enhanced patient safety, improved clinical outcomes, increased patient satisfaction, better staff engagement, streamlined processes, higher credibility, eligibility for insurance empanelment, and an easier time attracting and retaining healthcare professionals.",
      },
      {
        q: "How long does it take?",
        a: "It depends on your existing infrastructure, processes and readiness. We create a customised roadmap and guide you throughout. The duration can range from several months to a year, depending on progress and compliance with NABH standards.",
      },
      {
        q: "Do you support us after accreditation is awarded?",
        a: "Yes. We assist in maintaining compliance, conducting regular audits and assessments, implementing continuous quality improvement measures, and ensuring you continue to meet NABH standards.",
      },
    ],
  },
  {
    id: "hospital-accreditation",
    title: "Hospital Accreditation",
    items: [
      {
        q: "What is hospital accreditation, and why is it important?",
        a: "It is a certification process validating a healthcare organisation's compliance with specific quality and safety standards. It demonstrates commitment to high-quality care, improves patient outcomes, ensures patient safety and meets industry-recognised benchmarks.",
      },
      {
        q: "How do you help hospitals achieve accreditation?",
        a: "We conduct assessments, identify gaps in processes and systems, develop quality improvement plans, provide guidance on meeting standards, assist with documentation, and support you throughout the process.",
      },
      {
        q: "What are the benefits?",
        a: "Enhanced patient trust, improved quality of care, increased patient safety, better staff morale, stronger risk management, streamlined processes, eligibility for insurance empanelment, and the ability to attract more patients and professionals.",
      },
      {
        q: "How long does accreditation take?",
        a: "It varies with the requirements and readiness of the hospital. We create a customised roadmap, address gaps and facilitate the necessary changes. The duration can range from several months to a year or more.",
      },
      {
        q: "Do you help maintain accreditation?",
        a: "Yes. We help implement quality improvement initiatives, conduct regular audits and assessments, ensure ongoing compliance, and continuously monitor and enhance performance to maintain accredited status.",
      },
    ],
  },
  {
    id: "hospital-business-development",
    title: "Hospital Business Development",
    items: [
      {
        q: "What is hospital business development, and how do you support it?",
        a: "It involves strategic planning and initiatives to foster growth, increase market share, improve revenue streams and expand service offerings. We conduct market analysis, develop growth strategies, optimise operations, identify partnership opportunities, and provide marketing and branding assistance.",
      },
      {
        q: "How do you identify growth opportunities?",
        a: "We conduct comprehensive market analyses, assess patient needs, analyse competition, and develop strategies to expand service offerings, establish new clinics or departments, and explore collaborations.",
      },
      {
        q: "Can you optimise operations and improve financial performance?",
        a: "Yes. We conduct operational assessments, identify areas for improvement, streamline processes, implement cost-saving measures, enhance revenue cycles and provide strategic guidance for sustainable financial growth.",
      },
      {
        q: "What services are included?",
        a: "Market research, feasibility studies, growth strategy development, service line expansion planning, operational optimisation, marketing and branding assistance, financial analysis and partnership identification.",
      },
      {
        q: "Can you help with marketing and branding?",
        a: "Absolutely. We analyse your positioning, target audience and competition, develop comprehensive marketing plans, enhance your online presence, optimise digital marketing and create branding initiatives to improve visibility and reputation.",
      },
    ],
  },
  {
    id: "medico-legal",
    title: "Medico Legal Consultation",
    items: [
      {
        q: "What is medico legal consultation, and who provides it?",
        a: "It is expert advice on medical and legal matters, bridging the gap between medicine and the law. Our team includes experienced doctors and legal experts who provide guidance, opinion and support on medico-legal issues faced by healthcare organisations.",
      },
      {
        q: "What matters can you assist with?",
        a: "Medical negligence cases, patient consent and rights, medical record documentation, compliance with medico-legal regulations, handling medical malpractice claims, and providing expert opinions for legal proceedings.",
      },
      {
        q: "How do you help minimise medico legal risk?",
        a: "Through medico-legal audits, staff training on legal matters, protocols and policies to ensure regulatory compliance, assistance with medical record management, and expert guidance on risk mitigation strategies.",
      },
      {
        q: "Can you help handle a dispute?",
        a: "Yes. We provide expert guidance, prepare case-specific strategies, facilitate negotiations and support legal proceedings where required. Our professionals can also provide expert testimony based on their medical and legal expertise.",
      },
      {
        q: "Do you advise individual professionals as well as organisations?",
        a: "Yes. Whether you are a doctor, nurse or other healthcare professional seeking advice, or an organisation requiring support with legal issues, our team can provide the necessary guidance.",
      },
    ],
  },
  {
    id: "hospital-recruitment",
    title: "Hospital Recruitment",
    items: [
      {
        q: "What recruitment services do you offer?",
        a: "We use our extensive network, industry knowledge and rigorous selection processes to identify and acquire the right talent. Our specialists conduct candidate assessments, screening, interviews and reference checks to ensure a good match.",
      },
      {
        q: "Which roles do you recruit for?",
        a: "Doctors, nurses, medical staff, administrative personnel, technicians, therapists, support staff and managerial positions across departments and specialties.",
      },
      {
        q: "How do you ensure candidate quality?",
        a: "We evaluate candidates on qualifications, experience, skills and cultural fit, with in-depth interviews, reference checks and skill assessments to confirm they meet the desired criteria.",
      },
      {
        q: "Do you recruit for temporary as well as permanent roles?",
        a: "Yes. Whether you need permanent staff members or temporary personnel to cover short-term needs, we can identify and select candidates who align with your requirements.",
      },
      {
        q: "Do you support onboarding?",
        a: "We can provide additional support and onboarding services where required, including orientation programmes and necessary training, to help new employees integrate smoothly into your operations.",
      },
    ],
  },
  {
    id: "hospital-empanelment",
    title: "Hospital Empanelment",
    items: [
      {
        q: "What is hospital empanelment, and how do you help?",
        a: "Empanelment is the process of getting hospitals enlisted with insurance companies and organisations to provide healthcare services to their members. We guide hospitals through the procedures, documentation requirements and liaison with insurers, ensuring compliance and successful empanelment.",
      },
      {
        q: "Which insurers and organisations can you help us join?",
        a: "Government health insurance schemes, private health insurance providers, corporate organisations with employee insurance coverage, and other healthcare organisations that require empanelled hospitals for network services.",
      },
      {
        q: "How long does empanelment take?",
        a: "It varies with the specific requirements of each insurer or organisation. We streamline the process with guidance, documentation support and coordination with the relevant parties, aiming to complete it as efficiently as possible.",
      },
      {
        q: "What are the benefits?",
        a: "Increased patient referrals, access to a wider patient base, greater revenue potential, enhanced credibility with patients and insurers, improved visibility in the market, and opportunities to collaborate with other providers.",
      },
      {
        q: "Do you provide support after empanelment?",
        a: "Yes. We assist with empanelment-related documentation, coordinate with insurance companies, resolve issues as they arise, and ensure smooth interactions and claims processing with empanelled insurers.",
      },
    ],
  },
  {
    id: "risk-financial-advisory",
    title: "Risk & Financial Advisory",
    items: [
      {
        q: "What does risk and financial advisory involve?",
        a: "Assessing potential risks, optimising financial strategies and providing expert guidance for sound financial decision-making. We help hospitals analyse risks, develop risk management plans, enhance financial performance, optimise revenue cycles and improve decision-making processes.",
      },
      {
        q: "How do you identify and manage financial risk?",
        a: "We conduct risk assessments, analyse revenue streams, evaluate financial processes, and develop strategies to mitigate risk, ensure regulatory compliance, enhance performance and improve overall financial stability.",
      },
      {
        q: "Do you provide financial analysis and forecasting?",
        a: "Yes. We use financial data, market trends and industry benchmarks to provide accurate analysis, identify areas for improvement, forecast performance and help you make informed decisions for sustainable growth.",
      },
      {
        q: "What financial advisory services do you offer?",
        a: "Revenue cycle management, financial planning and budgeting, financial risk assessment, cost analysis and reduction strategies, cash flow management, pricing analysis, forecasting, and assistance with financial negotiations and partnerships.",
      },
      {
        q: "Do you work with hospitals of all sizes?",
        a: "Yes. Risk and financial management matter for both small and large hospitals, and our services are tailored to the unique needs and challenges of organisations of any size.",
      },
    ],
  },
  {
    id: "about-medicon-group",
    title: "About Medicon Group",
    items: [
      {
        q: "What services does Medicon Group specialise in?",
        a: "TPA desk management, payment recovery, claim and debt management, corporate health management, health claim investigation, case management, audit and assurance, hospital performance transformation, NABH accreditation, hospital accreditation, hospital business development, medico-legal consultation, hospital recruitment, hospital empanelment, cashless mediclaim, and risk and financial advisory.",
      },
      {
        q: "Where does Medicon Group operate?",
        a: "We have a nationwide presence in India, with a focus on Uttar Pradesh, Delhi NCR, Maharashtra, Madhya Pradesh, Jharkhand, Bihar, West Bengal, Haryana and Punjab. We extend our services to locations across the country.",
      },
      {
        q: "How do I get in touch for more information?",
        a: "Call (011) 45038610 or email corpoffice@medicongroupindia.com. You can also reach our team through the details on our contact page.",
      },
    ],
  },
];
