import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import IntroSplit from '../components/page/IntroSplit';
import PillarGrid from '../components/page/PillarGrid';
import StepList from '../components/page/StepList';
import FaqAccordion from '../components/page/FaqAccordion';
import InquirySection from '../components/page/InquirySection';
import CtaBand from '../components/page/CtaBand';
import ChipGroup from '../components/page/ChipGroup';
import LinkButton from '../components/ui/LinkButton';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { DESTINATIONS, STUDY_CHECKLISTS, STUDY_FAQS, STUDY_LEVELS, STUDY_MODULES, STUDY_STEPS } from '../data/study';
import { STUDY_FORM } from '../data/forms';
import { studyAbroadHero } from '../assets';
import { SITE, waLink } from '../lib/siteConfig';

export default function StudyAbroadPage() {
  usePageMeta(
    'Study Abroad Consultancy | Overseas Education | Al Mahasin LLC',
    'Al Mahasin Overseas Education Consultancy: 7-Step Study Abroad Journey, University Admissions, Student Visas, Scholarships & Destinations in UK, Canada, USA, Australia, Europe & UAE.'
  );

  return (
    <main>
      <PageHero
        eyebrow="Overseas education consultancy"
        title="Study Abroad With Al Mahasin"
        subtitle="Complete guidance from course selection to admissions, student visa filing and arrival abroad."
      />

      <IntroSplit
        eyebrow="Global academic pathways"
        title="Unlock World-Class Education with Accurate Guidance"
        paragraphs={[
          'Studying abroad is an investment in your future. At **Al Mahasin LLC**, we take the anxiety out of the application journey through personalized profile assessments, unbiased university shortlisting, and meticulous visa documentation.',
          "Whether you are pursuing a Foundation, Bachelor's, Master's, MBA, or Doctoral programme, our education counsellors in the UAE and India walk with you at every stage — from writing winning SOPs and finding scholarships, to visa interview coaching and finding your first student accommodation abroad.",
        ]}
        image={studyAbroadHero}
        imageAlt="Top global universities"
        caption="Top global universities: UK • Canada • USA • Australia • Ireland • Europe • UAE"
        actions={
          <>
            <LinkButton to="#process">See the 7-step process</LinkButton>
            <LinkButton
              href={waLink(SITE.indiaWhatsapp, 'Hello Al Mahasin, I would like to book a Free Study Abroad Counselling Session.')}
              variant="secondary"
            >
              Free counselling on WhatsApp
            </LinkButton>
          </>
        }
      />

      <Section id="destinations" tone="muted">
        <SectionHeader eyebrow="Global destinations" title="Popular study destinations." />
        <div className="mx-auto mt-12 max-w-3xl space-y-10 text-center lg:mt-14">
          <ChipGroup chips={DESTINATIONS} centered />
          <div>
            <h3 className="mb-4 text-lg font-semibold text-navy-900">All study levels covered</h3>
            <ChipGroup chips={STUDY_LEVELS} tone="gold" centered />
          </div>
        </div>
      </Section>

      <PillarGrid
        id="modules"
        tone="white"
        eyebrow="End-to-end guidance"
        title="Our six education service modules."
        description="Comprehensive support at every phase of your overseas academic adventure."
        pillars={STUDY_MODULES}
      />

      <PillarGrid
        id="checklist"
        tone="muted"
        columns={2}
        eyebrow="Essential prerequisites"
        title="Documents checklist & key intakes."
        description="Key application documentation, major academic intakes, and visa processing timelines."
        pillars={STUDY_CHECKLISTS}
      />

      <StepList
        id="process"
        eyebrow="Step by step with Al Mahasin"
        title="Your 7-step study abroad journey."
        description="Our structured road map from initial counselling in UAE or India to arriving on campus abroad."
        steps={STUDY_STEPS}
      />

      <FaqAccordion
        id="faq"
        title="Frequently asked questions on study abroad."
        description="Everything you need to know about international admissions, scholarships, work rights, and visas."
        items={STUDY_FAQS}
      />

      <InquirySection
        id="counselling"
        tone="white"
        eyebrow="Free assessment"
        title="Book your free study abroad counselling."
        description="Get matched with suitable universities, scholarships, and visa eligibility."
        config={STUDY_FORM}
      />

      <CtaBand
        title="Ready to start your study abroad journey?"
        description="Talk directly with our education counsellors in Dubai or Mumbai today."
        details={`India office: ${SITE.whatsapp} (WhatsApp) • UAE office: ${SITE.phone} • ${SITE.email}`}
      >
        <LinkButton href={SITE.whatsappHref} variant="gold" size="lg">
          Chat on WhatsApp
        </LinkButton>
        <LinkButton to="/contact" variant="ghost" size="lg">
          Contact offices
        </LinkButton>
      </CtaBand>
    </main>
  );
}
