// Form definitions for the page enquiry forms. Each form opens WhatsApp with the details filled in.
// To change a dropdown, edit its `options` list. To change the WhatsApp number, edit siteConfig.js.
import { SITE } from '../lib/siteConfig';

const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const name = (label = 'Full name') => ({
  name: 'name',
  label,
  placeholder: label,
  autoComplete: 'name',
  required: `${label} is required`,
});

const phone = (label = 'Phone / WhatsApp number (with country code)') => ({
  name: 'phone',
  label,
  type: 'tel',
  placeholder: '+971 …',
  autoComplete: 'tel',
  required: 'A phone number is required',
  pattern: PHONE_PATTERN,
  patternMessage: 'Enter a valid number, including the country code',
});

const email = (label = 'Email address') => ({
  name: 'email',
  label,
  type: 'email',
  placeholder: 'name@example.com',
  autoComplete: 'email',
  required: 'An email address is required',
  pattern: EMAIL_PATTERN,
  patternMessage: 'Enter a valid email address',
});

export const PRO_FORM = {
  id: 'pro-quote',
  whatsapp: SITE.uaeWhatsapp,
  greeting: 'Hello Al Mahasin LLC, I would like a quote for a PRO service in the UAE.',
  submitLabel: 'Submit to WhatsApp',
  fields: [
    name(),
    phone('Phone number (with country code)'),
    email(),
    {
      name: 'service',
      label: 'Required PRO service',
      placeholder: 'Select service category...',
      required: 'Please choose a service',
      options: [
        'Visa & Immigration (Work / Partner / Family / Golden)',
        'Company Formation & Trade License',
        'Emirates ID & Health Insurance',
        'Document Clearing & Attestation',
        'Labour & MOHRE Services',
        'Annual PRO AMC Contract',
      ],
    },
    { name: 'details', label: 'Details / requirements', placeholder: 'Tell us what you need', textarea: true },
  ],
};

export const HR_FORM = {
  id: 'hr-inquiry',
  whatsapp: SITE.indiaWhatsapp,
  greeting: 'Hello Al Mahasin LLC, I have a recruitment / HR requirement.',
  submitLabel: 'Submit to WhatsApp',
  fields: [
    name('Full name / company representative'),
    phone('Contact number'),
    email(),
    {
      name: 'service',
      label: 'HR service needed',
      placeholder: 'Select category...',
      required: 'Please choose a category',
      options: [
        'Recruitment & Staffing (Blue/White Collar)',
        'Overseas Candidate Sourcing (India Network)',
        'Monthly Payroll & WPS Compliance',
        'HR Advisory, Policies & Handbooks',
        'Candidate CV & Job Placement Support',
      ],
    },
    { name: 'details', label: 'Requirements / job roles', placeholder: 'Roles, numbers, timelines', textarea: true },
  ],
};

export const STUDY_FORM = {
  id: 'study-counselling',
  whatsapp: SITE.indiaWhatsapp,
  greeting: 'Hello Al Mahasin LLC, I would like to book a free study abroad counselling session.',
  submitLabel: 'Submit to WhatsApp',
  fields: [
    name('Student full name'),
    phone('WhatsApp / contact number'),
    email(),
    {
      name: 'destination',
      label: 'Preferred study destination',
      placeholder: 'Select destination...',
      required: 'Please choose a destination',
      options: [
        'United Kingdom (UK)',
        'Canada',
        'Australia',
        'United States (USA)',
        'Ireland',
        'Germany & Europe',
        'New Zealand',
        'United Arab Emirates (UAE)',
      ],
    },
    {
      name: 'details',
      label: 'Current academic level & intended course',
      placeholder: 'For example: B.Sc. final year, MSc Data Science',
      textarea: true,
    },
  ],
};

export const B2B_FORM = {
  id: 'b2b-proposal',
  whatsapp: SITE.uaeWhatsapp,
  greeting: 'Hello Al Mahasin LLC, we are interested in a B2B partnership.',
  submitLabel: 'Submit to WhatsApp',
  fields: [
    { name: 'name', label: 'Contact person', placeholder: 'Contact person', autoComplete: 'name', required: 'Contact person is required' },
    { name: 'company', label: 'Company name', placeholder: 'Company name', autoComplete: 'organization', required: 'Company name is required' },
    email('Work email'),
    phone('Phone / WhatsApp'),
    {
      name: 'service',
      label: 'Service required',
      placeholder: 'Select category...',
      required: 'Please choose a category',
      options: [
        'Corporate PRO Retainer',
        'Bulk Manpower & Staffing',
        'Payroll & WPS Outsourcing',
        'Business Setup Support',
        'Document Clearing & Attestation',
        'Employee Onboarding & Relocation',
        'Referral or White-Label Partnership',
        'Other B2B Requirement',
      ],
    },
    { name: 'volume', label: 'Estimated volume / team size', placeholder: 'For example: 25 hires, 40 employees' },
    { name: 'details', label: 'Requirements', placeholder: 'Describe your requirement', textarea: true },
  ],
};

// The Contact page form sends to the office the visitor picks.
const UAE_BRANCH = 'UAE Office (Dubai)';
const INDIA_BRANCH = 'India Office (Mumbai)';

export const CONTACT_FORM = {
  id: 'contact-message',
  whatsapp: SITE.uaeWhatsapp,
  routeBy: {
    field: 'branch',
    numbers: { [UAE_BRANCH]: SITE.uaeWhatsapp, [INDIA_BRANCH]: SITE.indiaWhatsapp },
  },
  greeting: 'Hello Al Mahasin LLC, I would like to make an enquiry.',
  submitLabel: 'Submit to WhatsApp',
  fields: [
    name('Your full name'),
    phone(),
    email(),
    {
      name: 'branch',
      label: 'Preferred branch / office',
      placeholder: 'Select office...',
      required: 'Please choose an office',
      options: [UAE_BRANCH, INDIA_BRANCH],
    },
    {
      name: 'service',
      label: 'Service of interest',
      placeholder: 'Select a service category...',
      required: 'Please choose a service',
      options: [
        'PRO Services - Visa & Immigration',
        'PRO Services - Company Formation & Licensing',
        'PRO Services - Attestation & Emirates ID',
        'HR Services - Recruitment & Staffing',
        'HR Services - Overseas Hiring via India',
        'HR Services - WPS Payroll & Compliance',
        'Study Abroad - University Admissions & Counselling',
        'Study Abroad - Student Visa Guidance',
        'General Consultation / Partnership',
      ],
    },
    { name: 'message', label: 'Your message / query details', placeholder: 'How can we help?', required: 'Please add a short message', textarea: true },
  ],
};
