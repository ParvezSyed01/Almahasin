import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import IntroSplit from '../components/page/IntroSplit';
import PillarGrid from '../components/page/PillarGrid';
import FeatureCards from '../components/page/FeatureCards';
import StepList from '../components/page/StepList';
import ChipGroup from '../components/page/ChipGroup';
import FaqAccordion from '../components/page/FaqAccordion';
import InquirySection from '../components/page/InquirySection';
import CtaBand from '../components/page/CtaBand';
import LinkButton from '../components/ui/LinkButton';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { B2B_FAQS, B2B_INDUSTRIES, B2B_INTRO, B2B_MODELS, B2B_POINTS, B2B_SOLUTIONS, B2B_STEPS } from '../data/b2b';
import { B2B_FORM } from '../data/forms';
import { aboutDetail } from '../assets';
import { SITE, waLink } from '../lib/siteConfig';

export default function B2B() {
  usePageMeta(
    'B2B Partnerships & Corporate Solutions | Al Mahasin LLC',
    'Al Mahasin LLC is open for B2B partnerships across UAE & India: corporate PRO retainers, bulk manpower, WPS payroll outsourcing, business setup support and white-label delivery for agencies.'
  );

  const wa = waLink(SITE.uaeWhatsapp, 'Hello Al Mahasin, we are interested in a B2B partnership.');

  return (
    <main>
      <PageHero
        eyebrow="Open for B2B partnerships"
        title="B2B & Corporate Solutions"
        subtitle="Volume PRO, manpower, payroll and business support for companies, agencies and institutions across the UAE & India."
      />

      <IntroSplit
        eyebrow="Partner with Al Mahasin"
        title="One Reliable Partner for Your UAE Operations"
        paragraphs={B2B_INTRO}
        bullets={B2B_POINTS}
        image={aboutDetail}
        imageAlt="B2B partnership meeting"
        caption="Partnerships built on delivery: Dubai corporate desk • Mumbai sourcing & documentation desk"
        actions={
          <>
            <LinkButton to="#b2b-form">Request a B2B proposal</LinkButton>
            <LinkButton href={wa} variant="secondary">
              WhatsApp business desk
            </LinkButton>
          </>
        }
      />

      <PillarGrid
        id="solutions"
        eyebrow="Corporate service matrix"
        title="B2B solutions we deliver."
        description="Pick a single service or hand us the entire back office — each engagement is scoped, priced and reported in writing."
        pillars={B2B_SOLUTIONS}
      />

      <FeatureCards
        id="models"
        eyebrow="Ways to work with us"
        title="Flexible partnership models."
        description="Whether you are an agency, a growing SME or an established corporate, there is a commercial model that fits."
        items={B2B_MODELS}
      />

      <StepList
        id="onboarding"
        tone="dark"
        eyebrow="From first call to live delivery"
        title="How a B2B partnership begins."
        description="A clear four-step onboarding so your team always knows what happens next."
        steps={B2B_STEPS}
      />

      <Section id="industries">
        <SectionHeader
          eyebrow="Sectors we support"
          title="Industries & partner types."
          description="Our corporate desk works with organisations of every size across the UAE and India."
        />
        <div className="mx-auto mt-12 max-w-4xl lg:mt-14">
          <ChipGroup chips={B2B_INDUSTRIES} centered />
        </div>
      </Section>

      <FaqAccordion
        id="faq"
        eyebrow="B2B inquiries"
        title="Frequently asked questions on B2B partnerships."
        description="How corporate tie-ups, agency referrals and volume retainers work with Al Mahasin."
        items={B2B_FAQS}
      />

      <InquirySection
        id="b2b-form"
        tone="white"
        eyebrow="Corporate partnership desk"
        title="Request a B2B proposal."
        description="Tell us about your company and requirement — our corporate desk will respond with the right service model."
        config={B2B_FORM}
      />

      <CtaBand
        title="Ready to explore a B2B partnership?"
        description="Speak with our corporate desk in Dubai or our sourcing team in Mumbai about your requirement."
        details={`UAE: ${SITE.phone} • India: ${SITE.whatsapp} • ${SITE.email}`}
      >
        <LinkButton href={SITE.phoneHref} variant="gold" size="lg">
          Call UAE Office
        </LinkButton>
        <LinkButton href={wa} variant="ghost" size="lg">
          WhatsApp business desk
        </LinkButton>
      </CtaBand>
    </main>
  );
}
