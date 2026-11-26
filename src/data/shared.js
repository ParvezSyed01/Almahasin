// Content used on more than one page (Home and About).
import { GraduationCap, Landmark, Users2, Scale, Search, Target, Zap, Lock, HeartHandshake } from 'lucide-react';

export const DIVISIONS = [
  {
    key: 'pro',
    icon: Landmark,
    tag: 'UAE Government & Business',
    title: 'PRO Services',
    to: '/pro-services',
    linkText: 'Explore PRO Services',
    home: {
      desc: 'Complete UAE Government & Business support covering trade licences, visas, Emirates ID, MOHRE, and document attestation.',
      items: [
        'Visa & Immigration (Work, Investor, Golden & Family)',
        'Mainland, Freezone & Offshore Company Formation',
        'Emirates ID & Health Insurance Renewals',
        'Labour & MOHRE Quota, WPS & Contracts',
        'MOFA & Embassy Certificate Attestation',
      ],
    },
    about: {
      desc: 'Visas, Emirates ID, labour card, trade licence, attestation and every government transaction in the UAE.',
      items: [
        'Complete mainland, freezone & offshore licensing',
        'Investor, employment, family & 10-year Golden Visas',
        'MOHRE, labour cards & WPS salary compliance',
        'MOFA, embassy & legal document attestation',
      ],
    },
  },
  {
    key: 'hr',
    icon: Users2,
    tag: 'Cross-Border Manpower',
    title: 'HR Services',
    to: '/hr-services',
    linkText: 'Explore HR Solutions',
    home: {
      desc: 'People, payroll, and compliance solutions connecting employers with vetted talent across UAE and India network.',
      items: [
        'Permanent, Contract & Bulk Manpower Recruitment',
        'Overseas Candidate Sourcing via India Network',
        'WPS Salary File Preparation & Gratuity Calculation',
        'Labour Law Compliance & Emiratisation Guidance',
        'Candidate CV Writing & Interview Placement Support',
      ],
    },
    about: {
      desc: 'Recruitment, manpower supply, payroll, compliance and HR advisory for employers and candidates.',
      items: [
        'Blue-collar & white-collar permanent recruitment',
        'Direct overseas mobilization through India network',
        'Monthly payroll processing & end-of-service gratuity',
        'Full compliance with UAE Federal Labour Laws',
      ],
    },
  },
  {
    key: 'study',
    icon: GraduationCap,
    tag: 'Overseas Education',
    title: 'Study Abroad',
    to: '/study-abroad',
    linkText: 'Explore Study Abroad',
    home: {
      desc: 'Complete overseas education consultancy from career counselling and university admission to student visas and arrival.',
      items: [
        'Free Profile Evaluation & University Shortlisting',
        'SOP, LOR Guidance & Application Processing',
        'IELTS, TOEFL, PTE & Test Prep Guidance',
        'Education Loan, Scholarships & Proof of Funds',
        'Student Visa Filing & Pre-Departure Briefing',
      ],
    },
    about: {
      desc: 'Complete guidance from choosing a course and country to admission, visa and arrival abroad.',
      items: [
        'Top universities across UK, Canada, USA, Europe & UAE',
        '98%+ student visa approval track record',
        'Merit scholarships, SOP guidance & loan support',
        'Pre-departure orientation & foreign airport pickup',
      ],
    },
  },
];

export const WHY_CHOOSE = [
  {
    title: 'One-stop PRO, HR and education solutions',
    text: 'All government, hiring, and study abroad procedures handled under one roof.',
  },
  {
    title: 'Experienced in UAE and Indian procedures',
    text: 'In-depth knowledge of MOHRE, GDRFA, DED, MOFA, and Indian consulates.',
  },
  {
    title: 'Clear fees and timelines, no hidden surprises',
    text: 'Upfront quotation with itemized official fees and crystal-clear milestones.',
  },
  {
    title: 'A dedicated case handler for every client',
    text: 'A single point of contact who knows your case inside and out.',
  },
  {
    title: 'Regular updates until your work is done',
    text: 'Real-time WhatsApp and email tracking of applications and stamping.',
  },
  {
    title: 'Strict confidentiality of your documents',
    text: 'Secure, compliant handling of passports, trade licences, and sensitive records.',
  },
  {
    title: 'Multilingual support in English, Hindi and Urdu',
    text: 'Clear communication in the language you are most comfortable with.',
  },
  {
    title: 'Offices and partners in both UAE and India',
    text: 'Physical ground support in Dubai and Mumbai for seamless cross-border coordination.',
  },
];

export const CORE_VALUES = [
  { icon: Scale, title: 'Integrity', text: 'Uncompromising honesty in all advice and pricing.' },
  { icon: Search, title: 'Transparency', text: 'Open communication and clear fee structures.' },
  { icon: Target, title: 'Accuracy', text: 'Error-free government typing & submission.' },
  { icon: Zap, title: 'Speed', text: 'Rapid turnarounds and expedited follow-ups.' },
  { icon: Lock, title: 'Confidentiality', text: 'Utmost privacy for all client data and files.' },
  { icon: HeartHandshake, title: 'Client Care', text: 'Dedicated personal attention from start to finish.' },
];
