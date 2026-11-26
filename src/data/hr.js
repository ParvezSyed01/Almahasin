// Content for /hr-services
import { BookOpen, ChartColumn, Plane, Star, Users } from 'lucide-react';

export const HR_PILLARS = [
  {
    id: 'recruitment',
    icon: Users,
    title: 'Recruitment & Staffing',
    items: [
      'Permanent and contract recruitment',
      'Blue-collar and white-collar hiring',
      'Bulk and project-based hiring campaigns',
      'Executive and professional search',
      'CV screening, interviews and technical trade tests',
      'Offer letters and joining formalities',
      'Temporary staffing and manpower supply',
    ],
  },
  {
    id: 'mobilisation',
    icon: Plane,
    title: 'Overseas Hiring & Mobilisation',
    items: [
      'Candidate sourcing through our extensive India network',
      'Employer demand and job-order handling',
      'Visa processing for selected candidates',
      'Medical, attestation and travel arrangement',
      'Airport reception and joining support in UAE',
      'Replacement support as per contractual agreement',
    ],
  },
  {
    id: 'payroll',
    icon: ChartColumn,
    title: 'Payroll & Compliance',
    items: [
      'Monthly payroll processing and itemized payslips',
      'Wage Protection System (WPS) salary file preparation (SIF)',
      'Leave, attendance and overtime record tracking',
      'End-of-service benefits (gratuity) calculation',
      'Labour law compliance & MOHRE regulation guidance',
      'Employment contract drafting and renewals',
      'Emiratisation guidance and quota fulfillment',
    ],
  },
  {
    id: 'advisory',
    icon: BookOpen,
    title: 'HR Advisory & Training',
    items: [
      'HR policies and employee handbook creation',
      'Job descriptions and organisation structure design',
      'Performance appraisal and KPI systems',
      'Employee onboarding and offboarding procedures',
      'Training and professional development programmes',
      'Employee relations and workplace grievance handling',
      'Comprehensive HR audit and process improvement',
    ],
  },
  {
    id: 'candidates',
    icon: Star,
    title: 'Dedicated Services for Job Candidates',
    items: [
      'Professional CV writing and ATS profile building',
      'Interview preparation, mock sessions and etiquette guidance',
      'Active job placement support across the UAE and abroad',
      'Visa and documentation help after final selection',
      'Transparent guidance on worker rights, contracts & joining',
      'Safe, accredited overseas deployment pathways',
    ],
  },
];

export const HR_STEPS = [
  {
    title: 'Employer Demand & Job Spec Finalisation',
    text: 'We register your job order, understand trade specializations, salary bands, and project schedules.',
  },
  {
    title: 'India Network Sourcing & Practical Trade Tests',
    text: 'Our Mumbai office screens candidates, verifies credentials, and conducts rigorous hands-on skill evaluations.',
  },
  {
    title: 'Medical Fitness & UAE Visa Stamping',
    text: 'Approved candidates undergo GCC medicals, certificate attestation, and entry permit processing under UAE sponsorship.',
  },
  {
    title: 'Departure, Airport Reception & Onboarding',
    text: 'We organize tickets, welcome your new team at Dubai airports, and coordinate their prompt joining and Emirates ID processing.',
  },
];

export const HR_FAQS = [
  {
    q: 'How do you source and verify candidates from India for UAE employers?',
    a: [
      'Through our established India office (**Hire Bay & Education Pvt. Ltd., Mumbai**), we conduct thorough initial screenings, technical trade tests (for skilled technicians, welders, electricians, operators, etc.), and in-depth face-to-face or video interviews.',
      'We verify past employment records, educational credentials, and police clearances before presenting a curated shortlist to the employer.',
    ],
  },
  {
    q: 'What is the Wage Protection System (WPS) and how do you ensure compliance?',
    a: [
      'WPS is a mandatory electronic salary transfer system mandated by the Ministry of Human Resources & Emiratisation (MOHRE) and the UAE Central Bank. Companies failing to pay salaries via WPS within required deadlines face heavy fines and establishment file blocks.',
      'Our payroll team generates compliant Salary Information Files (.SIF) every month, accounts for leaves/overtime, and reconciles records to ensure 100% compliance score.',
    ],
  },
  {
    q: 'How long does the overseas mobilization process take from India to UAE?',
    a: [
      'Once candidate selection is confirmed by the employer, the mobilization process typically takes **15 to 25 working days**. This period covers GAMCA medical fitness checks, degree/certificate attestations at MOFA and UAE embassies, electronic work permit issuance, and flight scheduling.',
    ],
  },
  {
    q: 'What replacement guarantee is provided for hired staff?',
    a: [
      'Under our standard recruitment agreement, we provide a **90-day probationary replacement guarantee**. If a deployed candidate is found medically unfit during the UAE residency medical, or fails to meet reasonable performance expectations within the probation period, we provide a qualified replacement candidate at no additional sourcing charge.',
    ],
  },
  {
    q: 'Can you assist candidates with CV building and job placement in the UAE?',
    a: [
      'Yes. Our Candidate Services division offers professional CV re-writing tailored to UAE employer expectations, LinkedIn optimization, interview coaching, and direct profile matching with current vacancies across our employer partner network.',
    ],
  },
];
