import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import InquirySection from '../components/page/InquirySection';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Reveal from '../components/ui/Reveal';
import { CONTACT_FORM } from '../data/forms';
import { SITE, waLink } from '../lib/siteConfig';

const UAE_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2860825220677!2d55.2929729!3d25.2576395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f433f4a9bbf6f%3A0x67db2362095f7457!2sSharaf%20DG%20Metro%20Station!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae';
const INDIA_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120615.86790203597!2d72.8258385!3d19.0825223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

const OFFICES = [
  {
    key: 'uae',
    badge: 'UAE head office',
    title: 'Dubai, United Arab Emirates',
    mapTitle: 'Map of the UAE office near Sharaf DG Metro, Dubai',
    mapSrc: UAE_MAP,
    rows: [
      { icon: MapPin, label: 'Physical address', text: 'Jambo Building 3/310, Sharaf DG Metro Exit 2, Dubai, United Arab Emirates' },
      { icon: Phone, label: 'Phone', text: SITE.phone, href: SITE.phoneHref },
      { icon: MessageCircle, label: 'WhatsApp desk', text: `Chat ${SITE.secondaryPhone}`, href: waLink(SITE.uaeWhatsapp) },
    ],
  },
  {
    key: 'india',
    badge: 'India operations hub',
    title: 'Mumbai, India',
    mapTitle: 'Map of Mumbai, Maharashtra',
    mapSrc: INDIA_MAP,
    rows: [
      { icon: MapPin, label: 'Company & location', text: 'Hire Bay & Education Pvt. Limited, Mumbai, Maharashtra, India' },
      {
        icon: MessageCircle,
        label: 'WhatsApp & phone',
        text: `${SITE.whatsapp} (WhatsApp)`,
        href: waLink(SITE.indiaWhatsapp, 'Hello Al Mahasin India Desk, I would like to inquire about services.'),
      },
    ],
  },
];

const SHARED_ROWS = [
  { icon: Mail, label: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Globe, label: 'Official website', text: SITE.websiteLabel, href: SITE.website },
];

export default function Contact() {
  usePageMeta(
    'Contact Us | UAE & India Offices | Al Mahasin LLC',
    'Contact Al Mahasin LLC in Dubai (UAE) and Mumbai (India). Office addresses, WhatsApp direct links, phone numbers and an enquiry form.'
  );

  return (
    <main>
      <PageHero
        eyebrow="Global connectivity"
        title="Contact Al Mahasin LLC"
        subtitle="Let’s build your future together. Study abroad, PRO services or HR solutions: one call is all it takes."
      />

      <Section id="offices">
        <SectionHeader
          eyebrow="Physical offices"
          title="Our locations in UAE & India."
          description="Walk into our offices or schedule a direct video consultation with our senior case handlers."
        />

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-2">
          {OFFICES.map((office, index) => (
            <Reveal key={office.key} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-700">
                    {office.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-navy-900">{office.title}</h3>
                  <ul className="mt-6 space-y-4">
                    {[...office.rows, ...SHARED_ROWS].map((row) => {
                      const Icon = row.icon;
                      return (
                        <li key={`${row.label}-${row.text}`} className="flex gap-3">
                          <Icon size={20} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
                          <div className="min-w-0 text-sm">
                            <p className="font-semibold text-navy-900">{row.label}</p>
                            {row.href ? (
                              <a
                                href={row.href}
                                {...(row.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="break-words text-slate-600 underline-offset-2 hover:text-navy-900 hover:underline"
                              >
                                {row.text}
                              </a>
                            ) : (
                              <p className="text-slate-600">{row.text}</p>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <iframe
                  title={office.mapTitle}
                  src={office.mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-auto h-64 w-full border-0"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <InquirySection
        id="consultation"
        eyebrow="Direct inquiry"
        title="Send us a message."
        description="Fill in your requirements below and our case handler will get back to you."
        config={CONTACT_FORM}
      />
    </main>
  );
}
