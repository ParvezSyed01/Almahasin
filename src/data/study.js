// Content for /study-abroad
import { Compass, Pencil, BookOpen, Wallet, Plane, House, GraduationCap, CalendarDays } from 'lucide-react';

export const DESTINATIONS = [
  'United Kingdom',
  'Canada',
  'Australia',
  'United States',
  'Ireland',
  'Germany & Europe',
  'New Zealand',
  'UAE',
];

export const STUDY_LEVELS = ['Foundation', 'Diploma', "Bachelor's", "Master's", 'MBA', 'PhD / Doctorate', 'Professional Courses'];

export const STUDY_MODULES = [
  {
    id: 'counselling',
    icon: Compass,
    title: 'Counselling & Course Selection',
    items: [
      'Career counselling and comprehensive profile evaluation',
      'Course and specialization selection based on market trends',
      'University and college shortlisting (Tier 1 & accredited)',
      'Country comparison: tuition cost, post-study work & lifestyle',
      "Guidance for Foundation, Diploma, Bachelor's, Master's, MBA and PhD",
    ],
  },
  {
    id: 'admission',
    icon: Pencil,
    title: 'Admission Support',
    items: [
      'Application form filling, formatting and error-free submission',
      'Statement of Purpose (SOP) drafting and editing guidance',
      'Letters of Recommendation (LOR) guidance from professors/employers',
      'Academic CV, scholarship essays and portfolio preparation',
      'Offer letter follow-up, conditional clearances and acceptance',
      'Rigorous document checking and apostille/verification',
    ],
  },
  {
    id: 'tests',
    icon: BookOpen,
    title: 'Test Preparation Guidance',
    items: [
      'IELTS, TOEFL and PTE Academic guidance and score benchmarks',
      'GRE, GMAT and SAT diagnostic test guidance',
      'Test registration, exam voucher and date planning',
      'English language waiver options (MOI evaluation)',
    ],
  },
  {
    id: 'finance',
    icon: Wallet,
    title: 'Finance & Scholarships',
    items: [
      'Tuition fees and international living cost planning',
      'University merit scholarships and fee-waiver application guidance',
      'Nationalized & private education loan assistance with partner banks',
      'Proof of funds, sponsor affidavits and financial document guidance',
      'Foreign currency exchange (Forex) and international fee payment support',
    ],
  },
  {
    id: 'visa',
    icon: Plane,
    title: 'Student Visa & Pre-Departure',
    items: [
      'Comprehensive student visa file preparation and electronic filing',
      'Embassy & High Commission visa interview preparation (mock sessions)',
      'Panel physician medical test, biometrics and insurance guidance',
      'Safe student accommodation booking and discounted flight tickets',
      'Pre-departure briefing: packing, currency, sim card & travel checklist',
    ],
  },
  {
    id: 'arrival',
    icon: House,
    title: 'After You Arrive Support',
    items: [
      'International airport pickup and initial settling-in guidance',
      'Part-time student work rules (20 hrs/week) and post-study work visas (PSW)',
      'Course change and internal transfer guidance if needed',
      'Visa extension, BRP collection and local police registration advice',
      'Ongoing help, emergency support and updates for parents back home',
    ],
  },
];

export const STUDY_CHECKLISTS = [
  {
    id: 'documents',
    icon: GraduationCap,
    title: 'Documents Checklist',
    items: [
      'Valid original passport (with at least 6 months validity)',
      'Academic transcripts and graduation certificates',
      'IELTS / TOEFL / PTE score card (if required)',
      'Statement of Purpose (SOP), LORs and updated CV',
      'Proof of funds / sponsor bank statements & affidavits',
      'Recent passport-size photographs (country specs)',
      "Work experience letters (mandatory for MBA / Master's)",
      'Medical clearance and international health insurance',
    ],
  },
  {
    id: 'intakes',
    icon: CalendarDays,
    title: 'Intakes & Timeline',
    items: [
      '**Main Intakes:** January / February, May / June, and September / October intakes depending on country.',
      '**Early Preparation:** Start preparing 8 to 12 months before your target intake date.',
      '**Scholarship Maximization:** Apply early to secure generous university scholarships and tuition fee-waivers.',
      '**Visa Processing Timelines:** Student visa lead times vary between 3 to 8 weeks depending on country and season.',
    ],
  },
];

export const STUDY_STEPS = [
  { title: 'Free Academic & Career Counselling', text: 'Understand your career aspirations, academic history, family budget, and preferred countries.' },
  { title: 'Profile Evaluation & University Shortlisting', text: 'Match your profile with suitable universities, colleges, specific degree programs, and targeted intakes.' },
  { title: 'Documents, Tests & SOP Preparation', text: 'Prepare transcripts, IELTS/PTE/TOEFL scores, personalized Statement of Purpose (SOP), LORs, and academic CV.' },
  { title: 'University Application & Offer Tracking', text: 'Submit formal applications across multiple shortlisted universities and diligently track each university response.' },
  { title: 'Offer Acceptance, Scholarships & Funds', text: 'Accept the best unconditional offer letter, pay initial seat deposits, and arrange required education loans and proof of funds.' },
  { title: 'Student Visa Filing & Mock Interviews', text: 'File the student visa application with complete financial affidavits, CAS/I-20/COE documents, and undergo mock interview drills.' },
  { title: 'Pre-Departure Briefing, Fly & Settle', text: 'Pre-departure orientation, international flight booking, student accommodation check-in, and settling-in support.' },
];

export const STUDY_FAQS = [
  {
    q: 'When should I begin my study abroad application process?',
    a: [
      'We advise students to begin preparation **8 to 12 months in advance** of their desired intake. Key academic intakes globally occur in September/October (Fall) and January/February (Spring). Starting early ensures maximum time to prepare for language tests (IELTS/TOEFL/PTE), refine Statements of Purpose (SOP), secure letters of recommendation, and meet early scholarship deadlines.',
    ],
  },
  {
    q: 'Do you assist with scholarships and education loans?',
    a: [
      'Yes, absolutely. Our counsellors identify tuition fee-waivers and university merit scholarships that match your academic score profile. Furthermore, we guide families through educational loan applications with authorized nationalized and private banking partners in India and UAE to secure the necessary Proof of Funds (POF).',
    ],
  },
  {
    q: 'What is your success rate with student visa applications?',
    a: [
      'Al Mahasin maintains an exceptional student visa success rate exceeding **98%**. We conduct rigorous pre-filing document audits, verify financial affidavits, and run thorough mock interview sessions replicating official embassy questions for UK, Canada, USA, and Australia.',
    ],
  },
  {
    q: 'Can I work part-time while studying abroad?',
    a: [
      'Yes. In the majority of top destinations including the United Kingdom, Canada, Australia, Ireland, and Germany, international students on a valid student visa are legally permitted to work **up to 20 hours per week** during active academic semesters, and full-time (40 hours/week) during official university semester vacations.',
    ],
  },
  {
    q: 'What post-study work visa (PSW) opportunities exist after graduation?',
    a: [
      'Most popular study destinations offer attractive post-study work routes:',
      {
        list: [
          '**United Kingdom:** 2-year Graduate Route visa (3 years for PhD).',
          '**Canada:** Post-Graduation Work Permit (PGWP) for up to 3 years.',
          '**Australia:** 2 to 4-year Temporary Graduate Visa (subclass 485).',
          '**Germany & Europe:** 18-month job-seeking residency permit.',
        ],
      },
      'We provide full briefing on transition routes into employment and permanent residency pathways.',
    ],
  },
];
