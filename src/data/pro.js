// Content for /pro-services
import { Briefcase, Building2, FileCheck2, IdCard, ClipboardList } from 'lucide-react';

export const PRO_PILLARS = [
  {
    id: 'visa',
    icon: IdCard,
    title: 'Visa & Immigration',
    items: [
      'Employment visa: new, renewal and cancellation',
      'Investor and partner visa processing',
      'Family / dependent visa and renewals',
      'Entry permit, change of status and visa stamping',
      'Medical fitness test and biometrics arrangement',
      'Visa cancellation and fine clearance',
      'Golden Visa application guidance (10-Year Residency)',
      'Visit visa extensions and status adjustment',
    ],
  },
  {
    id: 'formation',
    icon: Building2,
    title: 'Company Formation & Licensing',
    items: [
      'Mainland, free zone and offshore set-up guidance',
      'Trade licence: issue, renewal and cancellation',
      'Trade name reservation and initial approval',
      'Activity addition, amendments and branch registration',
      'Partner / manager / shareholder changes',
      'Memorandum of Association (MOA) arrangement',
      'Ejari and tenancy contract registration',
      'Chamber of Commerce membership',
      'Company liquidation and closure',
    ],
  },
  {
    id: 'emirates-id',
    icon: IdCard,
    title: 'Emirates ID & Insurance',
    items: [
      'New Emirates ID application and renewal',
      'Emirates ID replacement and data amendments',
      'Health insurance for employees and families',
      'Insurance renewals and policy changes',
    ],
  },
  {
    id: 'attestation',
    icon: FileCheck2,
    title: 'Documents & Attestation',
    items: [
      'Document clearing and typing services',
      'Certificate attestation: MOFA and embassies',
      'Legal translation arrangement (Arabic, English, etc.)',
      'Power of attorney (POA) arrangement',
      'Birth, marriage and degree certificate attestation',
    ],
  },
  {
    id: 'labour',
    icon: ClipboardList,
    title: 'Labour & MOHRE Services',
    items: [
      'Establishment card: issue, renewal, amendments',
      'Labour card and work permit processing',
      'Labour contract preparation and registration',
      'Wage Protection System (WPS) registration & compliance',
      'Quota and manpower approvals',
      'Labour complaints and grievance support',
      'Absconding and end-of-service case guidance',
    ],
  },
  {
    id: 'business-support',
    icon: Briefcase,
    title: 'Business Support',
    items: [
      'Corporate bank account opening assistance',
      'VAT and Corporate Tax registration support',
      'Business correspondence and approvals follow-up',
      'Annual contract (AMC) PRO packages for companies',
    ],
  },
];

export const PRO_STEPS = [
  {
    title: 'Initial Consultation & Document Audit',
    text: 'We review your company structure, license requirements, or visa criteria, ensuring all paperwork complies with current UAE federal regulations.',
  },
  {
    title: 'Legal Typing & Department Submission',
    text: 'Our certified typists prepare accurate electronic applications on ICP, GDRFA, MOHRE, and DED portals with immediate fee clearance.',
  },
  {
    title: 'Biometrics & VIP Medical Coordination',
    text: 'We schedule and escort your team or family members for prompt VIP medical fitness tests and biometric fingerprinting without hassle.',
  },
  {
    title: 'Residency Stamping & Emirates ID Delivery',
    text: 'Upon final government approval, digital residency permits and physical Emirates ID cards are dispatched directly to your desk.',
  },
];

export const PRO_FAQS = [
  {
    q: 'How long does a UAE employment or investor visa take to process?',
    a: [
      'Typically, a standard UAE employment visa or partner/investor visa takes between **4 to 7 working days** once all prerequisite steps (entry permit, medical fitness test, and biometrics at ICP) are completed. Golden Visas (10-year residency) typically take **10 to 14 working days** depending on category nomination and verification.',
      'Al Mahasin provides VIP medical accompaniment and expedited typing to avoid unnecessary hold-ups.',
    ],
  },
  {
    q: 'What is the difference between Mainland and Free Zone company formation?',
    a: [
      '**Mainland Company (DED):** Permits you to conduct business directly in the UAE local market as well as globally, and tender for government contracts. Under updated commercial laws, 100% foreign ownership is allowed for most commercial and industrial activities.',
      '**Free Zone Company:** Offers 100% foreign ownership, 0% corporate tax benefits for qualifying income, and streamlined initial set-up, but trading inside the UAE local mainland requires working through a local distributor or mainland branch.',
    ],
  },
  {
    q: 'What are the requirements for the UAE 10-Year Golden Visa?',
    a: [
      'The UAE Golden Visa is granted to several categories, including:',
      {
        list: [
          '**Real Estate Investors:** Property purchase valued at AED 2 Million or more.',
          "**Skilled Professionals:** Bachelor's degree, valid UAE employment contract, and minimum monthly salary of AED 30,000.",
          '**Entrepreneurs & Startups:** Project valuation exceeding AED 500,000 or Ministry of Economy endorsement.',
        ],
      },
      'Al Mahasin conducts an initial eligibility assessment and manages the entire nomination file.',
    ],
  },
  {
    q: 'Can you help clear fines and expired visa overstays?',
    a: [
      'Yes. If you or your employees have accrued fines due to expired residency or visit visas, our PRO team coordinates directly with GDRFA and the Federal Authority for Identity & Citizenship (ICP) to submit fine reduction requests, adjust legal status, or process exit clearances without blacklisting whenever legally permissible.',
    ],
  },
  {
    q: 'What is included in an Annual PRO Contract (AMC)?',
    a: [
      'Our Annual PRO Contract (AMC) is tailored for SMEs and corporations seeking hassle-free operations. A dedicated case handler manages all your company transactions: visa quotas, employee work permits and renewals, MOHRE & WPS compliance, trade license renewals, Ejari registration, and legal document attestation under a predictable, flat monthly or annual fee.',
    ],
  },
];

