import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import IntroSplit from '../components/page/IntroSplit';
import PillarGrid from '../components/page/PillarGrid';
import StepList from '../components/page/StepList';
import FaqAccordion from '../components/page/FaqAccordion';
import InquirySection from '../components/page/InquirySection';
import CtaBand from '../components/page/CtaBand';
import LinkButton from '../components/ui/LinkButton';
import { HR_FAQS, HR_PILLARS, HR_STEPS } from '../data/hr';
import { HR_FORM } from '../data/forms';
import { serviceStaffing } from '../assets';
import { SITE, waLink } from '../lib/siteConfig';

export default function HrServices() {
  usePageMeta(
    'HR & Manpower Services | Recruitment & Compliance | Al Mahasin LLC',
    'Strategic HR Solutions across UAE & India: Blue/White Collar Recruitment, India Sourcing & Mobilisation, WPS Payroll, UAE Labour Compliance & Candidate Services.'
  );

  return (
    <main>
      <PageHero
        eyebrow="People, payroll & compliance"
        title="HR & Manpower Solutions"
        subtitle="Recruitment, overseas mobilisation, payroll compliance and candidate empowerment across UAE & India."
      />

      <IntroSplit
        eyebrow="Strategic human capital"
        title="Powering Businesses with Vetted Manpower"
        paragraphs={[
          'Whether you require skilled professionals, executive leadership, or large-scale technical manpower, **Al Mahasin LLC** bridges top talent from India with progressive enterprises in the UAE.',
          'We operate end-to-end: handling job demand specifications, trade tests, medical fitness, visa clearances, flight arrangements, and arrival reception in the UAE. Beyond recruitment, our HR specialists manage your ongoing WPS payroll files, gratuity calculations, and full compliance with UAE Labour Law.',
        ]}
        image={serviceStaffing}
        imageAlt="Corporate recruitment and manpower"
        caption="Cross-border talent network: verified sourcing from India, direct placement in UAE"
        actions={
          <>
            <LinkButton to="#catalog">Explore HR solutions</LinkButton>
            <LinkButton
              href={waLink(SITE.indiaWhatsapp, 'Hello Al Mahasin, we have an urgent recruitment/manpower requirement.')}
              variant="secondary"
            >
              India talent desk
            </LinkButton>
          </>
        }
      />

      <PillarGrid
        id="catalog"
        eyebrow="360-degree HR matrix"
        title="Our specialized HR service pillars."
        description="From executive headhunting to overseas deployment and candidate career building."
        pillars={HR_PILLARS}
      />

      <StepList
        id="process"
        eyebrow="Seamless deployment"
        title="The overseas mobilisation flowchart."
        description="How Al Mahasin sources, screens, and deploys high-caliber workforce from India to UAE."
        steps={HR_STEPS}
      />

      <FaqAccordion
        id="faq"
        title="Frequently asked questions on HR & recruitment."
        description="Key details regarding overseas talent sourcing, WPS payroll compliance, and candidate deployment."
        items={HR_FAQS}
      />

      <InquirySection
        id="inquiry"
        tone="white"
        eyebrow="Talent & compliance desk"
        title="Submit an HR or hiring inquiry."
        description="Connect with our recruitment specialists in Mumbai or our compliance advisors in Dubai."
        config={HR_FORM}
      />

      <CtaBand
        title="Looking to hire top talent or manage UAE payroll?"
        description="Our team across Mumbai and Dubai is ready to support your business expansion."
        details={`UAE: ${SITE.phone} • India: ${SITE.whatsapp} • ${SITE.email}`}
      >
        <LinkButton href={SITE.phoneHref} variant="gold" size="lg">
          Call UAE Office
        </LinkButton>
        <LinkButton href={SITE.whatsappHref} variant="ghost" size="lg">
          WhatsApp India desk
        </LinkButton>
      </CtaBand>
    </main>
  );
}
